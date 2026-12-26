export const MAX_EDGE = 16384;

export const PRESETS = [
  { id: 'youtube', width: 1280, height: 720, labelEn: 'YouTube Thumbnail 1280×720', labelKo: 'YouTube 썸네일 1280×720' },
  { id: 'shorts', width: 1080, height: 1920, labelEn: 'Shorts/Reels 1080×1920', labelKo: 'Shorts/Reels 1080×1920' },
  { id: 'og', width: 1200, height: 630, labelEn: 'Blog OG 1200×630', labelKo: '블로그 OG 1200×630' },
  { id: 'instagram', width: 1080, height: 1080, labelEn: 'Instagram Square 1080×1080', labelKo: 'Instagram 정사각 1080×1080' },
  { id: 'gumroad', width: 1280, height: 720, labelEn: 'Gumroad Cover 1280×720', labelKo: 'Gumroad 커버 1280×720' },
  { id: 'adobe', width: 2880, height: 1620, labelEn: 'Adobe Stock 4.6MP 2880×1620', labelKo: 'Adobe Stock 4.6MP 2880×1620' }
];

export function clampDimension(value, fallback = 1) {
  const number = Math.round(Number(value));
  if (!Number.isFinite(number) || number < 1) return fallback;
  return Math.min(number, MAX_EDGE);
}

export function aspectRatio(width, height) {
  const w = Number(width);
  const h = Number(height);
  if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) return 1;
  return w / h;
}

export function resizeWithLock({ srcW, srcH, width, height, lock, changed }) {
  const sourceW = clampDimension(srcW, 1);
  const sourceH = clampDimension(srcH, 1);
  let nextW = clampDimension(width, sourceW);
  let nextH = clampDimension(height, sourceH);
  if (lock) {
    if (changed === 'height') {
      nextW = clampDimension(Math.round(nextH * (sourceW / sourceH)), 1);
    } else {
      nextH = clampDimension(Math.round(nextW * (sourceH / sourceW)), 1);
    }
  }
  return { width: nextW, height: nextH };
}

export function fitInside(srcW, srcH, maxW, maxH) {
  const sourceW = clampDimension(srcW, 1);
  const sourceH = clampDimension(srcH, 1);
  const boxW = clampDimension(maxW, sourceW);
  const boxH = clampDimension(maxH, sourceH);
  const scale = Math.min(boxW / sourceW, boxH / sourceH, 1);
  return {
    width: clampDimension(Math.round(sourceW * scale), 1),
    height: clampDimension(Math.round(sourceH * scale), 1),
    scale
  };
}

export function getPreset(id) {
  return PRESETS.find((preset) => preset.id === id) || null;
}
