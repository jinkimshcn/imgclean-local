import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { GUIDES } from '../src/guides-data.js';
import { SITE } from '../src/lib/site.js';

const EXPECTED = [
  'png-jpg-to-webp-local',
  'png-jpg-to-webp-local-kr',
  'compress-images-offline-privacy',
  'compress-images-offline-privacy-kr',
  'remove-exif-gps-metadata-local',
  'remove-exif-gps-metadata-local-kr',
  'resize-images-youtube-blog-presets',
  'resize-images-youtube-blog-presets-kr',
  'aspect-ratio-crop-pad-guide',
  'aspect-ratio-crop-pad-guide-kr',
  'image-to-base64-favicon-guide',
  'image-to-base64-favicon-guide-kr',
  'batch-watermark-images-locally',
  'batch-watermark-images-locally-kr',
  'convert-images-to-pdf-offline',
  'convert-images-to-pdf-offline-kr',
  'upscale-resize-images-adobe-stock-4mp',
  'upscale-resize-images-adobe-stock-4mp-kr',
  'compress-webp-for-blog-seo-local',
  'compress-webp-for-blog-seo-local-kr',
  'strip-gps-location-from-iphone-android-photos',
  'strip-gps-location-from-iphone-android-photos-kr',
  'create-favicon-pack-from-png-offline',
  'create-favicon-pack-from-png-offline-kr'
];

describe('static SEO guide pages', () => {
  it('defines exactly 24 bilingual guides', () => {
    assert.equal(GUIDES.length, 24);
    assert.deepEqual(
      GUIDES.map((guide) => guide.slug),
      EXPECTED
    );
    assert.equal(GUIDES.filter((guide) => guide.lang === 'en').length, 12);
    assert.equal(GUIDES.filter((guide) => guide.lang === 'ko').length, 12);
  });

  for (const slug of EXPECTED) {
    it(`writes ${slug} with canonical, Open Graph, FAQ, HowTo, and tool deep link`, () => {
      const path = new URL(`../guides/${slug}/index.html`, import.meta.url);
      assert.equal(existsSync(path), true, slug);
      const html = readFileSync(path, 'utf8');
      const guide = GUIDES.find((item) => item.slug === slug);
      assert.match(html, new RegExp(`<link rel="canonical" href="${SITE}/guides/${slug}/" />`));
      assert.match(html, /property="og:title"/);
      assert.match(html, /property="og:description"/);
      assert.match(html, /"@type":"FAQPage"/);
      assert.match(html, /"@type":"HowTo"/);
      assert.match(html, new RegExp(`\\?tab=${guide.tab}&lang=${guide.lang}`));
      assert.match(html, /100% Local — Images Never Leave Your Device|100% 로컬 — 이미지가 기기 밖으로 나가지 않습니다/);
      assert.match(html, /https:\/\/jinkimshcn\.github\.io\/sheetfix-local\//);
      assert.match(html, /https:\/\/jinkimshcn\.github\.io\/devclean-local\//);
      assert.match(html, /https:\/\/jinkimshcn\.github\.io\/pdf-local\//);
      assert.match(html, /https:\/\/jinkimshcn\.github\.io\/qr-local\//);
      assert.match(html, /https:\/\/jinkimshcn\.github\.io\/kbeauty-local\//);
      assert.match(html, /utm_medium=footer_cta/);
      assert.match(html, /connect-src 'none'/);
      assert.match(html, /id="guide-main" tabindex="-1"/);
      assert.equal(html.includes('apps.grok.bot'), false);
      assert.match(html, /https:\/\/jinkim6\.gumroad\.com\/l\/2027-(?:kr-)?free-freelance-invoice-expense-starter/);
      assert.equal(html.includes('https://jinkim6.gumroad.com/?'), false);
      assert.equal(html.includes('utm_campaign=store_home'), false);
      assert.equal(html.includes(guide.h1), true);
    });
  }
});
