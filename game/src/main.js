// Boot: wires state, input and rendering together, runs the clock, and
// renders one fixed moment when the page is opened as a screenshot shot
// (?shot=howto|play|fuse|end&seed=N).

import { newGame, startRound, tick } from './state.js';
import { collectElements, render } from './render.js';
import { attachInput } from './input.js';
import { buildShot } from './shots.js';
import { STORAGE_BEST } from './config.js';

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const seed = Number(params.get('seed') ?? '7') || 7;

const els = collectElements();
const game = {
  state: shot ? buildShot(shot, seed) : newGame(seed),
  els,
  render() {
    render(this.els, this.state);
  },
  start() {
    startRound(this.state);
    this.render();
  },
  restart() {
    this.state = newGame((Math.random() * 1e9) | 0);
    this.state.best = loadBest();
    startRound(this.state);
    this.render();
  },
};

function loadBest() {
  try {
    return Number(localStorage.getItem(STORAGE_BEST) ?? '0') || 0;
  } catch {
    return 0;
  }
}

function saveBest(score) {
  try {
    localStorage.setItem(STORAGE_BEST, String(score));
  } catch {
    // Private mode or no storage: best score just does not persist.
  }
}

game.state.best = loadBest();
attachInput(game, els);
game.render();
// Signal to screenshot tooling that the first paint is done.
window.__shotReady = true;

// The clock: one animation frame loop, timer bar updated every frame,
// full render only when the round ends.
let last = performance.now();
let lastShownSecond = -1;
function frame(now) {
  const dt = Math.min(0.25, (now - last) / 1000);
  last = now;
  if (game.state.screen === 'play') {
    const ended = tick(game.state, dt);
    const shown = Math.ceil(game.state.timeLeft);
    if (shown !== lastShownSecond) {
      lastShownSecond = shown;
      const frac = Math.max(0, game.state.timeLeft / 90);
      els.timerBar.style.width = `${(frac * 100).toFixed(1)}%`;
      els.timerText.textContent = String(shown);
    }
    if (ended) {
      if (game.state.score > loadBest()) saveBest(game.state.score);
      game.render();
    }
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
