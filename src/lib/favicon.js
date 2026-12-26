export const FAVICON_SIZES = [16, 32, 180, 512];

export function faviconFileName(size) {
  const edge = Number(size);
  if (edge === 180) return 'apple-touch-icon.png';
  if (edge === 512) return 'android-chrome-512x512.png';
  return `favicon-${edge}x${edge}.png`;
}

export function coverSquare(srcW, srcH, size) {
  const width = Math.max(1, Math.round(Number(srcW) || 1));
  const height = Math.max(1, Math.round(Number(srcH) || 1));
  const edge = Math.max(1, Math.round(Number(size) || 1));
  const scale = Math.max(edge / width, edge / height);
  const drawW = width * scale;
  const drawH = height * scale;
  return {
    size: edge,
    drawX: (edge - drawW) / 2,
    drawY: (edge - drawH) / 2,
    drawW,
    drawH
  };
}
