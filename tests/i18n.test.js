import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { I18N_KEYS, STRINGS } from '../src/i18n.js';

const HEADING_KEYS = [
  'brand',
  'privacyBadge',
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

  it('keeps headings and labels free of trailing periods', () => {
    for (const key of HEADING_KEYS) {
      assert.equal(STRINGS.en[key].endsWith('.'), false, key);
      assert.equal(STRINGS.ko[key].endsWith('.'), false, key);
    }
  });
});
