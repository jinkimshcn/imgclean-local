import JSZip from 'jszip';
import { STRINGS, detectInitialLang } from './i18n.js';
import { formatBytes, formatSavings, dataUriByteSize } from './lib/format.js';
import { PRESETS, resizeWithLock, clampDimension } from './lib/dimensions.js';
import { inspectImageBytes } from './lib/exif.js';
import { bytesToBase64, toDataUri, toCssDataUri, base64WarningLevel } from './lib/base64.js';
import { FAVICON_SIZES, faviconFileName } from './lib/favicon.js';
import { replaceExt } from './lib/mime.js';
import { buildZip } from './lib/zip.js';
import { fitImageOnPage, moveItem, resolvePageSize } from './lib/pdf-layout.js';
import { buildImagesPdf } from './lib/pdf-build.js';
import {
  blobToBytes,
  cropOrPad,
  encodeImage,
  loadImageFromBlob,
  renderFavicon,
  renderWatermark,
  resizeImage,
  stripMetadata
} from './lib/canvas.js';
import {
  PDFLOCAL_HREF,
  QRLOCAL_HREF,
  SHEETFIX_HREF,
  gumroadFooterHref,
  gumroadResultHref,
  sisterHref
} from './lib/site.js';

const MAX_BYTES = 25 * 1024 * 1024;
const TOOL_TABS = ['convert', 'resize', 'exif', 'crop', 'export', 'watermark', 'to-pdf'];

const state = {
  lang: 'ko',
  tab: 'convert',
  convert: { items: [], selected: 0 },
  resize: { file: null, image: null, blob: null, srcW: 0, srcH: 0 },
  exif: { file: null, bytes: null, image: null, info: null },
  crop: { file: null, image: null, blob: null },
  export: { file: null, image: null, dataUri: '', css: '' },
  watermark: { items: [], selected: 0 },
  pdf: { items: [], selected: 0, blob: null }
};

const $ = (id) => document.getElementById(id);

function t(key) {
  return STRINGS[state.lang][key] || key;
}

function announce(message, assertive = false) {
  const node = $(assertive ? 'live-alert' : 'live-polite');
  if (!node || !message) return;
  node.textContent = '';
  requestAnimationFrame(() => {
    node.textContent = message;
  });
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function syncHeaderOffset() {
  const header = document.querySelector('.topbar');
  if (!header) return;
  const height = Math.ceil(header.getBoundingClientRect().height);
  document.documentElement.style.setProperty('--header-h', `${height}px`);
}

function revealResult(selector) {
  const node = document.querySelector(selector);
  if (!node) return;
  const mobile = window.matchMedia('(max-width: 640px)').matches;
  node.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: mobile ? 'start' : 'nearest',
    inline: 'nearest'
  });
}

const RESULT_NEXT = {
  convert: {
    primary: { href: PDFLOCAL_HREF, key: 'resultCtaPdf', campaign: 'convert_pdf' },
    secondary: { href: QRLOCAL_HREF, key: 'resultCtaQr', campaign: 'convert_qr' }
  },
  resize: {
    primary: { href: QRLOCAL_HREF, key: 'resultCtaQr', campaign: 'resize_qr' },
    secondary: { href: SHEETFIX_HREF, key: 'resultCtaSheet', campaign: 'resize_sheet' }
  },
  exif: {
    primary: { href: PDFLOCAL_HREF, key: 'resultCtaPdf', campaign: 'exif_pdf' },
    secondary: { href: QRLOCAL_HREF, key: 'resultCtaQr', campaign: 'exif_qr' }
  },
  crop: {
    primary: { href: QRLOCAL_HREF, key: 'resultCtaQr', campaign: 'crop_qr' },
    secondary: { href: SHEETFIX_HREF, key: 'resultCtaSheet', campaign: 'crop_sheet' }
  },
  export: {
    primary: { href: QRLOCAL_HREF, key: 'resultCtaQr', campaign: 'export_qr' },
    secondary: { href: PDFLOCAL_HREF, key: 'resultCtaPdf', campaign: 'export_pdf' }
  },
  watermark: {
    primary: { href: QRLOCAL_HREF, key: 'resultCtaQr', campaign: 'watermark_qr' },
    secondary: { href: PDFLOCAL_HREF, key: 'resultCtaPdf', campaign: 'watermark_pdf' }
  },
  'to-pdf': {
    primary: { href: PDFLOCAL_HREF, key: 'resultCtaPdf', campaign: 'pdf_pdf' },
    secondary: { href: SHEETFIX_HREF, key: 'resultCtaSheet', campaign: 'pdf_sheet' }
  }
};

function hasTabResult(tab = state.tab) {
  if (tab === 'convert') return state.convert.items.some((item) => item.result);
  if (tab === 'resize') return Boolean(state.resize.blob);
  if (tab === 'exif') return Boolean($('exif-status') && !$('exif-status').classList.contains('hidden'));
  if (tab === 'crop') return Boolean(state.crop.blob);
  if (tab === 'export') return Boolean(state.export.dataUri);
  if (tab === 'watermark') return state.watermark.items.some((item) => item.result);
  if (tab === 'to-pdf') return Boolean(state.pdf.blob);
  return false;
}

function updateResultCta() {
  const box = $('result-cta');
  if (!box) return;
  const next = RESULT_NEXT[state.tab];
  const visible = Boolean(next) && hasTabResult();
  box.classList.toggle('hidden', !visible);
  if (!visible) return;
  const content = state.lang === 'ko' ? 'kr' : 'en';
  const primary = $('result-cta-primary');
  const secondary = $('result-cta-secondary');
  const store = $('result-cta-store');
  primary.href = sisterHref(next.primary.href, next.primary.campaign);
  primary.textContent = t(next.primary.key);
  secondary.href = sisterHref(next.secondary.href, next.secondary.campaign);
  secondary.textContent = t(next.secondary.key);
  store.href = gumroadResultHref(content);
  store.textContent = t('resultCtaStore');
}

