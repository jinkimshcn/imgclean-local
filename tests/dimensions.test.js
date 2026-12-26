import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { PRESETS, clampDimension, fitInside, getPreset, resizeWithLock } from '../src/lib/dimensions.js';

describe('dimension calculations', () => {
  it('lists the six social presets with exact pixels', () => {
    assert.equal(PRESETS.length, 6);
    assert.deepEqual(
      PRESETS.map((item) => [item.id, item.width, item.height]),
      [
        ['youtube', 1280, 720],
        ['shorts', 1080, 1920],
        ['og', 1200, 630],
        ['instagram', 1080, 1080],
        ['gumroad', 1280, 720],
        ['adobe', 2880, 1620]
      ]
    );
    assert.equal(getPreset('og').width, 1200);
  });

  it('clamps invalid and oversized edges', () => {
    assert.equal(clampDimension(0), 1);
    assert.equal(clampDimension(-4), 1);
    assert.equal(clampDimension(12.6), 13);
    assert.equal(clampDimension(20000), 16384);
  });

  it('locks aspect ratio when width or height changes', () => {
    const fromWidth = resizeWithLock({
      srcW: 1920,
      srcH: 1080,
      width: 1280,
      height: 999,
      lock: true,
      changed: 'width'
    });
    assert.deepEqual(fromWidth, { width: 1280, height: 720 });

    const fromHeight = resizeWithLock({
      srcW: 1920,
      srcH: 1080,
      width: 10,
      height: 540,
      lock: true,
      changed: 'height'
    });
    assert.deepEqual(fromHeight, { width: 960, height: 540 });
  });

  it('leaves both edges free when lock is off', () => {
    const next = resizeWithLock({
      srcW: 800,
      srcH: 600,
      width: 100,
      height: 50,
      lock: false,
      changed: 'width'
    });
    assert.deepEqual(next, { width: 100, height: 50 });
  });

  it('fits inside a box without upscaling', () => {
    assert.deepEqual(fitInside(2000, 1000, 1000, 1000), { width: 1000, height: 500, scale: 0.5 });
    assert.deepEqual(fitInside(100, 50, 400, 400), { width: 100, height: 50, scale: 1 });
  });
});
