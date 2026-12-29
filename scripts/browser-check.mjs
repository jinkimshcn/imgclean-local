import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ORIGIN = process.env.IMGCLEAN_ORIGIN || 'http://127.0.0.1:4173';
const BASE = process.env.IMGCLEAN_URL || `${ORIGIN}/imgclean-local`;

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function parseRgb(value) {
  const match = String(value).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!match) throw new Error(`Unparsed color: ${value}`);
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

function channelLuminance(channel) {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function contrastRatio(foreground, background) {
  const l1 = 0.2126 * channelLuminance(foreground[0]) + 0.7152 * channelLuminance(foreground[1]) + 0.0722 * channelLuminance(foreground[2]);
  const l2 = 0.2126 * channelLuminance(background[0]) + 0.7152 * channelLuminance(background[1]) + 0.0722 * channelLuminance(background[2]);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

async function measureOverflow(page) {
  return page.evaluate(() => {
    const root = document.documentElement;
    const overflowing = [...document.querySelectorAll('body *')]
      .filter((node) => {
        const rect = node.getBoundingClientRect();
        return rect.width > 0 && (rect.right > root.clientWidth + 0.5 || rect.left < -0.5);
      })
      .slice(0, 8)
      .map((node) => `${node.tagName.toLowerCase()}${node.id ? `#${node.id}` : ''}${node.className ? `.${String(node.className).split(' ')[0]}` : ''}`);
    return {
      scrollWidth: root.scrollWidth,
      clientWidth: root.clientWidth,
      overflowing
    };
  });
}

async function assertNoHorizontalOverflow(page, label) {
  const metrics = await measureOverflow(page);
  assert(
    metrics.scrollWidth === metrics.clientWidth,
    `${label} horizontal overflow: scrollWidth ${metrics.scrollWidth} vs clientWidth ${metrics.clientWidth}; ${metrics.overflowing.join(', ')}`
  );
  return metrics;
}

async function measurePrimaryContrast(page, label, selector = '#convert-drop .file-btn.btn-primary') {
  const sample = await page.evaluate((sel) => {
    const button = document.querySelector(sel);
    const text = button.querySelector('span') || button;
    const textStyle = getComputedStyle(text);
    const buttonStyle = getComputedStyle(button);
    return {
      color: textStyle.color,
      background: buttonStyle.backgroundColor
    };
  }, selector);
  const ratio = contrastRatio(parseRgb(sample.color), parseRgb(sample.background));
  assert(ratio >= 4.5, `${label} primary contrast ${ratio.toFixed(2)} (${sample.color} on ${sample.background})`);
  return { label, ratio, color: sample.color, background: sample.background };
}

function isAccentBorder(color) {
  const [r, g, b] = parseRgb(color);
  return (r === 126 && g === 182 && b === 255) || (r === 156 && g === 198 && b === 255);
}

async function main() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const externalRequests = [];
  const consoleErrors = [];
  page.on('request', (request) => {
    const url = request.url();
    if (!url.startsWith(ORIGIN) && !url.startsWith('data:') && !url.startsWith('blob:')) {
      externalRequests.push(url);
    }
  });
  page.on('console', (message) => {
    if (message.type() !== 'error') return;
    const locationUrl = message.location()?.url || '';
    if (locationUrl === `${ORIGIN}/favicon.ico`) return;
    consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => {
    consoleErrors.push(error.message);
  });

  const hangul = /[\uAC00-\uD7A3\u3131-\u318E]/;
  async function assertNoHangul(label) {
    const text = await page.locator('body').innerText();
    assert(!hangul.test(text), `${label} visible text contains Hangul: ${text.match(hangul)?.[0] || ''}`);
  }

  const contrastRows = [];
  for (const viewport of [
    { name: 'desktop', width: 1280, height: 800 },
    { name: 'mobile', width: 390, height: 844 }
  ]) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    for (const lang of ['en', 'ko']) {
      await page.goto(`${BASE}/?lang=${lang}&tab=convert`, { waitUntil: 'networkidle' });
      contrastRows.push(await measurePrimaryContrast(page, `${viewport.name} ${lang} default`));
      await page.hover('#convert-drop .file-btn.btn-primary');
      contrastRows.push(await measurePrimaryContrast(page, `${viewport.name} ${lang} hover`));
      await page.focus('#convert-file');
      contrastRows.push(await measurePrimaryContrast(page, `${viewport.name} ${lang} focus`));
    }
  }
  for (const row of contrastRows) {
    console.log(`contrast ${row.label}: ${row.ratio.toFixed(2)} ${row.color} on ${row.background}`);
  }

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(`${BASE}/?lang=en&tab=convert`, { waitUntil: 'networkidle' });
  const badge = await page.locator('#privacy-badge').innerText();
  assert(badge.includes('100% Local — Images Never Leave Your Device'), `English privacy badge missing: ${badge}`);
  assert((await page.locator('h1').innerText()) === 'Compress and clean photos on this device', 'Benefit headline missing');
  assert((await page.locator('#convert-sample').innerText()) === 'Try an example', 'Example button copy missing');
  assert(await page.locator('#guide-en').isVisible(), 'English guides should be visible');
  assert((await page.locator('.hero-kicker').count()) === 0, 'Duplicate brand eyebrow should be gone');
  assert((await page.locator('.hero .privacy').count()) === 0, 'Hero should not repeat the privacy badge');
  assert((await page.locator('#privacy-badge').count()) === 1, 'Privacy badge should appear once');
  assert((await page.locator('.trust-chip').count()) <= 3, 'At most 3 trust chips');
  assert((await page.locator('.topbar .badge').count()) === 0, 'Header should keep only the privacy badge');
  assert((await page.locator('[id$="-sample"]').count()) === 7, 'Each tool keeps one example button');
  assert((await page.locator('#convert-sample').count()) === 1, 'Convert should have one example entry');
  const firstHint = await page.locator('#convert-drop [data-i18n="dropHint"]').innerText();
  assert(!/only on this device|기기 안에서만/.test(firstHint), `Drop hint still repeats local-only copy: ${firstHint}`);
  assert(await page.locator('#convert-drop .file-btn.btn-primary').count(), 'Choose files should be primary before a result');
  assert((await page.locator('#convert-download.btn-primary').count()) === 0, 'Download should stay secondary before a result');
  assert((await page.locator('#panel-convert .btn-primary, #panel-convert .file-btn.btn-primary').count()) === 1, 'First screen convert panel should have one primary');
  await assertNoHangul('EN first screen');

  await page.click('#convert-sample');
  await page.waitForSelector('#convert-before-preview img');
  await page.waitForFunction(() => document.querySelector('#convert-after')?.textContent !== '—');
  const sampleHasSunGlow = await page.evaluate(async () => {
    const img = document.querySelector('#convert-before-preview img');
    if (!img) return true;
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const x = Math.min(760, canvas.width - 1);
    const y = Math.min(92, canvas.height - 1);
    const [r, g, b] = ctx.getImageData(x, y, 1, 1).data;
    return r > 220 && g > 190 && b < 180;
  });
  assert(!sampleHasSunGlow, 'Sample sky should not contain a sun glow');
  await assertNoHangul('EN convert example');
  await page.click('#convert-run');
  await page.waitForFunction(() => document.querySelector('#convert-after')?.textContent !== '—');
  const resultActions = await page.evaluate(() => {
    const pick = document.querySelector('#convert-drop .file-btn');
    const topDownload = document.querySelector('#convert-download');
    const rowDownload = document.querySelector('#convert-list .file-row .btn');
    const clear = document.querySelector('#convert-clear');
    return {
      pickPrimary: pick.classList.contains('btn-primary'),
      topPrimary: topDownload.classList.contains('btn-primary'),
      rowPrimary: rowDownload.classList.contains('btn-primary'),
      clearPrimary: clear.classList.contains('btn-primary'),
      clearBorder: getComputedStyle(clear).borderColor,
      panelPrimaries: [...document.querySelectorAll('#panel-convert .btn-primary, #panel-convert .file-btn.btn-primary')].map((node) => node.id || node.className)
    };
  });
  assert(!resultActions.pickPrimary, 'Choose files should stop being primary after a result');
  assert(resultActions.topPrimary, 'Top Download should be primary after a result');
  assert(!resultActions.rowPrimary, 'Per-file Download should stay secondary after a result');
  assert(!resultActions.clearPrimary, 'Clear list should stay secondary');
  assert(!isAccentBorder(resultActions.clearBorder), `Clear list should not use an accent border: ${resultActions.clearBorder}`);
  assert(resultActions.panelPrimaries.length === 1, `Convert panel should have one primary after a result: ${resultActions.panelPrimaries.join(', ')}`);
  const downloadContrast = await measurePrimaryContrast(page, 'desktop en result download', '#convert-download');
  contrastRows.push(downloadContrast);
  console.log(`contrast ${downloadContrast.label}: ${downloadContrast.ratio.toFixed(2)} ${downloadContrast.color} on ${downloadContrast.background}`);
  const after = await page.locator('#convert-after').innerText();
  assert(after !== '—', 'Convert after size missing');
  assert(await page.locator('#convert-after-preview img').count(), 'Convert preview missing');
  assert((await page.locator('#convert-zoom h3').nth(0).innerText()) === 'Original 200%', 'Original zoom label missing');
  assert((await page.locator('#convert-zoom h3').nth(1).innerText()) === 'Result 200%', 'Result zoom label missing');
  assert((await page.locator('#convert-zoom-before-size').innerText()) !== '—', 'Original zoom size missing');
  assert((await page.locator('#convert-zoom-after-size').innerText()) !== '—', 'Result zoom size missing');
  const zoomDrawn = await page.evaluate(() => {
    const canvas = document.querySelector('#convert-zoom-after');
    const ctx = canvas.getContext('2d');
    const pixel = ctx.getImageData(10, 10, 1, 1).data;
    return pixel[3] > 0;
  });
  assert(zoomDrawn, 'Result zoom canvas should be drawn');
  assert(await page.locator('#result-cta').isVisible(), 'Result CTA should appear after convert');
  assert(await page.locator('#result-cta-primary[href*="pdf-local"]').count(), 'Convert result CTA should point at PDF Local');
  const enResultHref = await page.locator('#result-cta-store').getAttribute('href');
  assert(
    enResultHref ===
      'https://jinkim6.gumroad.com/l/2027-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=result_cta&utm_campaign=freelance_starter_free&utm_content=en',
    `EN result starter URL mismatch: ${enResultHref}`
  );
  const enFooterHref = await page.locator('#footer-gumroad').getAttribute('href');
  assert(
    enFooterHref ===
      'https://jinkim6.gumroad.com/l/2027-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=footer_cta&utm_campaign=freelance_starter_free&utm_content=en',
    `EN footer starter URL mismatch: ${enFooterHref}`
  );
  const enStoreCopy = await page.locator('#result-cta-store').innerText();
  assert(enStoreCopy.includes('$0+ free starter'), `EN starter copy missing: ${enStoreCopy}`);
  assert(await page.locator('#tool[tabindex="-1"]').count(), 'Skip target missing tabindex');
  assert(await page.locator('nav.tool-nav').count(), 'Tool nav landmark missing');
  assert(await page.locator('#live-polite[aria-live="polite"]').count(), 'Polite live region missing');
  assert(await page.locator('#live-alert[role="alert"]').count(), 'Alert live region missing');

  await page.click('#tab-resize');
  await page.click('#resize-sample');
  await page.waitForSelector('#resize-after-preview img');
  await assertNoHangul('EN resize example');
  await page.click('[data-preset="og"]');
  await page.click('#resize-run');
  await page.waitForSelector('#resize-after-preview img');

  await page.click('#tab-exif');
  await page.click('#exif-sample');
  await page.waitForFunction(() => document.querySelector('#exif-dims')?.textContent.includes('×'));
  const dims = await page.locator('#exif-dims').innerText();
  assert(dims.includes('960×540'), `Unexpected sample dimensions: ${dims}`);
  const flags = await page.locator('#exif-flags').innerText();
  assert(flags.includes('GPS present'), `EXIF sample should include GPS: ${flags}`);
  await assertNoHangul('EN exif example');

  await page.click('#tab-crop');
  await page.click('#crop-sample');
  await page.waitForSelector('#crop-after-preview img');
  await page.selectOption('#crop-ratio', '1:1');
  await page.click('#crop-run');
  await page.waitForFunction(() => document.querySelector('#crop-result-meta')?.textContent.includes('540×540'));
  const cropMeta = await page.locator('#crop-result-meta').innerText();
  assert(cropMeta.includes('540×540'), `Crop result was not square: ${cropMeta}`);
  await assertNoHangul('EN crop example');

  await page.click('#tab-export');
  await page.click('#export-sample');
  await page.waitForFunction(() => document.querySelector('#export-b64')?.value.startsWith('data:'));
  await page.click('#export-base64');
  await page.waitForFunction(() => document.querySelector('#export-b64')?.value.startsWith('data:'));
  const dataUri = await page.locator('#export-b64').inputValue();
  assert(dataUri.startsWith('data:image/png;base64,'), `Base64 Data URI missing: ${dataUri.slice(0, 40)}`);
  await assertNoHangul('EN export example');

  await page.click('#tab-watermark');
  await page.click('#watermark-sample');
  await page.waitForSelector('#watermark-after-preview img');
  await page.fill('#watermark-text', 'PROOF');
  await page.selectOption('#watermark-mode', 'tile');
  await page.click('#watermark-run');
  await page.waitForSelector('#watermark-after-preview img');
  assert(await page.locator('#watermark-list .file-row').count(), 'Watermark list missing');
  await assertNoHangul('EN watermark example');

  await page.click('#tab-to-pdf');
  await page.click('#pdf-sample');
  await page.waitForFunction(() => !document.querySelector('#pdf-status')?.classList.contains('hidden'));
  await page.click('#pdf-sample');
  await page.waitForFunction(() => document.querySelector('#pdf-count')?.textContent === '2');
  await page.click('#pdf-run');
  await page.waitForFunction(() => !document.querySelector('#pdf-status')?.classList.contains('hidden'));
  const pdfStatus = await page.locator('#pdf-status').innerText();
  assert(pdfStatus.includes('Done') || pdfStatus.includes('완료'), `PDF status missing: ${pdfStatus}`);
  await assertNoHangul('EN pdf example');

  await page.click('#lang-toggle');
  const koBadge = await page.locator('#privacy-badge').innerText();
  assert(koBadge.includes('100% 로컬'), `Korean privacy badge missing: ${koBadge}`);
  assert(page.url().includes('lang=ko'), 'Language query missing after switch');
  const koFooterHref = await page.locator('#footer-gumroad').getAttribute('href');
  assert(
    koFooterHref ===
      'https://jinkim6.gumroad.com/l/2027-kr-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=footer_cta&utm_campaign=freelance_starter_free&utm_content=kr',
    `KR footer starter URL mismatch: ${koFooterHref}`
  );
  const koStoreCopy = await page.locator('#footer-gumroad').innerText();
  assert(koStoreCopy.includes('$0+ 무료 스타터'), `KR starter copy missing: ${koStoreCopy}`);

  await page.goto(`${BASE}/guides/png-jpg-to-webp-local/?`, { waitUntil: 'networkidle' });
  assert((await page.locator('h1').innerText()).includes('Convert PNG and JPG to WebP'), 'Guide h1 missing');
  assert(await page.locator('a[href^="https://jinkimshcn.github.io/pdf-local/"]').count(), 'PDF Local footer missing');
  assert(await page.locator('a[href^="https://jinkimshcn.github.io/qr-local/"]').count(), 'QRLocal footer missing');
  assert(await page.locator('a[href^="https://jinkimshcn.github.io/kbeauty-local/"]').count(), 'K-Beauty Local footer missing');
  assert(await page.locator('a[href*="utm_medium=footer_cta"]').count(), 'Footer Gumroad UTM missing');

  await page.goto(`${BASE}/guides/batch-watermark-images-locally/?`, { waitUntil: 'networkidle' });
  assert((await page.locator('h1').innerText()).includes('Batch Watermark Images Locally'), 'Watermark guide h1 missing');

  await page.goto(`${BASE}/sitemap.xml`, { waitUntil: 'networkidle' });
  const sitemapText = await page.locator('body').innerText();
  assert((sitemapText.match(/<loc>/g) || []).length === 25, 'Sitemap should list 25 URLs');

  await page.setViewportSize({ width: 390, height: 844 });
  for (const lang of ['en', 'ko']) {
    await page.goto(`${BASE}/?lang=${lang}&tab=convert`, { waitUntil: 'networkidle' });
    const header = await page.evaluate(() => {
      const bar = document.querySelector('.topbar');
      const brand = document.querySelector('.brand').getBoundingClientRect();
      const badge = document.querySelector('#privacy-badge').getBoundingClientRect();
      const langBtn = document.querySelector('#lang-toggle').getBoundingClientRect();
      const tops = [brand.top, langBtn.top, badge.top].sort((a, b) => a - b);
      let rows = 1;
      for (let i = 1; i < tops.length; i += 1) {
        if (tops[i] - tops[i - 1] > 12) rows += 1;
      }
      const result = document.querySelector('#convert-result');
      const margin = Number.parseFloat(getComputedStyle(result).scrollMarginTop);
      return {
        height: bar.getBoundingClientRect().height,
        rows,
        margin,
        badgeText: document.querySelector('#privacy-badge').textContent
      };
    });
    assert(header.height <= 80, `${lang} mobile header height ${header.height}`);
    assert(header.rows <= 2, `${lang} mobile header rows ${header.rows}`);
    assert(Math.abs(header.margin - header.height) <= 2, `${lang} scroll-margin ${header.margin} vs header ${header.height}`);
    assert(header.badgeText.includes(lang === 'en' ? '100% Local' : '100% 로컬'), `${lang} privacy badge truncated: ${header.badgeText}`);
  }
  await page.goto(`${BASE}/?lang=en&tab=convert`, { waitUntil: 'networkidle' });
  const dropBox = await page.locator('#convert-drop').boundingBox();
  assert(dropBox && dropBox.y + 24 < 844, `Mobile drop zone should start on the first screen, y=${dropBox && dropBox.y}`);
  await page.goto(`${BASE}/?lang=en&tab=crop`, { waitUntil: 'networkidle' });
  assert(await page.locator('#panel-crop').isVisible(), 'Crop panel should open from deep link');
  await page.goto(`${BASE}/?lang=en&tab=watermark`, { waitUntil: 'networkidle' });
  assert(await page.locator('#panel-watermark').isVisible(), 'Watermark panel should open from deep link');
  await page.goto(`${BASE}/?lang=en&tab=to-pdf`, { waitUntil: 'networkidle' });
  assert(await page.locator('#panel-to-pdf').isVisible(), 'PDF panel should open from deep link');

  for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    for (const lang of ['en', 'ko']) {
      await page.goto(`${BASE}/?lang=${lang}&tab=convert`, { waitUntil: 'networkidle' });
      await page.click('#convert-sample');
      await page.waitForSelector('#convert-after-preview img');
      await page.waitForFunction(() => document.querySelector('#convert-zoom-after-size')?.textContent !== '—');
      const metrics = await assertNoHorizontalOverflow(page, `${width}px ${lang} result`);
      console.log(`overflow ${width}px ${lang} result: scrollWidth ${metrics.scrollWidth} clientWidth ${metrics.clientWidth}`);
      const zoomFit = await page.evaluate(() => {
        const cards = [...document.querySelectorAll('#convert-zoom .zoom-frame')];
        const viewport = document.documentElement.clientWidth;
        return cards.map((card) => {
          const rect = card.getBoundingClientRect();
          return { left: rect.left, right: rect.right, width: rect.width, viewport };
        });
      });
      assert(zoomFit.length === 2, `${width}px ${lang} expected two zoom frames`);
      for (const [index, frame] of zoomFit.entries()) {
        assert(frame.left >= 8, `${width}px ${lang} zoom frame ${index} left ${frame.left}`);
        assert(frame.right <= frame.viewport - 8, `${width}px ${lang} zoom frame ${index} right ${frame.right} vs viewport ${frame.viewport}`);
      }
    }
  }

  const shot = join(tmpdir(), 'imgclean-browser.png');
  await page.screenshot({ path: shot, fullPage: true });
  writeFileSync(join(tmpdir(), 'imgclean-browser-path.txt'), shot);

  assert(consoleErrors.length === 0, `Console errors: ${consoleErrors.join(' | ')}`);
  assert(externalRequests.length === 0, `External requests: ${externalRequests.join(' | ')}`);

  await browser.close();
  console.log('browser check passed');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