function updateFooterLinks() {
  const gumroad = $('footer-gumroad');
  if (gumroad) gumroad.href = gumroadFooterHref(state.lang === 'ko' ? 'kr' : 'en');
}

function setMeta(name, value, attr = 'name') {
  const node = document.querySelector(`meta[${attr}="${name}"]`);
  if (node) node.setAttribute('content', value);
}

function applyI18n() {
  const dict = STRINGS[state.lang];
  document.documentElement.lang = dict.htmlLang;
  document.title = dict.title;
  setMeta('description', dict.description);
  setMeta('og:title', dict.title, 'property');
  setMeta('og:description', dict.description, 'property');

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (dict[key]) node.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((node) => {
    const key = node.getAttribute('data-i18n-aria');
    if (dict[key]) node.setAttribute('aria-label', dict[key]);
  });

  const ko = state.lang === 'ko';
  $('guide-ko').classList.toggle('hidden', !ko);
  $('guide-en').classList.toggle('hidden', ko);
  $('faq-ko').classList.toggle('hidden', !ko);
  $('faq-en').classList.toggle('hidden', ko);
  $('seo-guides-ko').classList.toggle('hidden', !ko);
  $('seo-guides-en').classList.toggle('hidden', ko);
  renderPresets();
  renderConvertList();
  renderWatermarkList();
  renderPdfList();
  updateFooterLinks();
  updateResultCta();
  document.documentElement.classList.remove('i18n-pending');
  syncHeaderOffset();
}

function detectInitialTab() {
  const tab = new URLSearchParams(window.location.search).get('tab');
  return TOOL_TABS.includes(tab) ? tab : 'convert';
}

function setTab(name) {
  if (!TOOL_TABS.includes(name)) return;
  state.tab = name;
  for (const tab of TOOL_TABS) {
    const selected = tab === name;
    $(`tab-${tab}`).setAttribute('aria-selected', selected ? 'true' : 'false');
    $(`panel-${tab}`).classList.toggle('active', selected);
  }
  $(`tab-${name}`).scrollIntoView({ block: 'nearest', inline: 'nearest' });
  const url = new URL(window.location.href);
  url.searchParams.set('tab', name);
  url.searchParams.set('lang', state.lang);
  history.replaceState({}, '', url);
  updateResultCta();
}

function jumpToTool(tab) {
  setTab(tab);
  $('tool').scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
}

function showError(id, message) {
  const node = $(id);
  if (!node) return;
  node.textContent = message || '';
  node.classList.toggle('hidden', !message);
  if (message) announce(message, true);
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function setPreview(container, blobOrUrl) {
  container.replaceChildren();
  if (!blobOrUrl) {
    const empty = document.createElement('span');
    empty.className = 'empty';
    empty.textContent = t('emptyPreview');
    container.append(empty);
    return;
  }
  const img = document.createElement('img');
  img.alt = '';
  img.src = typeof blobOrUrl === 'string' ? blobOrUrl : URL.createObjectURL(blobOrUrl);
  container.append(img);
}

async function fileToImage(file) {
  if (!file) throw new Error(t('needFile'));
  if (file.size > MAX_BYTES) throw new Error(t('fileTooLarge'));
  return loadImageFromBlob(file);
}

function hash2(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function valueNoise(x, y) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const n00 = hash2(x0, y0);
  const n10 = hash2(x0 + 1, y0);
  const n01 = hash2(x0, y0 + 1);
  const n11 = hash2(x0 + 1, y0 + 1);
  const nx0 = n00 + (n10 - n00) * sx;
  const nx1 = n01 + (n11 - n01) * sx;
  return nx0 + (nx1 - nx0) * sy;
}

function fbm(x, y, octaves) {
  let amp = 0.5;
  let freq = 1;
  let sum = 0;
  let norm = 0;
  for (let i = 0; i < octaves; i += 1) {
    sum += amp * valueNoise(x * freq, y * freq);
    norm += amp;
    amp *= 0.5;
    freq *= 2.03;
  }
  return sum / norm;
}

function mixChannel(a, b, t) {
  return a + (b - a) * t;
}

function makeSampleBlob() {
  const width = 960;
  const height = 540;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(width, height);
  const data = image.data;
  const horizon = height * 0.39;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * 4;
      const nx = x / width;
      const ny = y / height;
      const grain = (hash2(x * 0.91, y * 1.17) - 0.5) * 14;
      let r;
      let g;
      let b;

      if (y < horizon + 8) {
        const skyT = y / horizon;
        r = mixChannel(92, 168, skyT);
        g = mixChannel(128, 184, skyT);
        b = mixChannel(168, 198, skyT);
        const wisps = fbm(nx * 3.2, ny * 6.4, 5);
        const cloud = Math.max(0, wisps - 0.52) * 1.8;
        r = mixChannel(r, 226, Math.min(0.55, cloud));
        g = mixChannel(g, 230, Math.min(0.55, cloud));
        b = mixChannel(b, 234, Math.min(0.55, cloud));
        const hazeBand = Math.max(0, (y - (horizon - 28)) / 36);
        r = mixChannel(r, 186, hazeBand * 0.45);
        g = mixChannel(g, 196, hazeBand * 0.45);
        b = mixChannel(b, 204, hazeBand * 0.45);
      } else {
        const depth = (y - horizon) / (height - horizon);
        const persp = 0.18 + depth * 1.35;
        const wx = (nx - 0.5) / persp;
        const wz = 1.8 / persp;
        const elev = fbm(wx * 1.7 + 4.2, wz * 1.4, 6);
        const moist = fbm(wx * 3.1 + 9.5, wz * 2.2, 5);
        const blades = fbm(wx * 38 + depth * 12, wz * 34, 4);
        const grit = fbm(wx * 72, wz * 68, 3);
        const hx = fbm((wx + 0.01) * 1.7 + 4.2, wz * 1.4, 5) - fbm((wx - 0.01) * 1.7 + 4.2, wz * 1.4, 5);
        const hz = fbm(wx * 1.7 + 4.2, (wz + 0.01) * 1.4, 5) - fbm(wx * 1.7 + 4.2, (wz - 0.01) * 1.4, 5);
        const light = Math.max(0.35, Math.min(1.05, 0.7 - hx * 8 - hz * 5));
        const dirt = Math.max(0, 0.42 - moist) * 1.4;
        const rock = Math.max(0, elev - 0.62) * 2.2;
        r = mixChannel(58, 118, light) + blades * 22 + grit * 10;
        g = mixChannel(86, 142, light) + blades * 26 + grit * 8;
        b = mixChannel(42, 72, light) + blades * 10;
        r = mixChannel(r, 132, dirt);
        g = mixChannel(g, 112, dirt);
        b = mixChannel(b, 72, dirt);
        r = mixChannel(r, 118, rock);
        g = mixChannel(g, 116, rock);
        b = mixChannel(b, 108, rock);
        const haze = Math.max(0, 1 - depth * 1.55);
        r = mixChannel(r, 168, haze * 0.42);
        g = mixChannel(g, 180, haze * 0.42);
        b = mixChannel(b, 190, haze * 0.42);
      }

      data[i] = Math.max(0, Math.min(255, r + grain));
      data[i + 1] = Math.max(0, Math.min(255, g + grain * 0.92));
      data[i + 2] = Math.max(0, Math.min(255, b + grain * 0.8));
      data[i + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}

async function sampleFile(name = 'imgclean-sample.png') {
  const blob = await makeSampleBlob();
  return new File([blob], name, { type: 'image/png' });
}

function imageFilesFromList(fileList) {
  return [...(fileList || [])].filter((file) => file.type.startsWith('image/') || !file.type);
}

function bindDropzone(zone, input, onFiles) {
  zone.addEventListener('dragover', (event) => {
    event.preventDefault();
    zone.classList.add('drag');
  });
  zone.addEventListener('dragleave', () => zone.classList.remove('drag'));
  zone.addEventListener('drop', async (event) => {
    event.preventDefault();
    zone.classList.remove('drag');
    const files = imageFilesFromList(event.dataTransfer.files);
    if (files.length) await onFiles(files);
  });
  zone.addEventListener('click', (event) => {
    if (event.target.closest('button, a, label, input, select, textarea')) return;
    input.click();
  });
  zone.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    if (event.target !== zone) return;
    event.preventDefault();
    input.click();
  });
  input.addEventListener('change', async () => {
    const files = [...(input.files || [])];
    if (files.length) await onFiles(files);
    input.value = '';
  });
}

