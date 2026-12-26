import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { PDFDocument } from 'pdf-lib';
import { clampMargin, fitImageOnPage, moveItem, resolvePageSize } from '../src/lib/pdf-layout.js';

describe('pdf layout', () => {
  it('resolves A4, Letter, and fit-to-image pages', () => {
    const a4 = resolvePageSize('a4', 960, 540, 36);
    assert.equal(a4.width, 595.28);
    assert.equal(a4.height, 841.89);
    const letter = resolvePageSize('letter', 960, 540, 36);
    assert.equal(letter.width, 612);
    assert.equal(letter.height, 792);
    const fit = resolvePageSize('fit', 960, 540, 20);
    assert.equal(fit.width, 1000);
    assert.equal(fit.height, 580);
    assert.equal(clampMargin(-4), 36);
  });

  it('fits an image inside page margins and reorders items', () => {
    const box = fitImageOnPage(960, 540, 595.28, 841.89, 36);
    assert.ok(box.width <= 595.28 - 72);
    assert.ok(box.height <= 841.89 - 72);
    assert.ok(box.x >= 36);
    assert.ok(box.y >= 36);
    assert.deepEqual(moveItem(['a', 'b', 'c'], 0, 2), ['b', 'c', 'a']);
    assert.deepEqual(moveItem(['a', 'b', 'c'], 2, 0), ['c', 'a', 'b']);
  });

  it('writes a one-page PDF with pdf-lib', async () => {
    const pdf = await PDFDocument.create();
    pdf.addPage([595.28, 841.89]);
    const bytes = await pdf.save();
    assert.ok(bytes.byteLength > 100);
    assert.equal(String.fromCharCode(...bytes.slice(0, 4)), '%PDF');
  });
});
