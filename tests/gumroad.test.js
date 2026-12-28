import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  GUMROAD_FOOTER_HREF,
  GUMROAD_FOOTER_HREF_EN,
  GUMROAD_FOOTER_HREF_KR,
  GUMROAD_RESULT_HREF_EN,
  GUMROAD_RESULT_HREF_KR,
  gumroadFooterHref,
  gumroadResultHref,
  isGumroadStoreHome
} from '../src/lib/site.js';

const KR_RESULT =
  'https://jinkim6.gumroad.com/l/2027-kr-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=result_cta&utm_campaign=freelance_starter_free&utm_content=kr';
const EN_RESULT =
  'https://jinkim6.gumroad.com/l/2027-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=result_cta&utm_campaign=freelance_starter_free&utm_content=en';
const KR_FOOTER =
  'https://jinkim6.gumroad.com/l/2027-kr-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=footer_cta&utm_campaign=freelance_starter_free&utm_content=kr';
const EN_FOOTER =
  'https://jinkim6.gumroad.com/l/2027-free-freelance-invoice-expense-starter?utm_source=imgclean-local&utm_medium=footer_cta&utm_campaign=freelance_starter_free&utm_content=en';

const STORE_HOME = /https:\/\/jinkim6\.gumroad\.com\/?(?:[?#"'&\s>]|$)/;

describe('Gumroad $0+ free starter URLs', () => {
  it('returns the exact KR and EN result and footer starter URLs', () => {
    assert.equal(GUMROAD_RESULT_HREF_KR, KR_RESULT);
    assert.equal(GUMROAD_RESULT_HREF_EN, EN_RESULT);
    assert.equal(GUMROAD_FOOTER_HREF_KR, KR_FOOTER);
    assert.equal(GUMROAD_FOOTER_HREF_EN, EN_FOOTER);
    assert.equal(GUMROAD_FOOTER_HREF, KR_FOOTER);
    assert.equal(gumroadResultHref('kr'), KR_RESULT);
    assert.equal(gumroadResultHref('en'), EN_RESULT);
    assert.equal(gumroadFooterHref('kr'), KR_FOOTER);
    assert.equal(gumroadFooterHref('en'), EN_FOOTER);
    assert.equal(gumroadResultHref('ko'), KR_RESULT);
    assert.equal(isGumroadStoreHome(KR_RESULT), false);
    assert.equal(isGumroadStoreHome(EN_RESULT), false);
    assert.equal(isGumroadStoreHome('https://jinkim6.gumroad.com/'), true);
    assert.equal(isGumroadStoreHome('https://jinkim6.gumroad.com/?utm_source=imgclean-local'), true);
  });

  it('keeps homepage HTML and JS free of bare Gumroad store-home links', () => {
    const files = [
      '../index.html',
      '../src/main.js',
      '../src/lib/site.js',
      '../src/i18n.js',
      '../public/boot-lang.js'
    ];
    for (const file of files) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8');
      assert.equal(STORE_HOME.test(source), false, file);
      assert.equal(source.includes('utm_campaign=store_home'), false, file);
    }
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
    assert.equal(html.includes(KR_RESULT.replaceAll('&', '&amp;')), true);
    assert.equal(html.includes(KR_FOOTER.replaceAll('&', '&amp;')), true);
    const boot = readFileSync(new URL('../public/boot-lang.js', import.meta.url), 'utf8');
    assert.equal(boot.includes(EN_RESULT), true);
    assert.equal(boot.includes(EN_FOOTER), true);
  });
});