function u16be(n) {
  return [(n >> 8) & 255, n & 255];
}
function u16le(n) {
  return [n & 255, (n >> 8) & 255];
}
function u32le(n) {
  return [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >> 24) & 255];
}

function buildSampleExifTiff() {
  const count = 2;
  const ifdSize = 2 + count * 12 + 4;
  const makeOffset = 8 + ifdSize;
  const make = [0x49, 0x6d, 0x67, 0x00];
  const gpsIfdOffset = makeOffset + make.length;
  const bytes = [0x49, 0x49, 42, 0, ...u32le(8), ...u16le(count)];
  bytes.push(...u16le(0x010f), ...u16le(2), ...u32le(4), ...u32le(makeOffset));
  bytes.push(...u16le(0x8825), ...u16le(4), ...u32le(1), ...u32le(gpsIfdOffset));
  bytes.push(...u32le(0));
  bytes.push(...make);
  bytes.push(...u16le(1));
  bytes.push(...u16le(0x0001), ...u16le(2), ...u32le(2), 0x4e, 0x00, 0x00, 0x00);
  bytes.push(...u32le(0));
  return Uint8Array.from(bytes);
}

function insertJpegExif(jpeg) {
  if (jpeg.length < 2 || jpeg[0] !== 0xff || jpeg[1] !== 0xd8) return jpeg;
  const tiff = buildSampleExifTiff();
  const payload = [0x45, 0x78, 0x69, 0x66, 0x00, 0x00, ...tiff];
  const app1 = Uint8Array.from([0xff, 0xe1, ...u16be(payload.length + 2), ...payload]);
  const out = new Uint8Array(jpeg.length + app1.length);
  out.set(jpeg.subarray(0, 2), 0);
  out.set(app1, 2);
  out.set(jpeg.subarray(2), 2 + app1.length);
  return out;
}

async function sampleExifFile() {
  const png = await makeSampleBlob();
  const image = await loadImageFromBlob(png);
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 540;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 960, 540);
  ctx.drawImage(image, 0, 0);
  const jpegBlob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9));
  const jpeg = insertJpegExif(new Uint8Array(await jpegBlob.arrayBuffer()));
  return new File([jpeg], 'imgclean-sample.jpg', { type: 'image/jpeg' });
}

async function filesFromClipboard(clipboardData) {
  const files = imageFilesFromList(clipboardData?.files);
  if (files.length) return files;
  const items = [...(clipboardData?.items || [])];
  const pasted = [];
  for (const item of items) {
    if (item.kind === 'file' && item.type.startsWith('image/')) {
      const file = item.getAsFile();
      if (file) pasted.push(file);
    }
  }
  return pasted;
}

async function routeFilesToActiveTab(files) {
  if (!files.length) return;
  if (state.tab === 'convert') return addConvertFiles(files);
  if (state.tab === 'resize') return loadResizeFile(files[0]);
  if (state.tab === 'exif') return loadExifFile(files[0]);
  if (state.tab === 'crop') return loadCropFile(files[0]);
  if (state.tab === 'export') return loadExportFile(files[0]);
  if (state.tab === 'watermark') return addWatermarkFiles(files);
  if (state.tab === 'to-pdf') return addPdfFiles(files);
}

function renderPresets() {
  const row = $('resize-presets');
  row.replaceChildren();
  for (const preset of PRESETS) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'preset-btn';
    button.dataset.preset = preset.id;
    button.textContent = state.lang === 'ko' ? preset.labelKo : preset.labelEn;
    button.addEventListener('click', () => {
      $('resize-width').value = String(preset.width);
      $('resize-height').value = String(preset.height);
      row.querySelectorAll('.preset-btn').forEach((node) => node.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
    });
    row.append(button);
  }
}

