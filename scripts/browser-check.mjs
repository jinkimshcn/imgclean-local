import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ORIGIN = process.env.IMGCLEAN_ORIGIN || 'http://127.0.0.1:4173';
const BASE = process.env.IMGCLEAN_URL || `${ORIGIN}/imgclean-local`;

function assert(condition, message) {
  if (!condition) throw new Error(message);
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

  await page.goto(`${BASE}/?lang=en&tab=convert`, { waitUntil: 'networkidle' });
  const badge = await page.locator('#privacy-badge').innerText();
  assert(badge.includes('100% Local — Images Never Leave Your Device'), `English privacy badge missing: ${badge}`);
  assert((await page.locator('h1').innerText()) === 'Compress and clean photos on this device', 'Benefit headline missing');
  assert((await page.locator('#convert-sample').innerText()) === 'Try an example', 'Example button copy missing');
  assert(await page.locator('#guide-en').isVisible(), 'English guides should be visible');
  assert((await page.locator('.hero-kicker').count()) === 0, 'Duplicate brand eyebrow should be gone');
  assert((await page.locator('.hero .privacy').count()) === 0, 'Hero should not repeat the privacy badge');
  await assertNoHangul('EN first screen');

  await page.click('#convert-sample');
  await page.waitForSelector('#convert-before-preview img');
  await page.waitForFunction(() => document.querySelector('#convert-after')?.textContent !== '—');
  await assertNoHangul('EN convert example');
  await page.click('#convert-run');
  await page.waitForFunction(() => document.querySelector('#convert-after')?.textContent !== '—');
  const after = await page.locator('#convert-after').innerText();
  assert(after !== '—', 'Convert after size missing');
  assert(await page.locator('#convert-after-preview img').count(), 'Convert preview missing');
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
  await page.goto(`${BASE}/?lang=en&tab=convert`, { waitUntil: 'networkidle' });
  const dropBox = await page.locator('#convert-drop').boundingBox();
  assert(dropBox && dropBox.y + 24 < 844, `Mobile drop zone should start on the first screen, y=${dropBox && dropBox.y}`);
  await page.goto(`${BASE}/?lang=en&tab=crop`, { waitUntil: 'networkidle' });
  assert(await page.locator('#panel-crop').isVisible(), 'Crop panel should open from deep link');
  await page.goto(`${BASE}/?lang=en&tab=watermark`, { waitUntil: 'networkidle' });
  assert(await page.locator('#panel-watermark').isVisible(), 'Watermark panel should open from deep link');
  await page.goto(`${BASE}/?lang=en&tab=to-pdf`, { waitUntil: 'networkidle' });
  assert(await page.locator('#panel-to-pdf').isVisible(), 'PDF panel should open from deep link');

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
