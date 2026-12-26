function u16be(n) {
  return [(n >> 8) & 255, n & 255];
}

function u16le(n) {
  return [n & 255, (n >> 8) & 255];
}

function u32le(n) {
  return [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >> 24) & 255];
}

function u32be(n) {
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
}

export function buildTiff({ gps = false } = {}) {
  const entries = [];
  // IFD0 at offset 8, 1 or 2 entries
  const count = gps ? 2 : 1;
  const ifdSize = 2 + count * 12 + 4;
  const makeOffset = 8 + ifdSize;
  const make = [0x49, 0x6d, 0x67, 0x00]; // "Img\0"
  const gpsIfdOffset = makeOffset + make.length;

  const bytes = [
    0x49,
    0x49, // II
    42,
    0,
    ...u32le(8),
    ...u16le(count)
  ];

  // Make tag 0x010f, ASCII, count 4, offset
  bytes.push(...u16le(0x010f), ...u16le(2), ...u32le(4), ...u32le(makeOffset));
  if (gps) {
    bytes.push(...u16le(0x8825), ...u16le(4), ...u32le(1), ...u32le(gpsIfdOffset));
  }
  bytes.push(...u32le(0));
  bytes.push(...make);

  if (gps) {
    // GPS IFD with one dummy tag GPSLatitudeRef 0x0001
    bytes.push(...u16le(1));
    bytes.push(...u16le(0x0001), ...u16le(2), ...u32le(2), 0x4e, 0x00, 0x00, 0x00);
    bytes.push(...u32le(0));
  }
  return Uint8Array.from(bytes);
}

export function buildJpeg({ exif = false, gps = false, width = 32, height = 16 } = {}) {
  const parts = [0xff, 0xd8];
  if (exif || gps) {
    const tiff = buildTiff({ gps });
    const payload = [0x45, 0x78, 0x69, 0x66, 0x00, 0x00, ...tiff];
    const length = payload.length + 2;
    parts.push(0xff, 0xe1, ...u16be(length), ...payload);
  }
  // SOF0
  const sof = [8, ...u16be(height), ...u16be(width), 1, 1, 0x11, 0];
  parts.push(0xff, 0xc0, ...u16be(sof.length + 2), ...sof);
  parts.push(0xff, 0xd9);
  return Uint8Array.from(parts);
}

export function buildPng({ width = 8, height = 4, text = false } = {}) {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  const ihdrData = [...u32be(width), ...u32be(height), 8, 2, 0, 0, 0];
  const chunks = [...signature, ...pngChunk('IHDR', ihdrData)];
  if (text) chunks.push(...pngChunk('tEXt', [0x43, 0x6f, 0x00, 0x58]));
  chunks.push(...pngChunk('IEND', []));
  return Uint8Array.from(chunks);
}

function pngChunk(type, data) {
  const typeBytes = [...type].map((ch) => ch.charCodeAt(0));
  return [...u32be(data.length), ...typeBytes, ...data, 0, 0, 0, 0];
}

export function buildWebp({ exif = false, gps = false, width = 20, height = 10 } = {}) {
  const vp8x = new Uint8Array(10);
  vp8x[4] = (width - 1) & 255;
  vp8x[5] = ((width - 1) >> 8) & 255;
  vp8x[6] = ((width - 1) >> 16) & 255;
  vp8x[7] = (height - 1) & 255;
  vp8x[8] = ((height - 1) >> 8) & 255;
  vp8x[9] = ((height - 1) >> 16) & 255;
  const chunks = [riffChunk('VP8X', vp8x)];
  if (exif || gps) {
    const tiff = buildTiff({ gps });
    chunks.push(riffChunk('EXIF', tiff));
  }
  const payloadSize = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const fileSize = 4 + payloadSize;
  return Uint8Array.from([
    0x52, 0x49, 0x46, 0x46,
    ...u32le(fileSize),
    0x57, 0x45, 0x42, 0x50,
    ...chunks.flatMap((chunk) => [...chunk])
  ]);
}

function riffChunk(type, data) {
  const bytes = [...type].map((ch) => ch.charCodeAt(0));
  const payload = data instanceof Uint8Array ? [...data] : data;
  const out = [...bytes, ...u32le(payload.length), ...payload];
  if (payload.length % 2) out.push(0);
  return Uint8Array.from(out);
}