function renderConvertList() {
  const list = $('convert-list');
  list.replaceChildren();
  $('convert-count').textContent = String(state.convert.items.length);
  state.convert.items.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'file-row';
    const name = document.createElement('span');
    name.textContent = item.file.name;
    const size = document.createElement('span');
    size.textContent = item.result
      ? `${formatBytes(item.file.size)} → ${formatBytes(item.result.size)} ${formatSavings(item.file.size, item.result.size)}`
      : formatBytes(item.file.size);
    const status = document.createElement('span');
    status.textContent = item.status === 'done' ? t('done') : item.status === 'failed' ? t('failed') : t('statusReady');
    const download = document.createElement('button');
    download.type = 'button';
    download.className = item.result ? 'btn btn-primary' : 'btn';
    download.textContent = t('downloadOne');
    download.disabled = !item.result;
    download.addEventListener('click', () => {
      if (item.result) downloadBlob(item.result, item.outName);
    });
    row.append(name, size, status, download);
    row.addEventListener('click', (event) => {
      if (event.target === download) return;
      state.convert.selected = index;
      updateConvertReadout();
    });
    list.append(row);
  });
  syncConvertActions();
}

function clearZoomCanvas(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

async function drawZoomCrop(canvas, blob) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (!blob) return;
  const image = await loadImageFromBlob(blob);
  const cropW = Math.max(1, Math.floor(canvas.width / 2));
  const cropH = Math.max(1, Math.floor(canvas.height / 2));
  const sx = Math.max(0, Math.floor((image.naturalWidth - cropW) / 2));
  const sy = Math.max(0, Math.floor((image.naturalHeight - cropH) / 2));
  ctx.drawImage(image, sx, sy, cropW, cropH, 0, 0, canvas.width, canvas.height);
}

async function updateConvertZoom(item) {
  const beforeCanvas = $('convert-zoom-before');
  const afterCanvas = $('convert-zoom-after');
  if (!item) {
    clearZoomCanvas(beforeCanvas);
    clearZoomCanvas(afterCanvas);
    if ($('convert-zoom-before-size')) $('convert-zoom-before-size').textContent = '—';
    if ($('convert-zoom-after-size')) $('convert-zoom-after-size').textContent = '—';
    return;
  }
  if ($('convert-zoom-before-size')) $('convert-zoom-before-size').textContent = formatBytes(item.file.size);
  if ($('convert-zoom-after-size')) {
    $('convert-zoom-after-size').textContent = item.result ? formatBytes(item.result.size) : '—';
  }
  await drawZoomCrop(beforeCanvas, item.file);
  await drawZoomCrop(afterCanvas, item.result);
}

function convertHasResult() {
  return state.convert.items.some((item) => item.result);
}

function syncConvertActions() {
  const hasResult = convertHasResult();
  const pick = document.querySelector('#convert-drop .file-btn');
  if (pick) pick.classList.toggle('btn-primary', !hasResult);
  const item = state.convert.items[state.convert.selected];
  const download = $('convert-download');
  if (download) {
    const ready = Boolean(item?.result);
    download.disabled = !ready;
    download.classList.toggle('btn-primary', ready);
  }
}

async function updateConvertReadout() {
  const item = state.convert.items[state.convert.selected];
  if (!item) {
    $('convert-before').textContent = '—';
    $('convert-after').textContent = '—';
    $('convert-savings').textContent = '—';
    $('convert-savings-card')?.classList.remove('is-ready');
    syncConvertActions();
    setPreview($('convert-before-preview'));
    setPreview($('convert-after-preview'));
    await updateConvertZoom(null);
    return;
  }
  $('convert-before').textContent = formatBytes(item.file.size);
  $('convert-after').textContent = item.result ? formatBytes(item.result.size) : '—';
  $('convert-savings').textContent = item.result ? formatSavings(item.file.size, item.result.size) : '—';
  $('convert-savings-card')?.classList.toggle('is-ready', Boolean(item.result));
  syncConvertActions();
  setPreview($('convert-before-preview'), item.file);
  setPreview($('convert-after-preview'), item.result);
  await updateConvertZoom(item);
}

async function addConvertFiles(files) {
  showError('convert-error', '');
  for (const file of files) {
    if (file.size > MAX_BYTES) {
      showError('convert-error', t('fileTooLarge'));
      continue;
    }
    state.convert.items.push({ file, result: null, outName: file.name, status: 'ready' });
  }
  state.convert.selected = Math.max(0, state.convert.items.length - 1);
  renderConvertList();
  await updateConvertReadout();
  if (state.convert.items.length) {
    await processConvertBatch();
    revealResult('#convert-result');
  }
}

async function processConvertBatch(announceDone = false) {
  showError('convert-error', '');
  const format = $('convert-format').value;
  const quality = Number($('convert-quality').value);
  for (const item of state.convert.items) {
    item.status = 'processing';
    renderConvertList();
    try {
      const image = await fileToImage(item.file);
      const encoded = await encodeImage(image, format, quality);
      item.result = encoded.blob;
      item.outName = replaceExt(item.file.name, format === 'jpeg' ? 'jpg' : format);
      item.status = 'done';
    } catch {
      item.status = 'failed';
      showError('convert-error', t('readError'));
    }
  }
  renderConvertList();
  await updateConvertReadout();
  updateResultCta();
  if (announceDone && state.convert.items.some((item) => item.result)) announce(t('done'));
}

async function downloadConvertZip() {
  const files = [];
  for (const item of state.convert.items) {
    if (!item.result) continue;
    files.push({ name: item.outName, bytes: await blobToBytes(item.result) });
  }
  if (!files.length) {
    showError('convert-error', t('needFile'));
    return;
  }
  downloadBlob(new Blob([buildZip(files)], { type: 'application/zip' }), 'imgclean-batch.zip');
}

