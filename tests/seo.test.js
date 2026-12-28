import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { GUIDES } from '../src/guides-data.js';
import { CSP, OG_IMAGE, SITE } from '../src/lib/site.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const sitemap = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
const robots = readFileSync(new URL('../public/robots.txt', import.meta.url), 'utf8');

function jsonLdBlocks(source) {
  return [...source.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) =>
    JSON.parse(match[1])
  );
}

describe('homepage SEO, sitemap, and robots', () => {
  it('lists 25 sitemap URLs and points robots at the sitemap', () => {
    assert.equal((sitemap.match(/<loc>/g) || []).length, 25);
    assert.match(sitemap, new RegExp(`<loc>${SITE}/</loc>`));
    for (const guide of GUIDES) {
      assert.match(sitemap, new RegExp(`<loc>${SITE}/guides/${guide.slug}/</loc>`));
    }
    assert.match(robots, /Allow: \//);
    assert.match(robots, new RegExp(`Sitemap: ${SITE}/sitemap\\.xml`));
  });

  it('keeps canonical, Open Graph, privacy badge, and deep-link tabs on the homepage', () => {
    assert.match(html, new RegExp(`<link rel="canonical" href="${SITE}/" />`));
    assert.match(html, /property="og:title"/);
    assert.match(html, /100% 로컬 — 이미지가 기기 밖으로 나가지 않습니다/);
    assert.match(html, /id="tab-convert"/);
    assert.match(html, /id="tab-resize"/);
    assert.match(html, /id="tab-exif"/);
    assert.match(html, /id="tab-crop"/);
    assert.match(html, /id="tab-export"/);
    assert.match(html, /id="tab-watermark"/);
    assert.match(html, /id="tab-to-pdf"/);
    assert.match(html, /id="seo-guides-ko"/);
    assert.match(html, /id="seo-guides-en"/);
    assert.match(html, /https:\/\/jinkimshcn\.github\.io\/pdf-local\//);
    assert.match(html, /https:\/\/jinkimshcn\.github\.io\/qr-local\//);
    assert.match(html, /https:\/\/jinkimshcn\.github\.io\/devclean-local\//);
    assert.match(html, /https:\/\/jinkimshcn\.github\.io\/sheetfix-local\//);
    assert.match(html, /https:\/\/jinkimshcn\.github\.io\/kbeauty-local\//);
    assert.match(html, /utm_source=imgclean-local/);
    assert.match(html, /utm_medium=footer_cta/);
    assert.match(html, /utm_campaign=freelance_starter_free/);
    assert.match(html, /id="result-cta"/);
    assert.match(html, /utm_medium=result_cta/);
    assert.match(
      html,
      /https:\/\/jinkim6\.gumroad\.com\/l\/2027-kr-free-freelance-invoice-expense-starter\?utm_source=imgclean-local&amp;utm_medium=result_cta&amp;utm_campaign=freelance_starter_free&amp;utm_content=kr/
    );
    assert.match(
      html,
      /https:\/\/jinkim6\.gumroad\.com\/l\/2027-kr-free-freelance-invoice-expense-starter\?utm_source=imgclean-local&amp;utm_medium=footer_cta&amp;utm_campaign=freelance_starter_free&amp;utm_content=kr/
    );
    assert.equal(html.includes('https://jinkim6.gumroad.com/?'), false);
    assert.equal(/https:\/\/jinkim6\.gumroad\.com\/(?:["'\s>]|$)/.test(html), false);
    assert.equal(html.includes('utm_campaign=store_home'), false);
    assert.match(html, /\$0\+ 무료 스타터/);
    assert.match(html, /http-equiv="Content-Security-Policy"/);
    assert.match(html, /connect-src 'none'/);
    assert.match(html, /img-src 'self' data: blob:/);
    assert.match(html, new RegExp(CSP.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    assert.match(html, /<meta name="referrer" content="strict-origin-when-cross-origin" \/>/);
    assert.match(html, new RegExp(`property="og:image" content="${OG_IMAGE}"`));
    assert.match(html, new RegExp(`name="twitter:image" content="${OG_IMAGE}"`));
    assert.match(html, /id="tool" tabindex="-1"/);
    assert.match(html, /<nav class="tool-nav"/);
    assert.match(html, /aria-live="polite"/);
    assert.match(html, /role="alert"/);
    assert.match(html, /src="\/boot-lang.js"/);
    assert.match(html, /html\.i18n-pending body/);
    assert.equal(existsSync(new URL('../public/boot-lang.js', import.meta.url)), true);
    assert.equal(existsSync(new URL('../public/og-card.png', import.meta.url)), true);
    assert.match(html, /<meta name="google-site-verification" content="mxK98tR5WlJCBDQMYTrxXlJ8VPRVt_---oWSYVXvLMU" \/>/);
    assert.match(html, /<meta name="robots" content="index,follow" \/>/);
    assert.equal(html.includes('apps.grok.bot'), false);
    for (const guide of GUIDES) {
      assert.match(html, new RegExp(`\\./guides/${guide.slug}/`));
    }
  });

  it('embeds WebApplication and FAQ JSON-LD without fake ratings', () => {
    const blocks = jsonLdBlocks(html);
    assert.equal(blocks.length, 1);
    const graph = blocks[0]['@graph'];
    const app = graph.find((node) => node['@type'] === 'WebApplication');
    const faq = graph.find((node) => node['@type'] === 'FAQPage');
    assert.equal(app.name, 'ImgClean Local');
    assert.equal(app.offers.price, '0');
    assert.equal(JSON.stringify(blocks[0]).includes('aggregateRating'), false);
    assert.ok(faq.mainEntity.length >= 6);
    for (const question of faq.mainEntity) {
      assert.ok(html.includes(question.name), question.name);
      assert.ok(html.includes(question.acceptedAnswer.text), question.name);
    }
  });
});
