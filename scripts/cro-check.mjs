import { chromium } from 'playwright';

const ORIGIN = process.env.IMGCLEAN_ORIGIN || 'http://127.0.0.1:4173';
const BASE = process.env.IMGCLEAN_URL || `${ORIGIN}/imgclean-local`;

const URLS = {
  kr: {
    result:
      'https://jinkim6.gumroad.com/l/2027-kr-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=result_cta&utm_campaign=freelance_starter_free&utm_content=kr',
    footer:
      'https://jinkim6.gumroad.com/l/2027-kr-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=footer_cta&utm_campaign=freelance_starter_free&utm_content=kr',
    copy: '$0+ 무료 스타터',
    footerCopy: '$0+ 무료 스타터'
  },
  en: {
    result:
      'https://jinkim6.gumroad.com/l/2027-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=result_cta&utm_campaign=freelance_starter_free&utm_content=en',
    footer:
      'https://jinkim6.gumroad.com/l/2027-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=footer_cta&utm_campaign=freelance_starter_free&utm_content=en',
    copy: '$0+ free starter for freelancers and creators who process images locally',
    footerCopy: '$0+ free starter'
  }
};

const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 }
];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function isStoreHome(href) {
  try {
    const url = new URL(href);
    return url.hostname === 'jinkim6.gumroad.com' && (url.pathname === '/' || url.pathname === '');
  } catch {
    return false;
  }
}

async function collectHomeState(page) {
  return page.evaluate(() => {
    const hrefs = [...document.querySelectorAll('a[href]')].map((node) => node.href);
    return {
      hrefs,
      footerHref: document.querySelector('#footer-gumroad')?.href || '',
      footerCopy: document.querySelector('#footer-gumroad')?.textContent || '',
      resultHref: document.querySelector('#result-cta-store')?.href || '',
      resultCopy: document.querySelector('#result-cta-store')?.textContent || '',
      sister: {
        sheetfix: Boolean(document.querySelector('a[href*="sheetfix-local"]')),
        devclean: Boolean(document.querySelector('a[href*="devclean-local"]')),
        pdf: Boolean(document.querySelector('a[href*="pdf-local"]')),
        qr: Boolean(document.querySelector('a[href*="qr-local"]')),
        kbeauty: Boolean(document.querySelector('a[href*="kbeauty-local"]'))
      },
      cookies: document.cookie,
      cls: window.__cls || 0
    };
  });
}

async function measureScenario(browser, viewport, queryLang) {
  const lang = queryLang === 'en' ? 'en' : 'kr';
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    locale: lang === 'en' ? 'en-US' : 'ko-KR'
  });
  const page = await context.newPage();
  const externalRequests = [];
  const consoleErrors = [];

  await page.addInitScript(() => {
    window.__cls = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) window.__cls += entry.value;
      }
    }).observe({ type: 'layout-shift', buffered: true });
  });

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

  const response = await page.goto(`${BASE}/?lang=${queryLang}&tab=convert`, { waitUntil: 'networkidle' });
  assert(response && response.status() === 200, `${viewport.name} ${lang} HTTP ${response && response.status()}`);
  await page.waitForTimeout(150);
  const loadCls = await page.evaluate(() => window.__cls || 0);
  assert(loadCls <= 0.02, `${viewport.name} ${lang} load CLS ${loadCls}`);

  await page.click('#convert-sample');
  await page.waitForSelector('#convert-before-preview img');
  await page.click('#convert-run');
  await page.waitForFunction(() => document.querySelector('#convert-after')?.textContent !== '—');
  await page.waitForSelector('#result-cta:not(.hidden)');

  const expected = URLS[lang];
  let state = await collectHomeState(page);
  const storeHome = state.hrefs.filter(isStoreHome);
  assert(storeHome.length === 0, `${viewport.name} ${lang} store-home links: ${storeHome.join(' | ')}`);
  assert(state.resultHref === expected.result, `${viewport.name} ${lang} result href: ${state.resultHref}`);
  assert(state.footerHref === expected.footer, `${viewport.name} ${lang} footer href: ${state.footerHref}`);
  assert(state.resultCopy.includes(expected.copy), `${viewport.name} ${lang} result copy: ${state.resultCopy}`);
  assert(state.footerCopy.includes(expected.footerCopy), `${viewport.name} ${lang} footer copy: ${state.footerCopy}`);
  assert(Object.values(state.sister).every(Boolean), `${viewport.name} ${lang} missing sister-tool links`);
  assert(state.cookies === '', `${viewport.name} ${lang} cookies: ${state.cookies}`);
  assert(consoleErrors.length === 0, `${viewport.name} ${lang} console errors: ${consoleErrors.join(' | ')}`);
  assert(externalRequests.length === 0, `${viewport.name} ${lang} external requests: ${externalRequests.join(' | ')}`);
  assert(state.cls <= 0.02, `${viewport.name} ${lang} CLS ${state.cls}`);

  const other = lang === 'en' ? 'kr' : 'en';
  await page.click('#lang-toggle');
  await page.waitForFunction(
    (href) => document.querySelector('#footer-gumroad')?.href === href,
    URLS[other].footer
  );
  state = await collectHomeState(page);
  const toggledStoreHome = state.hrefs.filter(isStoreHome);
  assert(toggledStoreHome.length === 0, `${viewport.name} ${lang}->${other} store-home links: ${toggledStoreHome.join(' | ')}`);
  assert(state.resultHref === URLS[other].result, `${viewport.name} toggle result href: ${state.resultHref}`);
  assert(state.footerHref === URLS[other].footer, `${viewport.name} toggle footer href: ${state.footerHref}`);
  assert(state.resultCopy.includes(URLS[other].copy), `${viewport.name} toggle result copy: ${state.resultCopy}`);
  assert(state.footerCopy.includes(URLS[other].footerCopy), `${viewport.name} toggle footer copy: ${state.footerCopy}`);
  assert(consoleErrors.length === 0, `${viewport.name} toggle console errors: ${consoleErrors.join(' | ')}`);
  assert(externalRequests.length === 0, `${viewport.name} toggle external requests: ${externalRequests.join(' | ')}`);
  assert(state.cls <= 0.02, `${viewport.name} ${lang} toggle CLS ${state.cls}`);

  const cls = state.cls;
  await context.close();
  return {
    viewport: viewport.name,
    lang,
    status: 200,
    cls,
    consoleErrors: consoleErrors.length,
    externalRequests: externalRequests.length,
    storeHomeLinks: 0
  };
}

async function main() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-gpu']
  });

  const results = [];
  for (const viewport of VIEWPORTS) {
    for (const lang of ['kr', 'en']) {
      results.push(await measureScenario(browser, viewport, lang === 'kr' ? 'ko' : 'en'));
    }
  }

  await browser.close();
  for (const row of results) {
    console.log(
      `${row.viewport} ${row.lang}: HTTP ${row.status}, CLS ${row.cls.toFixed(4)}, console ${row.consoleErrors}, external ${row.externalRequests}, store-home ${row.storeHomeLinks}`
    );
  }
  console.log('cro check passed');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