async function loadResizeFile(file) {
  showError('resize-error', '');
  try {
    const image = await fileToImage(file);
    state.resize.file = file;
    state.resize.image = image;
    state.resize.srcW = image.naturalWidth;
    state.resize.srcH = image.naturalHeight;
    state.resize.blob = null;
    $('resize-source').textContent = `${file.name} · ${image.naturalWidth}×${image.naturalHeight} · ${formatBytes(file.size)}`;
    if ($('resize-lock').checked) {
      const next = resizeWithLock({
        srcW: image.naturalWidth,
        srcH: image.naturalHeight,
        width: Number($('resize-width').value),
        height: Number($('resize-height').value),
        lock: true,
        changed: 'width'
      });
      $('resize-width').value = String(next.width);
      $('resize-height').value = String(next.height);
    }
    setPreview($('resize-before-preview'), file);
    setPreview($('resize-after-preview'));
  } catch (error) {
    showError('resize-error', error.message || t('readError'));
  }
}

function syncResize(changed) {
  if (!state.resize.image || !$('resize-lock').checked) return;
  const next = resizeWithLock({
    srcW: state.resize.srcW,
    srcH: state.resize.srcH,
    width: Number($('resize-width').value),
    height: Number($('resize-height').value),
    lock: true,
    changed
  });
  $('resize-width').value = String(next.width);
  $('resize-height').value = String(next.height);
}

async function runResize() {
  showError('resize-error', '');
  if (!state.resize.image) {
    showError('resize-error', t('needFile'));
    return;
  }
  try {
    const width = clampDimension($('resize-width').value, state.resize.srcW);
    const height = clampDimension($('resize-height').value, state.resize.srcH);
    const encoded = await resizeImage(state.resize.image, width, height, 'png', 92);
    state.resize.blob = encoded.blob;
    setPreview($('resize-after-preview'), encoded.blob);
    updateResultCta();
    announce(t('done'));
  } catch {
    showError('resize-error', t('readError'));
  }
}

async function loadExifFile(file) {
  showError('exif-error', '');
  $('exif-status').classList.add('hidden');
  try {
    if (file.size > MAX_BYTES) throw new Error(t('fileTooLarge'));
    const bytes = new Uint8Array(await file.arrayBuffer());
    const image = await loadImageFromBlob(file);
    const info = inspectImageBytes(bytes, file.size);
    if (!info.width) info.width = image.naturalWidth;
    if (!info.height) info.height = image.naturalHeight;
    state.exif = { file, bytes, image, info };
    renderExifInfo();
    setPreview($('exif-preview'), file);
  } catch (error) {
    showError('exif-error', error.message || t('readError'));
  }
}

function renderExifInfo() {
  const info = state.exif.info;
  if (!info) {
    $('exif-dims').textContent = '—';
    $('exif-mime').textContent = '—';
    $('exif-size').textContent = '—';
    $('exif-flags').textContent = '—';
    return;
  }
  $('exif-dims').textContent = `${info.width}×${info.height}`;
  $('exif-mime').textContent = info.mime;
  $('exif-size').textContent = formatBytes(info.size);
  const exif = info.hasExif ? t('exifPresent') : t('exifAbsent');
  const gps = info.hasGps ? t('gpsPresent') : t('gpsAbsent');
  $('exif-flags').textContent = `${exif} · ${gps}`;
}

async function stripExifDownload() {
  showError('exif-error', '');
  if (!state.exif.image) {
    showError('exif-error', t('needFile'));
    return;
  }
  try {
    const encoded = await stripMetadata(state.exif.image, state.exif.info.mime, 92);
    const after = inspectImageBytes(await blobToBytes(encoded.blob), encoded.blob.size);
    const name = replaceExt(state.exif.file.name, encoded.mime === 'image/jpeg' ? 'jpg' : encoded.mime.split('/')[1]);
    downloadBlob(encoded.blob, name.replace('jpeg', 'jpg'));
    $('exif-status').textContent = `${t('done')} · ${after.hasExif ? t('exifPresent') : t('exifAbsent')} · ${formatBytes(encoded.blob.size)}`;
    $('exif-status').classList.remove('hidden');
    updateResultCta();
    announce($('exif-status').textContent);
  } catch {
    showError('exif-error', t('readError'));
  }
}

async function loadCropFile(file) {
  showError('crop-error', '');
  try {
    const image = await fileToImage(file);
    state.crop = { file, image, blob: null };
    setPreview($('crop-before-preview'), file);
    setPreview($('crop-after-preview'));
    $('crop-result-meta').textContent = `${image.naturalWidth}×${image.naturalHeight}`;
  } catch (error) {
    showError('crop-error', error.message || t('readError'));
  }
}

async function runCrop() {
  showError('crop-error', '');
  if (!state.crop.image) {
    showError('crop-error', t('needFile'));
    return;
  }
  try {
    const fill = document.querySelector('input[name="crop-fill"]:checked')?.value || 'dark';
    const encoded = await cropOrPad(
      state.crop.image,
      $('crop-ratio').value,
      $('crop-mode').value,
      fill,
      'png',
      92
    );
    state.crop.blob = encoded.blob;
    setPreview($('crop-after-preview'), encoded.blob);
    $('crop-result-meta').textContent = `${encoded.width}×${encoded.height} · ${formatBytes(encoded.blob.size)}`;
    updateResultCta();
    announce(t('done'));
  } catch {
    showError('crop-error', t('readError'));
  }
}

async function loadExportFile(file) {
  showError('export-error', '');
  try {
    const image = await fileToImage(file);
    state.export = { file, image, dataUri: '', css: '' };
    setPreview($('export-preview'), file);
    $('export-b64').value = '';
    $('export-css').value = '';
    $('export-warn').classList.add('hidden');
    $('favicon-preview').replaceChildren();
  } catch (error) {
    showError('export-error', error.message || t('readError'));
  }
}

