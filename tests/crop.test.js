import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { centerCropRect, padLayout, parseRatio, resolvePadFill, PAD_FILLS } from '../src/lib/crop.js';

describe('aspect-ratio crop and pad math', () => {
  it('parses named and custom ratios', () => {
    assert.equal(parseRatio('16:9').value, 16 / 9);
    assert.equal(parseRatio('1200:630').w, 1200);
    assert.equal(parseRatio('bad'), null);
  });

  it('center-crops a wide image to 16:9 by trimming sides', () => {
    const rect = centerCropRect(2000, 1000, 16, 9);
    assert.equal(rect.height, 1000);
    assert.equal(rect.width, Math.round(1000 * (16 / 9)));
    assert.equal(rect.y, 0);
    assert.equal(rect.x, Math.round((2000 - rect.width) / 2));
  });

  it('center-crops a tall image to 1:1 by trimming top and bottom', () => {
    const rect = centerCropRect(800, 1200, 1, 1);
    assert.deepEqual(rect, { x: 0, y: 200, width: 800, height: 800 });
  });

  it('keeps a matching ratio unchanged', () => {
    assert.deepEqual(centerCropRect(1600, 900, 16, 9), { x: 0, y: 0, width: 1600, height: 900 });
  });

  it('pads a wide image to 9:16 by adding height', () => {
    const layout = padLayout(1600, 900, 9, 16);
    assert.equal(layout.canvasW, 1600);
    assert.equal(layout.canvasH, Math.round(1600 / (9 / 16)));
    assert.equal(layout.drawW, 1600);
    assert.equal(layout.drawH, 900);
    assert.equal(layout.drawX, 0);
    assert.equal(layout.drawY, Math.round((layout.canvasH - 900) / 2));
  });

  it('pads a tall image to 16:9 by adding width', () => {
    const layout = padLayout(900, 1600, 16, 9);
    assert.equal(layout.canvasH, 1600);
    assert.equal(layout.canvasW, Math.round(1600 * (16 / 9)));
    assert.equal(layout.drawY, 0);
    assert.equal(layout.drawX, Math.round((layout.canvasW - 900) / 2));
  });

  it('resolves dark and light pad fills', () => {
    assert.equal(resolvePadFill('dark'), PAD_FILLS.dark);
    assert.equal(resolvePadFill('light'), PAD_FILLS.light);
    assert.equal(resolvePadFill('#112233'), '#112233');
  });
});
