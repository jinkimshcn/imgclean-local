export const SITE = 'https://jinkimshcn.github.io/imgclean-local';
export const SHEETFIX_HREF = 'https://jinkimshcn.github.io/sheetfix-local/';
export const DEVCLEAN_HREF = 'https://jinkimshcn.github.io/devclean-local/';
export const PDFLOCAL_HREF = 'https://jinkimshcn.github.io/pdf-local/';
export const QRLOCAL_HREF = 'https://jinkimshcn.github.io/qr-local/';
export const KBEAUTY_HREF = 'https://jinkimshcn.github.io/kbeauty-local/';
export const GUMROAD_HREF = 'https://jinkim6.gumroad.com';
export const OG_IMAGE = `${SITE}/og-card.png`;
export const LASTMOD = '2026-12-26';
export const CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'none'; base-uri 'none'; form-action 'self';";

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

export function gumroadFooterHref(content) {
  return withUtm(GUMROAD_HREF, 'footer_cta', 'store_home', content);
}

export function gumroadResultHref(campaign, content) {
  return withUtm(GUMROAD_HREF, 'result_cta', campaign, content);
}

export const GUMROAD_FOOTER_HREF = gumroadFooterHref('kr');
