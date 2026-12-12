import { codeFromLocation, getRound, randomHex, readStorage, roundCode, writeStorage } from '/assets/round.mjs';

const publicCard = 'https://xaviza16-sys.github.io/bingo-musical/';
const spotifyHome = 'https://open.spotify.com/';
const summary = document.querySelector('#round-summary');
const shareUrl = document.querySelector('#share-url');
const shareStatus = document.querySelector('#share-status');
const preview = document.querySelector('#preview');
const tracks = document.querySelector('#tracks');
const tracksStatus = document.querySelector('#tracks-status');
const spotifyUrl = document.querySelector('#spotify-url');
const spotifyStatus = document.querySelector('#spotify-status');
const openSpotify = document.querySelector('#open-spotify');
const lastRoundKey = 'bingo-musical:host:last';
let round;

function showStatus(element, message) {
  element.textContent = message;
  element.hidden = !message;
}

function showLinks() {
  const hash = '#r=' + round.code;
  summary.textContent = round.songs.length + ' canciones · Partida ' + round.seed.slice(-6).toUpperCase();
  shareUrl.value = publicCard + hash;
  preview.href = '/' + hash;
  showStatus(shareStatus, '');
  history.replaceState(null, '', hash);
  writeStorage(lastRoundKey, round.code);
}

function updateSpotify() {
  const value = spotifyUrl.value.trim();
  const valid = /^https:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?playlist\/[A-Za-z0-9]{22}\/?(?:\?[^#]*)?(?:#.*)?$/i.test(value);
  openSpotify.href = valid ? value : spotifyHome;
  openSpotify.textContent = valid ? 'Abrir playlist en Spotify ↗' : 'Abrir Spotify ↗';
  writeStorage('bingo-musical:host:playlist:' + round.seed, valid ? value : '');
  showStatus(spotifyStatus, value && !valid ? 'Pega el enlace de una playlist de open.spotify.com.' : '');
}

function renderRound(code) {
  round = getRound(code) ?? getRound(roundCode(randomHex(4)));
  showLinks();
  showStatus(tracksStatus, '');
  spotifyUrl.value = readStorage('bingo-musical:host:playlist:' + round.seed) || '';
  updateSpotify();

  const entries = round.ordered.map((song, index) => {
    const row = document.createElement('li');
    row.className = 'track-row';

    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !round.excluded.has(index);
    checkbox.addEventListener('change', () => {
      const excluded = new Set(round.excluded);
      if (checkbox.checked) excluded.delete(index);
      else excluded.add(index);
      const updated = getRound(roundCode(round.seed, excluded));
      if (!updated) {
        checkbox.checked = true;
        showStatus(tracksStatus, 'Deben quedar al menos dos canciones de ' + song.scene.toLowerCase() + ' de los ' + song.decade + '.');
        return;
      }
      round = updated;
      showStatus(tracksStatus, '');
      showLinks();
    });

    const text = document.createElement('span');
    const artist = document.createElement('small');
    artist.textContent = song.artist;
    text.append(song.title, artist);
    label.append(checkbox, text);

    const search = document.createElement('a');
    search.textContent = 'Buscar ↗';
    search.setAttribute('aria-label', 'Buscar ' + song.title + ' de ' + song.artist + ' en Spotify');
    search.href = spotifyHome + 'search/' + encodeURIComponent(song.title + ' ' + song.artist);
    search.target = '_blank';
    search.rel = 'noopener';
    row.append(label, search);
    return row;
  });
  tracks.replaceChildren(...entries);
}

function downloadPlaylist() {
  const quote = (value) => '"' + value.replaceAll('"', '""') + '"';
  const rows = round.songs.map((song) => [quote(song.title), quote(song.artist)].join(','));
  const csv = ['title,artist', ...rows].join('\r\n') + '\r\n';
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'bingo-musical-' + round.seed + '.csv';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.querySelector('#new-round').addEventListener('click', () => renderRound(null));
document.querySelector('#download').addEventListener('click', downloadPlaylist);
spotifyUrl.addEventListener('input', updateSpotify);
document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(shareUrl.value);
    showStatus(shareStatus, 'Enlace copiado.');
  } catch {
    shareUrl.select();
    showStatus(shareStatus, 'Copia el enlace seleccionado.');
  }
});
window.addEventListener('hashchange', () => renderRound(codeFromLocation()));
renderRound(codeFromLocation() ?? readStorage(lastRoundKey));
