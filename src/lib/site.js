export const SITE = 'https://jinkimshcn.github.io/imgclean-local';
export const SHEETFIX_HREF = 'https://jinkimshcn.github.io/sheetfix-local/';
export const DEVCLEAN_HREF = 'https://jinkimshcn.github.io/devclean-local/';
export const PDFLOCAL_HREF = 'https://jinkimshcn.github.io/pdf-local/';
export const QRLOCAL_HREF = 'https://jinkimshcn.github.io/qr-local/';
export const KBEAUTY_HREF = 'https://jinkimshcn.github.io/kbeauty-local/';
export const GUMROAD_KR_STARTER = 'https://jinkim6.gumroad.com/l/2027-kr-free-freelance-invoice-expense-starter';
export const GUMROAD_EN_STARTER = 'https://jinkim6.gumroad.com/l/2027-free-freelance-invoice-expense-starter';
export const OG_IMAGE = `${SITE}/og-card.png`;
export const LASTMOD = '2026-12-26';
export const CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'none'; base-uri 'none'; form-action 'self';";

export const GUMROAD_RESULT_HREF_KR =
  'https://jinkim6.gumroad.com/l/2027-kr-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=result_cta&utm_campaign=freelance_starter_free&utm_content=kr';
export const GUMROAD_RESULT_HREF_EN =
  'https://jinkim6.gumroad.com/l/2027-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=result_cta&utm_campaign=freelance_starter_free&utm_content=en';
export const GUMROAD_FOOTER_HREF_KR =
  'https://jinkim6.gumroad.com/l/2027-kr-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=footer_cta&utm_campaign=freelance_starter_free&utm_content=kr';
export const GUMROAD_FOOTER_HREF_EN =
  'https://jinkim6.gumroad.com/l/2027-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=footer_cta&utm_campaign=freelance_starter_free&utm_content=en';

export function withUtm(href, medium, campaign, content) {
  const url = new URL(href);
  url.searchParams.set('utm_source', 'imgclean-local');
  url.searchParams.set('utm_medium', medium);
  url.searchParams.set('utm_campaign', campaign);
  if (content) url.searchParams.set('utm_content', content);
  return url.toString();
}

export function sisterHref(href, campaign) {
  return withUtm(href, 'sister_cta', campaign);
}

export function gumroadContent(langOrContent) {
  return langOrContent === 'en' ? 'en' : 'kr';
}

export function gumroadFooterHref(content) {
  return gumroadContent(content) === 'en' ? GUMROAD_FOOTER_HREF_EN : GUMROAD_FOOTER_HREF_KR;
}

export function gumroadResultHref(content) {
  return gumroadContent(content) === 'en' ? GUMROAD_RESULT_HREF_EN : GUMROAD_RESULT_HREF_KR;
}

export const GUMROAD_FOOTER_HREF = gumroadFooterHref('kr');

export function isGumroadStoreHome(href) {
  try {
    const url = new URL(href);
    return url.hostname === 'jinkim6.gumroad.com' && (url.pathname === '/' || url.pathname === '');
  } catch {
    return false;
  }
}
