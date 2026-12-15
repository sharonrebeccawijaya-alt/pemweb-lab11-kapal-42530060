// 1. Seleksi simpul DOM utama
const GRID_SIZE = 8;
const boardPlayerEl = document.querySelector('#board-player');
const boardBotEl    = document.querySelector('#board-bot');
const playerHpEl    = document.querySelector('#player-hp');
const botHpEl       = document.querySelector('#bot-hp');
const turnStatusEl  = document.querySelector('#turn-indicator');
const battleLogEl   = document.querySelector('#battle-log');
const resultModalEl = document.querySelector('#result-modal');

// Konfigurasi armada kapal
const FLEET_CONFIG = [
  { name: 'Kapal Induk', size: 4 },
  { name: 'Kapal Penjelajah', size: 3 },
  { name: 'Kapal Perusak', size: 2 },
  { name: 'Kapal Selam', size: 2 }
];

// Pembangkit grid dinamis
const renderOceanGrid = (containerEl, owner) => {
  // DocumentFragment agar reflow hanya sekali
  const fragment = document.createDocumentFragment();

  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.dataset.row = row;
      cell.dataset.col = col;
      cell.dataset.owner = owner;
      fragment.appendChild(cell);
    }
  }

  containerEl.replaceChildren(fragment);
};
let state = {};

const createEmptyMatrix = () =>
  Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(null));

const placeShipsRandomly = (matrix, boardEl, revealShips) => {
  FLEET_CONFIG.forEach(({ name, size }) => {
    let placed = false;

    while (!placed) {
      const isHorizontal = Math.random() < 0.5;
      const startRow = Math.floor(Math.random() * GRID_SIZE);
      const startCol = Math.floor(Math.random() * GRID_SIZE);
      const coords = [];

      for (let i = 0; i < size; i++) {
        const r = isHorizontal ? startRow : startRow + i;
        const c = isHorizontal ? startCol + i : startCol;
        if (r < GRID_SIZE && c < GRID_SIZE && matrix[r][c] === null) {
          coords.push({ r, c });
        }
      }

      if (coords.length === size) {
        coords.forEach(({ r, c }) => {
          matrix[r][c] = { shipName: name, hit: false };

          if (revealShips) {
            const targetCell = boardEl.querySelector(
              `[data-row="${r}"][data-col="${c}"]`
            );
            const shipImg = document.createElement('img');
            shipImg.src = 'assets/images/ship-player.png';
            shipImg.alt = name;
            targetCell.appendChild(shipImg);
          }
        });
        placed = true;
      }
    }
  });
};