import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { inspectImageBytes, parseJpegMarkers, parsePngChunks, parseTiff, parseWebpChunks } from '../src/lib/exif.js';
import { detectMime } from '../src/lib/mime.js';
import { buildJpeg, buildPng, buildTiff, buildWebp } from './helpers.js';

describe('EXIF and JPEG marker parsing', () => {
  it('detects JPEG PNG and WebP magic bytes', () => {
    assert.equal(detectMime(buildJpeg()), 'image/jpeg');
    assert.equal(detectMime(buildPng()), 'image/png');
    assert.equal(detectMime(buildWebp()), 'image/webp');
  });

  it('walks JPEG markers and reads SOF dimensions', () => {
    const parsed = parseJpegMarkers(buildJpeg({ width: 64, height: 48 }));
    assert.equal(parsed.ok, true);
    assert.equal(parsed.width, 64);
    assert.equal(parsed.height, 48);
    assert.ok(parsed.markers.some((item) => item.name === 'SOI'));
    assert.ok(parsed.markers.some((item) => item.name === 'SOF0'));
    assert.equal(parsed.hasExif, false);
  });

  it('finds APP1 EXIF and a GPS IFD pointer', () => {
    const withExif = parseJpegMarkers(buildJpeg({ exif: true, width: 40, height: 20 }));
    assert.equal(withExif.hasExif, true);
    assert.equal(withExif.hasGps, false);

    const withGps = inspectImageBytes(buildJpeg({ gps: true, width: 40, height: 20 }));
    assert.equal(withGps.hasExif, true);
    assert.equal(withGps.hasGps, true);
    assert.equal(withGps.mime, 'image/jpeg');
    assert.equal(withGps.width, 40);
  });

  it('parses a little-endian TIFF header', () => {
    const plain = parseTiff(buildTiff());
    assert.equal(plain.ok, true);
    assert.equal(plain.hasGps, false);
    const gps = parseTiff(buildTiff({ gps: true }));
    assert.equal(gps.hasGps, true);
  });

  it('reads PNG IHDR and tEXt metadata presence', () => {
    const plain = parsePngChunks(buildPng({ width: 12, height: 7 }));
    assert.equal(plain.width, 12);
    assert.equal(plain.height, 7);
    assert.equal(plain.hasExif, false);
    const tagged = inspectImageBytes(buildPng({ text: true }));
    assert.equal(tagged.hasExif, true);
  });

  it('reads WebP VP8X size and EXIF GPS', () => {
    const plain = parseWebpChunks(buildWebp({ width: 30, height: 18 }));
    assert.equal(plain.width, 30);
    assert.equal(plain.height, 18);
    const tagged = inspectImageBytes(buildWebp({ gps: true, width: 30, height: 18 }));
    assert.equal(tagged.hasExif, true);
    assert.equal(tagged.hasGps, true);
  });
});
