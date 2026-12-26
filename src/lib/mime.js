export const OUTPUT_FORMATS = {
  webp: { id: 'webp', mime: 'image/webp', ext: 'webp', lossy: true },
  png: { id: 'png', mime: 'image/png', ext: 'png', lossy: false },
  jpeg: { id: 'jpeg', mime: 'image/jpeg', ext: 'jpg', lossy: true }
};

export function normalizeFormat(value) {
  const key = String(value || '').toLowerCase();
  if (key === 'jpg' || key === 'jpeg' || key === 'image/jpeg') return 'jpeg';
  if (key === 'png' || key === 'image/png') return 'png';
  if (key === 'webp' || key === 'image/webp') return 'webp';
  return null;
}

export function detectMime(bytes) {
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
  if (data.length >= 3 && data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return 'image/jpeg';
  if (
    data.length >= 8 &&
    data[0] === 0x89 &&
    data[1] === 0x50 &&
    data[2] === 0x4e &&
    data[3] === 0x47 &&
    data[4] === 0x0d &&
    data[5] === 0x0a &&
    data[6] === 0x1a &&
    data[7] === 0x0a
  ) {
    return 'image/png';
  }
  if (
    data.length >= 12 &&
    data[0] === 0x52 &&
    data[1] === 0x49 &&
    data[2] === 0x46 &&
    data[3] === 0x46 &&
    data[8] === 0x57 &&
    data[9] === 0x45 &&
    data[10] === 0x42 &&
    data[11] === 0x50
  ) {
    return 'image/webp';
  }
  if (data.length >= 6 && data[0] === 0x47 && data[1] === 0x49 && data[2] === 0x46) return 'image/gif';
  if (data.length >= 2 && data[0] === 0x42 && data[1] === 0x4d) return 'image/bmp';
  return 'application/octet-stream';
}

export function replaceExt(filename, ext) {
  const base = String(filename || 'image').replace(/\.[^.]+$/, '');
  return `${base || 'image'}.${ext}`;
}

export function mimeToFormat(mime) {
  return normalizeFormat(mime) || 'png';
}
