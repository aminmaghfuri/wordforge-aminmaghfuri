// Boot and the live loop: deal a cover hand, start a forge, step it at a fixed rate,
// draw every frame, and wire the taps and keys. With ?shot= in the address the game
// instead builds the staged scene once, paints it twice, and tells the screenshot
// harness it is ready.

import { BEST_KEY, STEP } from './tuning.js';
import { createRandom } from './random.js';
import { createForge, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './forge.js';
import { createPainter } from './painter.js';
import { createInput } from './keys.js';
import { buildCover, runShot } from './scenes.js';

const canvas = document.getElementById('field');
const painter = createPainter(canvas);

function readBest() {
  try {
    return Number(window.localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

function saveBest(score) {
  try {
    window.localStorage.setItem(BEST_KEY, String(score));
  } catch {
    // A browser that refuses storage just keeps no best; the game plays on.
  }
}

function main() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  const seed = Number(params.get('seed') || '1');

  if (shot !== null) {
    const staged = runShot(shot, seed);
    const bestEntry = staged.forge.bestForge();
    painter.draw(staged.forge.state, staged.screen, staged.best, staged.cover, bestEntry);
    requestAnimationFrame(() => {
      painter.draw(staged.forge.state, staged.screen, staged.best, staged.cover, bestEntry);
      window.__shotReady = true;
    });
    return;
  }

  const random = createRandom(Date.now() >>> 0);
  let best = readBest();
  let cover = buildCover(random);
  let forge = createForge(random);

  function begin() {
    forge = createForge(random);
    forge.start();
  }

  createInput(canvas, {
    toLogical: painter.toLogical,
    tileAt: painter.tileAt,
    onTap(index) {
      const screen = forge.state.screen;
      if (screen === SCREEN_TITLE || screen === SCREEN_OVER) {
        begin();
        return;
      }
      if (screen !== SCREEN_PLAY || index < 0) return;
      forge.tap(index);
      if (forge.state.screen === SCREEN_OVER && forge.state.score > best) {
        best = forge.state.score;
        saveBest(best);
      }
    },
    onConfirm() {
      const screen = forge.state.screen;
      if (screen === SCREEN_TITLE || screen === SCREEN_OVER) begin();
    },
    onPause() {
      if (forge.state.screen === SCREEN_PLAY) forge.pause();
      else if (forge.state.screen === SCREEN_PAUSED) forge.resume();
    },
  });

  let previous = performance.now();
  let carry = 0;
  function frame(now) {
    const elapsed = Math.min(0.25, (now - previous) / 1000);
    previous = now;
    carry += elapsed;
    while (carry >= STEP) {
      forge.tick(STEP);
      carry -= STEP;
    }
    painter.draw(forge.state, forge.state.screen, best, cover, forge.bestForge());
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

main();
