import { detectMime } from './mime.js';

const JPEG_STANDALONE = new Set([0x01, 0xd0, 0xd1, 0xd2, 0xd3, 0xd4, 0xd5, 0xd6, 0xd7, 0xd8, 0xd9]);

function readU16(bytes, offset, little) {
  if (offset + 1 >= bytes.length) return 0;
  return little ? bytes[offset] | (bytes[offset + 1] << 8) : (bytes[offset] << 8) | bytes[offset + 1];
}

function readU32(bytes, offset, little) {
  if (offset + 3 >= bytes.length) return 0;
  if (little) {
    return (
      (bytes[offset] | (bytes[offset + 1] << 8) | (bytes[offset + 2] << 16) | (bytes[offset + 3] << 24)) >>> 0
    );
  }
  return (
    ((bytes[offset] << 24) | (bytes[offset + 1] << 16) | (bytes[offset + 2] << 8) | bytes[offset + 3]) >>> 0
  );
}

function asciiAt(bytes, offset, length) {
  let text = '';
  for (let i = 0; i < length && offset + i < bytes.length; i += 1) {
    const code = bytes[offset + i];
    if (code === 0) break;
    text += String.fromCharCode(code);
  }
  return text;
}

export function parseJpegMarkers(bytes) {
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
  const markers = [];
  if (data.length < 2 || data[0] !== 0xff || data[1] !== 0xd8) {
    return { ok: false, markers, width: 0, height: 0, hasExif: false, hasGps: false };
  }
  markers.push({ marker: 0xd8, name: 'SOI', offset: 0, length: 0 });
  let offset = 2;
  let width = 0;
  let height = 0;
  let hasExif = false;
  let hasGps = false;
  let hasXmp = false;

  while (offset < data.length) {
    if (data[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    while (offset < data.length && data[offset] === 0xff) offset += 1;
    if (offset >= data.length) break;
    const marker = data[offset];
    offset += 1;
    if (JPEG_STANDALONE.has(marker)) {
      markers.push({ marker, name: markerName(marker), offset: offset - 2, length: 0 });
      if (marker === 0xd9) break;
      continue;
    }
    if (offset + 1 >= data.length) break;
    const length = (data[offset] << 8) | data[offset + 1];
    const payloadStart = offset + 2;
    const payloadEnd = offset + length;
    const payload = data.subarray(payloadStart, Math.min(payloadEnd, data.length));
    const entry = {
      marker,
      name: markerName(marker),
      offset: offset - 2,
      length,
      payload
    };
    markers.push(entry);

    if (marker >= 0xc0 && marker <= 0xc3 && payload.length >= 5) {
      height = (payload[1] << 8) | payload[2];
      width = (payload[3] << 8) | payload[4];
    }

    if (marker === 0xe1 && payload.length >= 6 && asciiAt(payload, 0, 4) === 'Exif') {
      hasExif = true;
      const tiff = payload.subarray(6);
      const parsed = parseTiff(tiff);
      if (parsed.hasGps) hasGps = true;
    }
    if (marker === 0xe1 && payload.length >= 29 && asciiAt(payload, 0, 28) === 'http://ns.adobe.com/xap/1.0/') {
      hasXmp = true;
    }

    if (marker === 0xda) break;
    offset = payloadEnd;
  }

  return { ok: true, markers, width, height, hasExif, hasGps, hasXmp };
}

function markerName(marker) {
  if (marker === 0xd8) return 'SOI';
  if (marker === 0xd9) return 'EOI';
  if (marker === 0xda) return 'SOS';
  if (marker === 0xdb) return 'DQT';
  if (marker === 0xc4) return 'DHT';
  if (marker === 0xc0) return 'SOF0';
  if (marker === 0xc2) return 'SOF2';
  if (marker === 0xe0) return 'APP0';
  if (marker === 0xe1) return 'APP1';
  if (marker === 0xed) return 'APP13';
  if (marker >= 0xe0 && marker <= 0xef) return `APP${marker - 0xe0}`;
  return `0x${marker.toString(16)}`;
}

export function parseTiff(bytes) {
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
  const result = { ok: false, little: true, hasGps: false, tags: [] };
  if (data.length < 8) return result;
  const bom = asciiAt(data, 0, 2);
  const little = bom === 'II';
  if (bom !== 'II' && bom !== 'MM') return result;
  const magic = readU16(data, 2, little);
  if (magic !== 42) return result;
  result.ok = true;
  result.little = little;
  const ifdOffset = readU32(data, 4, little);
  walkIfd(data, ifdOffset, little, result, 0);
  return result;
}

function walkIfd(data, offset, little, result, depth) {
  if (depth > 4 || offset <= 0 || offset + 2 > data.length) return;
  const count = readU16(data, offset, little);
  let cursor = offset + 2;
  for (let i = 0; i < count; i += 1) {
    if (cursor + 12 > data.length) break;
    const tag = readU16(data, cursor, little);
    const type = readU16(data, cursor + 2, little);
    const valueCount = readU32(data, cursor + 4, little);
    const valueOffset = readU32(data, cursor + 8, little);
    result.tags.push({ tag, type, count: valueCount, valueOffset });
    if (tag === 0x8825) {
      result.hasGps = true;
      walkIfd(data, valueOffset, little, result, depth + 1);
    }
    if (tag === 0x8769) {
      walkIfd(data, valueOffset, little, result, depth + 1);
    }
    cursor += 12;
  }
}

export function parsePngChunks(bytes) {
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
  const chunks = [];
  let width = 0;
  let height = 0;
  let hasExif = false;
  if (detectMime(data) !== 'image/png' || data.length < 8) {
    return { ok: false, chunks, width, height, hasExif, hasGps: false };
  }
  let offset = 8;
  while (offset + 12 <= data.length) {
    const length = readU32(data, offset, false);
    const type = asciiAt(data, offset + 4, 4);
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    if (dataEnd + 4 > data.length) break;
    chunks.push({ type, length, offset });
    if (type === 'IHDR' && length >= 8) {
      width = readU32(data, dataStart, false);
      height = readU32(data, dataStart + 4, false);
    }
    if (type === 'eXIf' || type === 'tEXt' || type === 'iTXt' || type === 'zTXt' || type === 'tIME') {
      hasExif = true;
    }
    offset = dataEnd + 4;
    if (type === 'IEND') break;
  }
  return { ok: true, chunks, width, height, hasExif, hasGps: false };
}

export function parseWebpChunks(bytes) {
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
  const chunks = [];
  let width = 0;
  let height = 0;
  let hasExif = false;
  let hasGps = false;
  if (detectMime(data) !== 'image/webp' || data.length < 12) {
    return { ok: false, chunks, width, height, hasExif, hasGps };
  }
  let offset = 12;
  while (offset + 8 <= data.length) {
    const type = asciiAt(data, offset, 4);
    const length = readU32(data, offset + 4, true);
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    if (dataEnd > data.length) break;
    chunks.push({ type, length, offset });
    const payload = data.subarray(dataStart, dataEnd);
    if (type === 'VP8X' && payload.length >= 10) {
      width = 1 + (payload[4] | (payload[5] << 8) | (payload[6] << 16));
      height = 1 + (payload[7] | (payload[8] << 8) | (payload[9] << 16));
    }
    if (type === 'VP8 ' && payload.length >= 10) {
      width = payload[6] | ((payload[7] & 0x3f) << 8);
      height = payload[8] | ((payload[9] & 0x3f) << 8);
    }
    if (type === 'VP8L' && payload.length >= 5) {
      const bits = payload[1] | (payload[2] << 8) | (payload[3] << 16) | (payload[4] << 24);
      width = (bits & 0x3fff) + 1;
      height = ((bits >> 14) & 0x3fff) + 1;
    }
    if (type === 'EXIF') {
      hasExif = true;
      const tiff = payload.length >= 6 && asciiAt(payload, 0, 4) === 'Exif' ? payload.subarray(6) : payload;
      if (parseTiff(tiff).hasGps) hasGps = true;
    }
    if (type === 'XMP ') hasExif = true;
    offset = dataEnd + (length % 2);
  }
  return { ok: true, chunks, width, height, hasExif, hasGps };
}

export function inspectImageBytes(bytes, fileSize) {
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
  const mime = detectMime(data);
  const size = Number.isFinite(fileSize) ? fileSize : data.length;
  if (mime === 'image/jpeg') {
    const parsed = parseJpegMarkers(data);
    return {
      mime,
      width: parsed.width,
      height: parsed.height,
      size,
      hasExif: parsed.hasExif || parsed.hasXmp,
      hasGps: parsed.hasGps,
      markers: parsed.markers.map((item) => item.name)
    };
  }
  if (mime === 'image/png') {
    const parsed = parsePngChunks(data);
    return {
      mime,
      width: parsed.width,
      height: parsed.height,
      size,
      hasExif: parsed.hasExif,
      hasGps: parsed.hasGps,
      markers: parsed.chunks.map((item) => item.type)
    };
  }
  if (mime === 'image/webp') {
    const parsed = parseWebpChunks(data);
    return {
      mime,
      width: parsed.width,
      height: parsed.height,
      size,
      hasExif: parsed.hasExif,
      hasGps: parsed.hasGps,
      markers: parsed.chunks.map((item) => item.type)
    };
  }
  return {
    mime,
    width: 0,
    height: 0,
    size,
    hasExif: false,
    hasGps: false,
    markers: []
  };
}
