import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STRINGS } from '../src/i18n.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const boot = readFileSync(new URL('../public/boot-lang.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

describe('first-screen UX copy and structure', () => {
  it('uses a benefit headline and a try-example action in both languages', () => {
    assert.equal(STRINGS.en.heroTitle, 'Compress and clean photos on this device');
    assert.equal(STRINGS.ko.heroTitle, '사진을 이 기기에서 바로 압축하고 정리합니다');
    assert.equal(STRINGS.en.loadSample, 'Try an example');
    assert.equal(STRINGS.ko.loadSample, '예시로 바로 해보기');
    assert.match(html, /data-i18n="heroTitle"/);
    assert.match(html, /id="convert-sample"/);
    assert.match(html, /예시로 바로 해보기/);
    assert.match(boot, /Try an example/);
    assert.match(boot, /Compress and clean photos on this device/);
  });

  it('keeps the drop zone keyboard reachable and tabs on a single scrolling row', () => {
    assert.match(html, /id="convert-drop" tabindex="0"/);
    assert.match(css, /\.tabs \{[\s\S]*flex-wrap: nowrap/);
    assert.match(css, /overflow-x: auto/);
    assert.equal(css.includes('radial-gradient'), false);
    assert.equal(css.includes('sunburst'), false);
    assert.equal(main.includes('createRadialGradient'), false);
    assert.equal(main.includes('radial-gradient'), false);
    assert.equal(html.includes('radial-gradient'), false);
  });

  it('wires paste and example auto-run without adding network calls', () => {
    assert.match(main, /addEventListener\('paste'/);
    assert.match(main, /sampleExifFile/);
    assert.match(main, /revealResult\('#convert-result'\)/);
    assert.match(main, /scrollIntoView/);
    assert.equal(main.includes('fetch('), false);
    assert.equal(html.includes('connect-src \'none\''), true);
  });

  it('keeps English UI strings free of Hangul and Korean copy on keep-all wrapping', () => {
    const hangul = /[\uAC00-\uD7A3\u3131-\u318E]/;
    for (const [key, value] of Object.entries(STRINGS.en)) {
      assert.equal(hangul.test(value), false, key);
    }
    assert.equal(html.includes('hero-kicker'), false);
    assert.equal(html.includes('privacy-hero'), false);
    assert.match(css, /word-break:\s*keep-all/);
    assert.match(html, /class="btn btn-ghost" id="convert-sample"/);
    assert.match(html, /class="file-btn btn-primary"/);
  });

  it('keeps one privacy badge, short trust chips, and one example action per tool', () => {
    assert.equal((html.match(/id="privacy-badge"/g) || []).length, 1);
    assert.equal(html.includes('privacy-hero'), false);
    assert.equal(html.includes('data-i18n="noNetwork"'), false);
    assert.equal((html.match(/class="trust-chip"/g) || []).length <= 3, true);
    assert.equal(html.includes('파일은 이 기기 안에서만 읽습니다'), false);
    assert.equal(STRINGS.en.dropHint.includes('only on this device'), false);
    const sampleIds = [...html.matchAll(/id="([a-z]+-sample)"/g)].map((match) => match[1]);
    assert.deepEqual(sampleIds, [
      'convert-sample',
      'resize-sample',
      'exif-sample',
      'crop-sample',
      'export-sample',
      'watermark-sample',
      'pdf-sample'
    ]);
    assert.equal((html.match(/data-i18n="loadSample"/g) || []).length, 7);
    assert.match(main, /addConvertFiles\(\[await sampleFile\(\)\]\)/);
    assert.match(css, /scroll-margin-top:\s*var\(--header-h\)/);
    assert.match(html, /id="convert-zoom-before"/);
    assert.match(html, /원본 200%/);
    assert.equal(STRINGS.en.zoomOriginal, 'Original 200%');
    assert.equal(STRINGS.ko.zoomResult, '결과 200%');
    assert.match(css, /image-rendering:\s*pixelated/);
    assert.match(main, /function fbm/);
    assert.equal(main.includes('createRadialGradient'), false);
  });

  it('stacks the zoom comparison on mobile and keeps canvases inside the card', () => {
    assert.match(css, /\.zoom-compare \{[\s\S]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
    assert.match(css, /\.zoom-card \{\s*min-width:\s*0;/);
    assert.match(css, /\.zoom-frame canvas \{[\s\S]*max-width:\s*100%/);
    assert.match(css, /@media \(max-width: 640px\) \{[\s\S]*\.zoom-compare \{[\s\S]*grid-template-columns:\s*1fr/);
  });

  it('keeps Choose files primary before a result and one preview Download primary after', () => {
    assert.match(html, /class="file-btn btn-primary"/);
    assert.match(html, /id="convert-download"/);
    assert.equal(html.includes('class="btn btn-primary" id="convert-download"'), false);
    assert.match(html, /class="btn btn-quiet" id="convert-clear"/);
    assert.match(main, /pick\.classList\.toggle\('btn-primary', !hasResult\)/);
    assert.match(main, /download\.classList\.toggle\('btn-primary', ready\)/);
    assert.equal(main.includes("download.className = item.result ? 'btn btn-primary' : 'btn'"), false);
    assert.match(css, /\.btn-quiet:hover/);
  });
});
