export const PAGE_SIZES = {
  a4: { id: 'a4', width: 595.28, height: 841.89 },
  letter: { id: 'letter', width: 612, height: 792 }
};

export function clampMargin(value) {
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) return 36;
  return Math.min(144, number);
}

export function resolvePageSize(kind, imageWidth, imageHeight, margin) {
  const pad = clampMargin(margin);
  if (kind === 'fit') {
    const width = Math.max(1, Number(imageWidth) || 1) + pad * 2;
    const height = Math.max(1, Number(imageHeight) || 1) + pad * 2;
    return { width, height, margin: pad };
  }
  const page = PAGE_SIZES[kind] || PAGE_SIZES.a4;
  return { width: page.width, height: page.height, margin: pad };
}

export function fitImageOnPage(imageWidth, imageHeight, pageWidth, pageHeight, margin) {
  const imgW = Math.max(1, Number(imageWidth) || 1);
  const imgH = Math.max(1, Number(imageHeight) || 1);
  const pad = clampMargin(margin);
  const innerW = Math.max(1, pageWidth - pad * 2);
  const innerH = Math.max(1, pageHeight - pad * 2);
  const scale = Math.min(innerW / imgW, innerH / imgH);
  const width = imgW * scale;
  const height = imgH * scale;
  return {
    x: pad + (innerW - width) / 2,
    y: pad + (innerH - height) / 2,
    width,
    height,
    scale
  };
}

export function moveItem(list, from, to) {
  const next = Array.isArray(list) ? [...list] : [];
  if (from < 0 || to < 0 || from >= next.length || to >= next.length || from === to) return next;
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}
