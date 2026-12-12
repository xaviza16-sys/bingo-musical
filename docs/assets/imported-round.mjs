import { cardSize, randomHex } from './round.mjs';

export const maxSongs = 500;
const maxCodeLength = 180000;
const maxFieldLength = 256;
const maxDecodedSize = 1200000;

export function normalizeSong(title, artist) {
  const clean = (value) => typeof value === 'string' ? value.normalize().trim().replace(/\s+/g, ' ') : '';
  const song = [clean(title), clean(artist)];
  return song.every((value) => value.length && value.length <= maxFieldLength) ? song : null;
}

function importedRound(code, seed, entries) {
  const songs = entries.map(([title, artist], index) => ({ id: 'song-' + index, title, artist }));
  return { code, seed, ordered: songs, songs, imported: true };
}

export async function makeImportedRound(entries) {
  const seed = randomHex(4);
  const stream = new Blob([JSON.stringify(entries)]).stream().pipeThrough(new CompressionStream('deflate'));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join('');
  const encoded = btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
  const code = '2.' + seed + '.' + encoded;
  if (code.length > maxCodeLength) throw new Error('El enlace sería demasiado largo. Usa un CSV con menos canciones.');
  return importedRound(code, seed, entries);
}

export async function readImportedRound(code) {
  if (code.length > maxCodeLength || !/^2\.[a-f0-9]{8}\.[A-Za-z0-9_-]+$/.test(code)) return null;
  const [, seed, encoded] = code.split('.');
  try {
    const binary = atob(encoded.replaceAll('-', '+').replaceAll('_', '/'));
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    let size = 0;
    const limitSize = new TransformStream({
      transform(chunk, controller) {
        size += chunk.length;
        if (size > maxDecodedSize) throw new Error('El enlace es demasiado largo.');
        controller.enqueue(chunk);
      },
    });
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate')).pipeThrough(limitSize);
    const rows = JSON.parse(await new Response(stream).text());
    if (!Array.isArray(rows) || rows.length < cardSize || rows.length > maxSongs) return null;
    const entries = rows.map((row) => Array.isArray(row) && row.length === 2 ? normalizeSong(...row) : null);
    if (entries.some((song) => !song)) return null;
    return importedRound(code, seed, entries);
  } catch {
    return null;
  }
}
