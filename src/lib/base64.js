import { base64DecodedBytes } from './format.js';

export const BASE64_WARN_BYTES = 32 * 1024;
export const BASE64_HARD_WARN_BYTES = 100 * 1024;

const TABLE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

export function bytesToBase64(bytes) {
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(data).toString('base64');
  }
  let output = '';
  for (let i = 0; i < data.length; i += 3) {
    const a = data[i];
    const b = i + 1 < data.length ? data[i + 1] : 0;
    const c = i + 2 < data.length ? data[i + 2] : 0;
    const triple = (a << 16) | (b << 8) | c;
    output += TABLE[(triple >> 18) & 63];
    output += TABLE[(triple >> 12) & 63];
    output += i + 1 < data.length ? TABLE[(triple >> 6) & 63] : '=';
    output += i + 2 < data.length ? TABLE[triple & 63] : '=';
  }
  return output;
}

export function toDataUri(mime, base64) {
  return `data:${mime || 'application/octet-stream'};base64,${base64 || ''}`;
}

export function toCssDataUri(dataUri) {
  return `url("${String(dataUri || '').replaceAll('"', '\\"')}")`;
}

export function base64WarningLevel(byteLength) {
  const size = Number(byteLength) || 0;
  if (size >= BASE64_HARD_WARN_BYTES) return 'hard';
  if (size >= BASE64_WARN_BYTES) return 'warn';
  return 'ok';
}

export function encodedPayloadSize(base64) {
  return base64DecodedBytes(base64);
}