async function generateBase64() {
  showError('export-error', '');
  if (!state.export.file) {
    showError('export-error', t('needFile'));
    return;
  }
  const bytes = new Uint8Array(await state.export.file.arrayBuffer());
  const base64 = bytesToBase64(bytes);
  const dataUri = toDataUri(state.export.file.type || 'application/octet-stream', base64);
  const css = toCssDataUri(dataUri);
  state.export.dataUri = dataUri;
  state.export.css = css;
  $('export-b64').value = dataUri;
  $('export-css').value = css;
  const size = dataUriByteSize(dataUri);
  const level = base64WarningLevel(size);
  const warn = $('export-warn');
  if (level === 'hard') {
    warn.textContent = `${t('sizeHardWarn')} · ${formatBytes(size)}`;
    warn.classList.remove('hidden');
  } else if (level === 'warn') {
    warn.textContent = `${t('sizeWarn')} · ${formatBytes(size)}`;
    warn.classList.remove('hidden');
  } else {
    warn.classList.add('hidden');
  }
  updateResultCta();
  announce(t('done'));
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    $('export-status').textContent = t('copied');
    $('export-status').classList.remove('hidden');
    announce(t('copied'));
  } catch {
    $('export-status').textContent = t('copyFailed');
    $('export-status').classList.remove('hidden');
    announce(t('copyFailed'), true);
  }
}

async function exportFaviconPack() {
  showError('export-error', '');
  if (!state.export.image) {
    showError('export-error', t('needFile'));
    return;
  }
  try {
    const files = [];
    const preview = $('favicon-preview');
    preview.replaceChildren();
    for (const size of FAVICON_SIZES) {
      const rendered = await renderFavicon(state.export.image, size);
      files.push({ name: faviconFileName(size), bytes: await blobToBytes(rendered.blob) });
      const img = document.createElement('img');
      img.src = URL.createObjectURL(rendered.blob);
      img.alt = `${size}×${size}`;
      img.width = Math.min(size, 64);
      img.height = Math.min(size, 64);
      preview.append(img);
    }
    downloadBlob(new Blob([buildZip(files)], { type: 'application/zip' }), 'imgclean-favicon-pack.zip');
    announce(t('done'));
  } catch {
    showError('export-error', t('readError'));
  }
}

function watermarkOptions() {
  return {
    text: $('watermark-text').value,
    opacity: Number($('watermark-opacity').value) / 100,
    fontSize: Number($('watermark-size').value),
    rotation: Number($('watermark-rotation').value),
    mode: $('watermark-mode').value,
    color: $('watermark-color').value
  };
}

function watermarkExt() {
  const format = $('watermark-format').value;
  return format === 'jpeg' ? 'jpg' : format;
}

function renderWatermarkList() {
  const list = $('watermark-list');
  if (!list) return;
  list.replaceChildren();
  state.watermark.items.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'file-row';
    const name = document.createElement('span');
    name.textContent = item.file.name;
    const size = document.createElement('span');
    size.textContent = item.result ? `${formatBytes(item.file.size)} → ${formatBytes(item.result.size)}` : formatBytes(item.file.size);
    const status = document.createElement('span');
    status.textContent = item.status === 'done' ? t('done') : item.status === 'failed' ? t('failed') : t('statusReady');
    const download = document.createElement('button');
    download.type = 'button';
    download.className = 'btn';
    download.textContent = t('downloadOne');
    download.disabled = !item.result;
    download.addEventListener('click', () => {
      if (item.result) downloadBlob(item.result, item.outName);
    });
    row.append(name, size, status, download);
    row.addEventListener('click', (event) => {
      if (event.target === download) return;
      state.watermark.selected = index;
      updateWatermarkPreview();
    });
    list.append(row);
  });
}

async function updateWatermarkPreview() {
  const item = state.watermark.items[state.watermark.selected];
  if (!item) {
    setPreview($('watermark-before-preview'));
    setPreview($('watermark-after-preview'));
    return;
  }
  setPreview($('watermark-before-preview'), item.file);
  try {
    if (!item.image) item.image = await fileToImage(item.file);
    const encoded = await renderWatermark(
      item.image,
      watermarkOptions(),
      $('watermark-format').value,
      Number($('watermark-quality').value)
    );
    item.result = encoded.blob;
    item.outName = replaceExt(item.file.name, watermarkExt());
    item.status = 'done';
    setPreview($('watermark-after-preview'), encoded.blob);
  } catch {
    item.status = 'failed';
    showError('watermark-error', t('readError'));
    setPreview($('watermark-after-preview'));
  }
  renderWatermarkList();
}

async function addWatermarkFiles(files) {
  showError('watermark-error', '');
  for (const file of files) {
    if (file.size > MAX_BYTES) {
      showError('watermark-error', t('fileTooLarge'));
      continue;
    }
    state.watermark.items.push({ file, image: null, result: null, outName: file.name, status: 'ready' });
  }
  state.watermark.selected = Math.max(0, state.watermark.items.length - 1);
  renderWatermarkList();
  if (state.watermark.items.length) await processWatermarkBatch();
}

async function processWatermarkBatch(announceDone = false) {
  showError('watermark-error', '');
  if (!state.watermark.items.length) {
    showError('watermark-error', t('needFile'));
    return;
  }
  const format = $('watermark-format').value;
  const quality = Number($('watermark-quality').value);
  const options = watermarkOptions();
  for (const item of state.watermark.items) {
    item.status = 'processing';
    renderWatermarkList();
    try {
      if (!item.image) item.image = await fileToImage(item.file);
      const encoded = await renderWatermark(item.image, options, format, quality);
      item.result = encoded.blob;
      item.outName = replaceExt(item.file.name, watermarkExt());
      item.status = 'done';
    } catch {
      item.status = 'failed';
      showError('watermark-error', t('readError'));
    }
  }
  renderWatermarkList();
  await updateWatermarkPreview();
  updateResultCta();
  if (announceDone && state.watermark.items.some((item) => item.result)) announce(t('done'));
}

