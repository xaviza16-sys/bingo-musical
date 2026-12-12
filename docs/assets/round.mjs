import { catalog } from './catalog.mjs';

const poolPerGroup = 6;
const cardPerGroup = 2;
const groupCount = 8;
export const cardSize = groupCount * cardPerGroup;
export const demoCode = '1.47cebd32';

function randomSource(seed) {
  let state = 2166136261;
  for (const char of seed) {
    state = Math.imul(state ^ char.charCodeAt(0), 16777619);
  }
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), state | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(items, random) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swap = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
  }
  return shuffled;
}

export function randomHex(bytes) {
  const values = crypto.getRandomValues(new Uint8Array(bytes));
  return Array.from(values, (value) => value.toString(16).padStart(2, '0')).join('');
}

export function roundCode(seed, excluded = []) {
  const suffix = [...excluded].sort((a, b) => a - b).map((id) => id.toString(36)).join('-');
  return '1.' + seed + (suffix ? '.' + suffix : '');
}

export function getRound(code) {
  if (!/^1\.[0-9a-f]{8}(?:\.[0-9a-z]{1,2}(?:-[0-9a-z]{1,2}){0,31})?$/.test(code)) {
    return null;
  }
  const [, seed, exclusions] = code.split('.');
  const excluded = new Set(exclusions?.split('-').map((index) => parseInt(index, 36)));
  if (roundCode(seed, excluded) !== code) return null;

  const random = randomSource(seed);
  const groups = Array.from({ length: groupCount }, (_, group) =>
    shuffle(catalog.filter((song) => song.group === group), random).slice(0, poolPerGroup),
  );
  const ordered = shuffle(groups.flat(), random);
  if ([...excluded].some((index) => index >= ordered.length)) return null;

  const songs = ordered.filter((_, index) => !excluded.has(index));
  const enoughSongs = groups.every((group) => group.filter((song) => songs.includes(song)).length >= cardPerGroup);
  if (!enoughSongs) return null;
  return { code, seed, ordered, excluded, songs };
}

export function getCard(round, player) {
  const random = randomSource(round.seed + '/' + player);
  if (round.imported) return shuffle(round.songs, random).slice(0, cardSize);
  const groups = Array.from({ length: groupCount }, (_, group) =>
    shuffle(round.songs.filter((song) => song.group === group), random).slice(0, cardPerGroup),
  );
  return shuffle(groups.flat(), random);
}

export function codeFromLocation() {
  return new URLSearchParams(location.hash.slice(1)).get('r');
}

export function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The current page remains playable with storage disabled.
  }
}
