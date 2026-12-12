import {
  cardSize, codeFromLocation, demoCode, getCard, getRound, randomHex, readStorage, writeStorage,
} from './round.mjs';
import { readImportedRound } from './imported-round.mjs';

const board = document.querySelector('#board');
const section = document.querySelector('#card-section');
const error = document.querySelector('#link-error');
const roundLabel = document.querySelector('#round-label');
const count = document.querySelector('#count');
const progress = document.querySelector('#progress');
const bingoMessage = document.querySelector('#bingo-message');

const playerKey = 'bingo-musical:player';
const player = readStorage(playerKey) || randomHex(16);
writeStorage(playerKey, player);

function getSavedMarks(key, card) {
  try {
    const saved = JSON.parse(readStorage(key));
    return new Set(card.filter((song) => Array.isArray(saved) && saved.includes(song.id)).map((song) => song.id));
  } catch {
    return new Set();
  }
}

async function render() {
  const code = codeFromLocation();
  const round = code?.startsWith('2.') ? await readImportedRound(code) : getRound(code ?? demoCode);
  if (code !== codeFromLocation()) return;
  error.hidden = Boolean(round);
  section.hidden = !round;
  roundLabel.hidden = !round;
  if (!round) return;

  roundLabel.textContent = code ? 'Partida ' + round.seed.slice(-6).toUpperCase() : 'Cartón de prueba';
  const card = getCard(round, player);
  const marksKey = 'bingo-musical:marks:' + round.code;
  const marked = getSavedMarks(marksKey, card);

  function showProgress() {
    count.textContent = marked.size + ' de ' + cardSize + ' marcadas';
    progress.value = marked.size;
    bingoMessage.hidden = marked.size !== cardSize;
  }

  const tiles = card.map((song) => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'song-tile';
    tile.setAttribute('aria-pressed', String(marked.has(song.id)));

    const indicator = document.createElement('span');
    indicator.className = 'tile-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    const title = document.createElement('strong');
    title.className = 'song-title';
    title.textContent = song.title;
    const artist = document.createElement('span');
    artist.className = 'song-artist';
    artist.textContent = song.artist;
    tile.append(indicator, title, artist);

    tile.addEventListener('click', () => {
      if (marked.has(song.id)) marked.delete(song.id);
      else marked.add(song.id);
      tile.setAttribute('aria-pressed', String(marked.has(song.id)));
      writeStorage(marksKey, JSON.stringify([...marked]));
      showProgress();
    });
    return tile;
  });

  board.replaceChildren(...tiles);
  showProgress();
}

window.addEventListener('hashchange', render);
render();
