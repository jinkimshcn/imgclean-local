import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  clampFontSize,
  clampOpacity,
  clampRotation,
  normalizeWatermarkMode,
  watermarkPlacements,
  watermarkTextAlign
} from '../src/lib/watermark.js';

describe('watermark layout', () => {
  it('clamps opacity, font size, and rotation', () => {
    assert.equal(clampOpacity(0), 0.05);
    assert.equal(clampOpacity(2), 1);
    assert.equal(clampOpacity(0.4), 0.4);
    assert.equal(clampFontSize(4), 8);
    assert.equal(clampFontSize(300), 240);
    assert.equal(clampRotation(-200), -180);
    assert.equal(clampRotation(200), 180);
  });

  it('places a corner stamp and a tiled grid', () => {
    assert.equal(normalizeWatermarkMode('nope'), 'br');
    assert.equal(watermarkTextAlign('tr'), 'right');
    assert.equal(watermarkTextAlign('tl'), 'left');
    assert.equal(watermarkTextAlign('tile'), 'center');
    const corner = watermarkPlacements({
      width: 960,
      height: 540,
      mode: 'br',
      fontSize: 32,
      textWidth: 180,
      gap: 40
    });
    assert.equal(corner.length, 1);
    assert.ok(corner[0].x > 900);
    const tiles = watermarkPlacements({
      width: 960,
      height: 540,
      mode: 'tile',
      fontSize: 32,
      textWidth: 180,
      gap: 40
    });
    assert.ok(tiles.length > 4);
  });
});
