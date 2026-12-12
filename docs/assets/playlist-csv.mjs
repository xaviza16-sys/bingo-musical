import { maxSongs, normalizeSong } from './imported-round.mjs';
import { cardSize } from './round.mjs';

const titleHeaders = new Set(['title', 'track', 'track name', 'track title', 'song', 'song name', 'song title', 'titulo', 'cancion', 'nombre de la cancion']);
const artistHeaders = new Set(['artist', 'artists', 'artist s', 'artist name', 'artist names', 'artist name s', 'artista', 'artistas', 'nombre del artista']);

function headerName(value) {
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z]+/g, ' ').trim();
}

function* csvRows(text, separator) {
  const source = text + '\n';
  const cell = new RegExp('(?:"((?:[^"]|"")*)"|([^"\\r\\n' + separator + ']*))(' + separator + '|\\r\\n|\\r|\\n)', 'y');
  let row = [];
  while (cell.lastIndex < source.length) {
    const match = cell.exec(source);
    if (!match) throw new Error('El CSV tiene una fila mal formada.');
    row.push(match[1]?.replaceAll('""', '"') ?? match[2]);
    if (match[3] !== separator) {
      yield row;
      row = [];
    }
  }
}

export function readPlaylistCsv(text) {
  const source = text.replace(/^\uFEFF/, '').replace(/^(?:[ \t]*(?:\r\n|\n|\r))+/, '');
  const header = source.split(/\r\n|\n|\r/, 1)[0];
  for (const separator of [',', ';', '\t']) {
    const fields = header.split(separator).map(headerName);
    const titleIndex = fields.findIndex((value) => titleHeaders.has(value));
    const artistIndex = fields.findIndex((value) => artistHeaders.has(value));
    if (titleIndex < 0 || artistIndex < 0) continue;

    const rows = csvRows(source, separator);
    rows.next();
    const entries = [];
    const seen = new Set();
    let ignored = 0;
    for (const row of rows) {
      if (row.every((value) => !value.trim())) continue;
      const song = normalizeSong(row[titleIndex], row[artistIndex]);
      const key = song && JSON.stringify(song.map((value) => value.toLowerCase()));
      if (!song || seen.has(key)) {
        ignored++;
        continue;
      }
      seen.add(key);
      entries.push(song);
      if (entries.length > maxSongs) throw new Error('El CSV supera las ' + maxSongs + ' canciones.');
    }
    if (entries.length < cardSize) throw new Error('El CSV debe tener al menos ' + cardSize + ' canciones distintas con título y artista.');
    return { entries, ignored };
  }
  throw new Error('El CSV debe incluir columnas de título y artista.');
}
