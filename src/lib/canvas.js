import { OUTPUT_FORMATS, mimeToFormat } from './mime.js';
import { coverSquare } from './favicon.js';
import { centerCropRect, padLayout, parseRatio, resolvePadFill } from './crop.js';
import { clampDimension } from './dimensions.js';
import {
  clampFontSize,
  clampOpacity,
  clampRotation,
  normalizeWatermarkMode,
  watermarkPlacements,
  watermarkTextAlign
} from './watermark.js';

export function loadImageFromBlob(blob) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('decode-failed'));
    };
    image.src = url;
  });
}

export function canvasToBlob(canvas, mime, quality) {
  return new Promise((resolve, reject) => {
    const q = typeof quality === 'number' ? Math.min(1, Math.max(0.1, quality)) : undefined;
    canvas.toBlob(
      (blob) => {
        if (!blob) reject(new Error('encode-failed'));
        else resolve(blob);
      },
      mime,
      q
    );
  });
}

export function drawToCanvas(image, width, height, fill) {
  const canvas = document.createElement('canvas');
  canvas.width = clampDimension(width, image.naturalWidth || image.width || 1);
  canvas.height = clampDimension(height, image.naturalHeight || image.height || 1);
  const ctx = canvas.getContext('2d', { alpha: true });
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

export async function encodeImage(image, format, qualityPercent) {
  const spec = OUTPUT_FORMATS[format] || OUTPUT_FORMATS.png;
  const canvas = drawToCanvas(image, image.naturalWidth || image.width, image.naturalHeight || image.height, spec.id === 'jpeg' ? '#ffffff' : null);
  const quality = spec.lossy ? (Number(qualityPercent) || 80) / 100 : undefined;
  const blob = await canvasToBlob(canvas, spec.mime, quality);
  return { blob, canvas, mime: spec.mime, format: spec.id };
}

export async function resizeImage(image, width, height, format, qualityPercent) {
  const spec = OUTPUT_FORMATS[format] || OUTPUT_FORMATS.png;
  const canvas = drawToCanvas(image, width, height, spec.id === 'jpeg' ? '#ffffff' : null);
  const quality = spec.lossy ? (Number(qualityPercent) || 90) / 100 : undefined;
  const blob = await canvasToBlob(canvas, spec.mime, quality);
  return { blob, canvas, mime: spec.mime };
}

export async function stripMetadata(image, sourceMime, qualityPercent = 92) {
  const format = mimeToFormat(sourceMime);
  return encodeImage(image, format === 'jpeg' || format === 'webp' || format === 'png' ? format : 'png', qualityPercent);
}

export async function cropOrPad(image, ratioId, mode, fill, format, qualityPercent) {
  const ratio = parseRatio(ratioId) || parseRatio('16:9');
  const srcW = image.naturalWidth || image.width;
  const srcH = image.naturalHeight || image.height;
  const spec = OUTPUT_FORMATS[format] || OUTPUT_FORMATS.png;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { alpha: true });

  if (mode === 'pad') {
    const layout = padLayout(srcW, srcH, ratio.w, ratio.h);
    canvas.width = layout.canvasW;
    canvas.height = layout.canvasH;
    ctx.fillStyle = resolvePadFill(fill);
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, layout.drawX, layout.drawY, layout.drawW, layout.drawH);
  } else {
    const rect = centerCropRect(srcW, srcH, ratio.w, ratio.h);
    canvas.width = rect.width;
    canvas.height = rect.height;
    if (spec.id === 'jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(image, rect.x, rect.y, rect.width, rect.height, 0, 0, rect.width, rect.height);
  }

  const quality = spec.lossy ? (Number(qualityPercent) || 90) / 100 : undefined;
  const blob = await canvasToBlob(canvas, spec.mime, quality);
  return { blob, canvas, mime: spec.mime, width: canvas.width, height: canvas.height };
}

export async function renderFavicon(image, size) {
  const layout = coverSquare(image.naturalWidth || image.width, image.naturalHeight || image.height, size);
  const canvas = document.createElement('canvas');
  canvas.width = layout.size;
  canvas.height = layout.size;
  const ctx = canvas.getContext('2d', { alpha: true });
  ctx.clearRect(0, 0, layout.size, layout.size);
  ctx.drawImage(image, layout.drawX, layout.drawY, layout.drawW, layout.drawH);
  const blob = await canvasToBlob(canvas, 'image/png');
  return { blob, canvas, size: layout.size };
}

export function drawWatermark(ctx, width, height, options) {
  const text = String(options.text || '').trim() || 'ImgClean Local';
  const opacity = clampOpacity(options.opacity);
  const fontSize = clampFontSize(options.fontSize);
  const rotation = clampRotation(options.rotation);
  const mode = normalizeWatermarkMode(options.mode);
  const color = options.color || '#ffffff';
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.fillStyle = color;
  ctx.font = `600 ${fontSize}px ui-sans-serif, system-ui, sans-serif`;
  ctx.textAlign = watermarkTextAlign(mode);
  ctx.textBaseline = 'middle';
  const textWidth = ctx.measureText(text).width;
  const placements = watermarkPlacements({
    width,
    height,
    mode,
    fontSize,
    textWidth,
    gap: fontSize * 1.4
  });
  const radians = (rotation * Math.PI) / 180;
  for (const pos of placements) {
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.rotate(radians);
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

export async function renderWatermark(image, options, formatId = 'png', qualityPercent = 90) {
  const spec = OUTPUT_FORMATS[formatId] || OUTPUT_FORMATS.png;
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth || image.width;
  canvas.height = image.naturalHeight || image.height;
  const ctx = canvas.getContext('2d', { alpha: spec.alpha });
  if (!spec.alpha) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(image, 0, 0);
  drawWatermark(ctx, canvas.width, canvas.height, options);
  const quality = spec.lossy ? (Number(qualityPercent) || 90) / 100 : undefined;
  const blob = await canvasToBlob(canvas, spec.mime, quality);
  return { blob, canvas, mime: spec.mime, width: canvas.width, height: canvas.height };
}

export async function blobToBytes(blob) {
  const buffer = await blob.arrayBuffer();
  return new Uint8Array(buffer);
}