async function downloadWatermarkZip() {
  const zip = new JSZip();
  let count = 0;
  for (const item of state.watermark.items) {
    if (!item.result) continue;
    zip.file(item.outName, await blobToBytes(item.result));
    count += 1;
  }
  if (!count) {
    showError('watermark-error', t('needFile'));
    return;
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  downloadBlob(blob, 'imgclean-watermark-batch.zip');
}

function renderPdfList() {
  const list = $('pdf-list');
  if (!list) return;
  list.replaceChildren();
  $('pdf-count').textContent = String(state.pdf.items.length);
  state.pdf.items.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'file-row reorder-row';
    row.draggable = true;
    row.dataset.index = String(index);
    const name = document.createElement('span');
    name.textContent = `${index + 1}. ${item.file.name}`;
    const size = document.createElement('span');
    size.textContent = formatBytes(item.file.size);
    const up = document.createElement('button');
    up.type = 'button';
    up.className = 'btn';
    up.textContent = t('moveUp');
    up.disabled = index === 0;
    up.addEventListener('click', (event) => {
      event.stopPropagation();
      state.pdf.items = moveItem(state.pdf.items, index, index - 1);
      state.pdf.selected = Math.max(0, index - 1);
      state.pdf.blob = null;
      renderPdfList();
      renderPdfPreview();
    });
    const down = document.createElement('button');
    down.type = 'button';
    down.className = 'btn';
    down.textContent = t('moveDown');
    down.disabled = index === state.pdf.items.length - 1;
    down.addEventListener('click', (event) => {
      event.stopPropagation();
      state.pdf.items = moveItem(state.pdf.items, index, index + 1);
      state.pdf.selected = Math.min(state.pdf.items.length - 1, index + 1);
      state.pdf.blob = null;
      renderPdfList();
      renderPdfPreview();
    });
    row.append(name, size, up, down);
    row.addEventListener('click', () => {
      state.pdf.selected = index;
      renderPdfPreview();
    });
    row.addEventListener('dragstart', (event) => {
      event.dataTransfer.setData('text/plain', String(index));
      event.dataTransfer.effectAllowed = 'move';
    });
    row.addEventListener('dragover', (event) => {
      event.preventDefault();
      row.classList.add('drag');
    });
    row.addEventListener('dragleave', () => row.classList.remove('drag'));
    row.addEventListener('drop', (event) => {
      event.preventDefault();
      row.classList.remove('drag');
      const from = Number(event.dataTransfer.getData('text/plain'));
      state.pdf.items = moveItem(state.pdf.items, from, index);
      state.pdf.selected = index;
      state.pdf.blob = null;
      renderPdfList();
      renderPdfPreview();
    });
    list.append(row);
  });
}

