import { clampDimension } from './dimensions.js';

export const RATIOS = [
  { id: '16:9', w: 16, h: 9 },
  { id: '9:16', w: 9, h: 16 },
  { id: '1:1', w: 1, h: 1 },
  { id: '4:3', w: 4, h: 3 },
  { id: '4:5', w: 4, h: 5 },
  { id: '1200:630', w: 1200, h: 630 }
];

export const PAD_FILLS = {
  dark: '#0b0d11',
  light: '#f4f6fa'
};

export function parseRatio(id) {
  const found = RATIOS.find((ratio) => ratio.id === id);
  if (found) return { w: found.w, h: found.h, value: found.w / found.h };
  const match = String(id || '').match(/^(\d+(?:\.\d+)?)\s*[:/]\s*(\d+(?:\.\d+)?)$/);
  if (!match) return null;
  const w = Number(match[1]);
  const h = Number(match[2]);
  if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) return null;
  return { w, h, value: w / h };
}

export function centerCropRect(srcW, srcH, ratioW, ratioH) {
  const width = clampDimension(srcW, 1);
  const height = clampDimension(srcH, 1);
  const target = ratioW / ratioH;
  const source = width / height;
  if (Math.abs(source - target) < 1e-9) {
    return { x: 0, y: 0, width, height };
  }
  if (source > target) {
    const cropW = Math.max(1, Math.round(height * target));
    const x = Math.round((width - cropW) / 2);
    return { x, y: 0, width: Math.min(cropW, width), height };
  }
  const cropH = Math.max(1, Math.round(width / target));
  const y = Math.round((height - cropH) / 2);
  return { x: 0, y, width, height: Math.min(cropH, height) };
}

export function padLayout(srcW, srcH, ratioW, ratioH) {
  const width = clampDimension(srcW, 1);
  const height = clampDimension(srcH, 1);
  const target = ratioW / ratioH;
  const source = width / height;
  if (Math.abs(source - target) < 1e-9) {
    return { canvasW: width, canvasH: height, drawX: 0, drawY: 0, drawW: width, drawH: height };
  }
  if (source > target) {
    const canvasW = width;
    const canvasH = Math.max(height, Math.round(width / target));
    const drawY = Math.round((canvasH - height) / 2);
    return { canvasW, canvasH, drawX: 0, drawY, drawW: width, drawH: height };
  }
  const canvasH = height;
  const canvasW = Math.max(width, Math.round(height * target));
  const drawX = Math.round((canvasW - width) / 2);
  return { canvasW, canvasH, drawX, drawY: 0, drawW: width, drawH: height };
}

export function resolvePadFill(fill) {
  if (fill === 'light' || fill === PAD_FILLS.light) return PAD_FILLS.light;
  if (typeof fill === 'string' && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(fill)) return fill;
  return PAD_FILLS.dark;
}
