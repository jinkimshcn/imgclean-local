export function formatBytes(bytes) {
  const value = Number(bytes);
  if (!Number.isFinite(value) || value < 0) return '0 B';
  if (value < 1024) return `${Math.round(value)} B`;
  const units = ['KB', 'MB', 'GB'];
  let size = value / 1024;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024;
    unit += 1;
  }
  const digits = size >= 100 ? 0 : size >= 10 ? 1 : 2;
  return `${size.toFixed(digits)} ${units[unit]}`;
}

export function savingsPercent(before, after) {
  const start = Number(before);
  const end = Number(after);
  if (!Number.isFinite(start) || start <= 0 || !Number.isFinite(end)) return 0;
  return Math.round(((start - end) / start) * 1000) / 10;
}

export function formatSavings(before, after) {
  const pct = savingsPercent(before, after);
  if (pct > 0) return `${pct.toFixed(1)}%`;
  if (pct < 0) return `+${Math.abs(pct).toFixed(1)}%`;
  return '0.0%';
}

export function base64DecodedBytes(base64) {
  const clean = String(base64 || '').replace(/\s+/g, '');
  if (!clean) return 0;
  const padding = clean.endsWith('==') ? 2 : clean.endsWith('=') ? 1 : 0;
  return Math.max(0, Math.floor((clean.length * 3) / 4) - padding);
}

export function dataUriByteSize(dataUri) {
  const text = String(dataUri || '');
  const comma = text.indexOf(',');
  if (comma < 0) return 0;
  const meta = text.slice(0, comma);
  const payload = text.slice(comma + 1);
  if (/;base64/i.test(meta)) return base64DecodedBytes(payload);
  try {
    return decodeURIComponent(payload).length;
  } catch {
    return payload.length;
  }
}