async function renderPdfPreview() {
  const item = state.pdf.items[state.pdf.selected] || state.pdf.items[0];
  const frame = $('pdf-preview');
  if (!item) {
    setPreview(frame);
    return;
  }
  try {
    if (!item.image) item.image = await fileToImage(item.file);
    const width = item.image.naturalWidth || item.image.width;
    const height = item.image.naturalHeight || item.image.height;
    const page = resolvePageSize($('pdf-page').value, width, height, Number($('pdf-margin').value));
    const box = fitImageOnPage(width, height, page.width, page.height, page.margin);
    const scale = Math.min(280 / page.height, 420 / page.width);
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(page.width * scale));
    canvas.height = Math.max(1, Math.round(page.height * scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(item.image, box.x * scale, canvas.height - (box.y + box.height) * scale, box.width * scale, box.height * scale);
    frame.replaceChildren(canvas);
  } catch {
    showError('pdf-error', t('readError'));
    setPreview(frame);
  }
}

async function addPdfFiles(files) {
  showError('pdf-error', '');
  $('pdf-status').classList.add('hidden');
  for (const file of files) {
    if (file.size > MAX_BYTES) {
      showError('pdf-error', t('fileTooLarge'));
      continue;
    }
    state.pdf.items.push({ file, image: null });
  }
  state.pdf.selected = Math.max(0, state.pdf.items.length - 1);
  state.pdf.blob = null;
  renderPdfList();
  await renderPdfPreview();
}

async function buildPdf() {
  showError('pdf-error', '');
  if (!state.pdf.items.length) {
    showError('pdf-error', t('needFile'));
    return;
  }
  try {
    const blob = await buildImagesPdf(
      state.pdf.items.map((item) => item.file),
      { pageKind: $('pdf-page').value, margin: Number($('pdf-margin').value) }
    );
    state.pdf.blob = blob;
    $('pdf-status').textContent = `${t('done')} · ${state.pdf.items.length} · ${formatBytes(blob.size)}`;
    $('pdf-status').classList.remove('hidden');
    updateResultCta();
    announce($('pdf-status').textContent);
  } catch {
    showError('pdf-error', t('readError'));
  }
}

function bindUi() {
  $('lang-toggle').addEventListener('click', () => {
    state.lang = state.lang === 'ko' ? 'en' : 'ko';
    localStorage.setItem('imgclean-lang', state.lang);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', state.lang);
    url.searchParams.set('tab', state.tab);
    history.replaceState({}, '', url);
    applyI18n();
    renderExifInfo();
    renderPdfPreview();
    updateWatermarkPreview();
  });

  for (const tab of TOOL_TABS) {
    $(`tab-${tab}`).addEventListener('click', () => setTab(tab));
  }
  document.querySelectorAll('[data-jump]').forEach((button) => {
    button.addEventListener('click', () => jumpToTool(button.getAttribute('data-jump')));
  });

  let liveTimer = 0;
  const liveConvert = () => {
    $('convert-quality-value').textContent = `${$('convert-quality').value}%`;
    if (!state.convert.items.length) return;
    clearTimeout(liveTimer);
    liveTimer = setTimeout(() => {
      processConvertBatch();
    }, 120);
  };
  $('convert-quality').addEventListener('input', liveConvert);
  $('convert-format').addEventListener('change', liveConvert);
  bindDropzone($('convert-drop'), $('convert-file'), addConvertFiles);
  $('convert-sample').addEventListener('click', async () => addConvertFiles([await sampleFile()]));
  $('convert-run').addEventListener('click', () => processConvertBatch(true));
  $('convert-download').addEventListener('click', () => {
    const item = state.convert.items[state.convert.selected];
    if (item?.result) downloadBlob(item.result, item.outName);
  });
  $('convert-zip').addEventListener('click', downloadConvertZip);
  $('convert-clear').addEventListener('click', () => {
    state.convert.items = [];
    state.convert.selected = 0;
    renderConvertList();
    updateConvertReadout();
    updateResultCta();
  });

  bindDropzone($('resize-drop'), $('resize-file'), (files) => loadResizeFile(files[0]));
  $('resize-sample').addEventListener('click', async () => {
    await loadResizeFile(await sampleFile());
    await runResize();
    revealResult('#resize-result');
  });
  $('resize-width').addEventListener('change', () => syncResize('width'));
  $('resize-height').addEventListener('change', () => syncResize('height'));
  $('resize-run').addEventListener('click', runResize);
  $('resize-download').addEventListener('click', () => {
    if (state.resize.blob) downloadBlob(state.resize.blob, replaceExt(state.resize.file?.name || 'resized.png', 'png'));
  });

  bindDropzone($('exif-drop'), $('exif-file'), (files) => loadExifFile(files[0]));
  $('exif-sample').addEventListener('click', async () => {
    await loadExifFile(await sampleExifFile());
    revealResult('#exif-result');
  });
  $('exif-inspect').addEventListener('click', () => {
    if (!state.exif.info) showError('exif-error', t('needFile'));
    else renderExifInfo();
  });
  $('exif-strip').addEventListener('click', stripExifDownload);

  bindDropzone($('crop-drop'), $('crop-file'), (files) => loadCropFile(files[0]));
  $('crop-sample').addEventListener('click', async () => {
    await loadCropFile(await sampleFile());
    await runCrop();
    revealResult('#crop-result');
  });
  $('crop-run').addEventListener('click', runCrop);
  $('crop-download').addEventListener('click', () => {
    if (state.crop.blob) downloadBlob(state.crop.blob, replaceExt(state.crop.file?.name || 'cropped.png', 'png'));
  });

  bindDropzone($('export-drop'), $('export-file'), (files) => loadExportFile(files[0]));
  $('export-sample').addEventListener('click', async () => {
    await loadExportFile(await sampleFile());
    await generateBase64();
    revealResult('#export-result');
  });
  $('export-base64').addEventListener('click', generateBase64);
  $('export-copy-b64').addEventListener('click', () => copyText($('export-b64').value));
  $('export-copy-css').addEventListener('click', () => copyText($('export-css').value));
  $('export-favicon').addEventListener('click', exportFaviconPack);

  let watermarkTimer = 0;
  const liveWatermark = () => {
    $('watermark-opacity-value').textContent = `${$('watermark-opacity').value}%`;
    $('watermark-size-value').textContent = $('watermark-size').value;
    $('watermark-rotation-value').textContent = `${$('watermark-rotation').value}°`;
    $('watermark-quality-value').textContent = `${$('watermark-quality').value}%`;
    if (!state.watermark.items.length) return;
    clearTimeout(watermarkTimer);
    watermarkTimer = setTimeout(() => {
      processWatermarkBatch();
    }, 120);
  };
  for (const id of ['watermark-text', 'watermark-opacity', 'watermark-size', 'watermark-rotation', 'watermark-color', 'watermark-mode', 'watermark-format', 'watermark-quality']) {
    $(id).addEventListener('input', liveWatermark);
    $(id).addEventListener('change', liveWatermark);
  }
  bindDropzone($('watermark-drop'), $('watermark-file'), addWatermarkFiles);
  $('watermark-sample').addEventListener('click', async () => {
    await addWatermarkFiles([await sampleFile()]);
    revealResult('#watermark-result');
  });
  $('watermark-run').addEventListener('click', () => processWatermarkBatch(true));
  $('watermark-download').addEventListener('click', () => {
    const item = state.watermark.items[state.watermark.selected];
    if (item?.result) downloadBlob(item.result, item.outName);
  });
  $('watermark-zip').addEventListener('click', downloadWatermarkZip);
  $('watermark-clear').addEventListener('click', () => {
    state.watermark.items = [];
    state.watermark.selected = 0;
    renderWatermarkList();
    updateWatermarkPreview();
    updateResultCta();
  });

  bindDropzone($('pdf-drop'), $('pdf-file'), addPdfFiles);
  $('pdf-sample').addEventListener('click', async () => {
    await addPdfFiles([await sampleFile()]);
    await buildPdf();
    revealResult('#pdf-result');
  });
  $('pdf-page').addEventListener('change', () => {
    state.pdf.blob = null;
    renderPdfPreview();
  });
  $('pdf-margin').addEventListener('input', () => {
    state.pdf.blob = null;
    renderPdfPreview();
  });
  $('pdf-run').addEventListener('click', buildPdf);
  $('pdf-download').addEventListener('click', async () => {
    if (!state.pdf.blob) await buildPdf();
    if (state.pdf.blob) downloadBlob(state.pdf.blob, 'imgclean-images.pdf');
  });
  document.addEventListener('paste', async (event) => {
    const files = await filesFromClipboard(event.clipboardData);
    if (!files.length) return;
    event.preventDefault();
    await routeFilesToActiveTab(files);
  });

  $('pdf-clear').addEventListener('click', () => {
    state.pdf.items = [];
    state.pdf.selected = 0;
    state.pdf.blob = null;
    $('pdf-status').classList.add('hidden');
    renderPdfList();
    renderPdfPreview();
    updateResultCta();
  });
}

function init() {
  state.lang = detectInitialLang();
  state.tab = detectInitialTab();
  applyI18n();
  setTab(state.tab);
  bindUi();
  syncHeaderOffset();
  window.addEventListener('resize', syncHeaderOffset);
}

init();
