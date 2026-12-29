import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { I18N_KEYS, STRINGS } from '../src/i18n.js';

const HEADING_KEYS = [
  'brand',
  'heroTitle',
  'privacyBadge',
  'noSignup',
  'loadSample',
  'tabConvert',
  'tabResize',
  'tabExif',
  'tabCrop',
  'tabExport',
  'tabWatermark',
  'tabPdf',
  'dropTitle',
  'pickFile',
  'outputFormat',
  'quality',
  'previewBefore',
  'previewAfter',
  'processBatch',
  'downloadZip',
  'lockRatio',
  'applyResize',
  'presets',
  'stripExif',
  'applyCrop',
  'generateBase64',
  'exportFavicon',
  'applyWatermark',
  'buildPdf',
  'downloadPdf',
  'guidesSummary',
  'faqTitle',
  'homeGuidesTitle'
];

describe('i18n keys', () => {
  it('keeps English and Korean dictionaries aligned', () => {
    const en = Object.keys(STRINGS.en).sort();
    const ko = Object.keys(STRINGS.ko).sort();
    assert.deepEqual(en, ko);
    assert.deepEqual(I18N_KEYS.sort(), en);
    for (const key of en) {
      assert.equal(typeof STRINGS.en[key], 'string');
      assert.equal(typeof STRINGS.ko[key], 'string');
      assert.ok(STRINGS.en[key].length > 0, key);
      assert.ok(STRINGS.ko[key].length > 0, key);
    }
  });

  it('uses the required privacy badge copy', () => {
    assert.equal(STRINGS.en.privacyBadge, '100% Local — Images Never Leave Your Device');
    assert.match(STRINGS.ko.privacyBadge, /100% 로컬/);
  });

  it('labels the $0+ free starter CTA in Korean and English', () => {
    assert.match(STRINGS.ko.resultCtaStore, /\$0\+/);
    assert.match(STRINGS.ko.resultCtaStore, /무료 스타터/);
    assert.match(STRINGS.ko.resultCtaStore, /프리랜서/);
    assert.match(STRINGS.ko.resultCtaStore, /크리에이터/);
    assert.match(STRINGS.en.resultCtaStore, /\$0\+/);
    assert.match(STRINGS.en.resultCtaStore, /free starter/i);
    assert.match(STRINGS.en.resultCtaStore, /freelancers and creators who process images locally/);
    assert.match(STRINGS.ko.footerGumroad, /\$0\+/);
    assert.match(STRINGS.en.footerGumroad, /\$0\+/);
  });

  it('keeps headings and labels free of trailing periods', () => {
    for (const key of HEADING_KEYS) {
      assert.equal(STRINGS.en[key].endsWith('.'), false, key);
      assert.equal(STRINGS.ko[key].endsWith('.'), false, key);
    }
  });
});
