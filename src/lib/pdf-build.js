import { PDFDocument } from 'pdf-lib';
import { fitImageOnPage, resolvePageSize } from './pdf-layout.js';
import { canvasToBlob, loadImageFromBlob } from './canvas.js';

async function imageToPngBytes(file) {
  const image = await loadImageFromBlob(file);
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth || image.width;
  canvas.height = image.naturalHeight || image.height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(image, 0, 0);
  const blob = await canvasToBlob(canvas, 'image/png');
  return {
    bytes: new Uint8Array(await blob.arrayBuffer()),
    width: canvas.width,
    height: canvas.height
  };
}

export async function buildImagesPdf(files, { pageKind = 'a4', margin = 36 } = {}) {
  const pdf = await PDFDocument.create();
  for (const file of files) {
    const image = await imageToPngBytes(file);
    const pageSize = resolvePageSize(pageKind, image.width, image.height, margin);
    const page = pdf.addPage([pageSize.width, pageSize.height]);
    const embedded = await pdf.embedPng(image.bytes);
    const box = fitImageOnPage(image.width, image.height, pageSize.width, pageSize.height, pageSize.margin);
    page.drawImage(embedded, {
      x: box.x,
      y: box.y,
      width: box.width,
      height: box.height
    });
  }
  const bytes = await pdf.save();
  return new Blob([bytes], { type: 'application/pdf' });
}
