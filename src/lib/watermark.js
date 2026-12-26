export const WATERMARK_MODES = ['tile', 'tl', 'tr', 'bl', 'br'];

export function clampOpacity(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0.35;
  return Math.min(1, Math.max(0.05, number));
}

export function clampFontSize(value) {
  const number = Math.round(Number(value));
  if (!Number.isFinite(number)) return 32;
  return Math.min(240, Math.max(8, number));
}

export function clampRotation(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return -24;
  return Math.min(180, Math.max(-180, number));
}

export function normalizeWatermarkMode(mode) {
  return WATERMARK_MODES.includes(mode) ? mode : 'br';
}

export function watermarkPlacements({ width, height, mode, fontSize, textWidth, gap }) {
  const canvasW = Math.max(1, Number(width) || 1);
  const canvasH = Math.max(1, Number(height) || 1);
  const size = clampFontSize(fontSize);
  const markW = Math.max(size, Number(textWidth) || size * 4);
  const spacing = Math.max(size, Number(gap) || size * 1.6);
  const place = normalizeWatermarkMode(mode);

  if (place === 'tile') {
    const stepX = markW + spacing;
    const stepY = size + spacing;
    const positions = [];
    for (let y = stepY / 2; y < canvasH + stepY; y += stepY) {
      for (let x = stepX / 2; x < canvasW + stepX; x += stepX) {
        positions.push({ x, y });
      }
    }
    return positions;
  }

  const pad = Math.max(12, Math.round(size * 0.6));
  const map = {
    tl: { x: pad, y: pad + size / 2 },
    tr: { x: canvasW - pad, y: pad + size / 2 },
    bl: { x: pad, y: canvasH - pad },
    br: { x: canvasW - pad, y: canvasH - pad }
  };
  return [map[place]];
}

export function watermarkTextAlign(mode) {
  const place = normalizeWatermarkMode(mode);
  if (place === 'tr' || place === 'br') return 'right';
  if (place === 'tile') return 'center';
  return 'left';
}
