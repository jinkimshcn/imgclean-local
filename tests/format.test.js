import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { base64DecodedBytes, dataUriByteSize, formatBytes, formatSavings, savingsPercent } from '../src/lib/format.js';
import { bytesToBase64, toCssDataUri, toDataUri, base64WarningLevel } from '../src/lib/base64.js';
import { crc32, buildZip } from '../src/lib/zip.js';
import { FAVICON_SIZES, coverSquare, faviconFileName } from '../src/lib/favicon.js';

describe('Base64 and size formatting', () => {
  it('formats bytes and savings', () => {
    assert.equal(formatBytes(0), '0 B');
    assert.equal(formatBytes(512), '512 B');
    assert.equal(formatBytes(2048), '2.00 KB');
    assert.equal(savingsPercent(1000, 750), 25);
    assert.equal(formatSavings(1000, 750), '25.0%');
    assert.equal(formatSavings(1000, 1100), '+10.0%');
  });

  it('encodes Base64 and measures Data URI payload size', () => {
    const bytes = Uint8Array.from([0x49, 0x6d, 0x67]);
    const base64 = bytesToBase64(bytes);
    assert.equal(base64, 'SW1n');
    assert.equal(base64DecodedBytes(base64), 3);
    const uri = toDataUri('image/png', base64);
    assert.equal(uri, 'data:image/png;base64,SW1n');
    assert.equal(dataUriByteSize(uri), 3);
    assert.equal(toCssDataUri(uri), 'url("data:image/png;base64,SW1n")');
  });

  it('warns when a Data URI payload is large', () => {
    assert.equal(base64WarningLevel(1024), 'ok');
    assert.equal(base64WarningLevel(32 * 1024), 'warn');
    assert.equal(base64WarningLevel(100 * 1024), 'hard');
  });

  it('builds a store ZIP with a valid CRC and favicon names', () => {
    const payload = Uint8Array.from([1, 2, 3, 4]);
    assert.equal(crc32(payload) > 0, true);
    const zip = buildZip([{ name: 'favicon-16x16.png', bytes: payload }]);
    assert.equal(zip[0], 0x50);
    assert.equal(zip[1], 0x4b);
    assert.deepEqual(FAVICON_SIZES, [16, 32, 180, 512]);
    assert.equal(faviconFileName(16), 'favicon-16x16.png');
    assert.equal(faviconFileName(180), 'apple-touch-icon.png');
    const cover = coverSquare(100, 50, 32);
    assert.equal(cover.size, 32);
    assert.ok(cover.drawW >= 32);
  });
});
