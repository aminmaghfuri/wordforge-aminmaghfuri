// Input: mouse clicks on tiles and buttons, keyboard 1-8 to pick a tile,
// Esc to clear a pick. All input funnels into callbacks the game owns.

import { pickTile, clearPick } from './state.js';

export function attachInput(game, els) {
  els.hand.addEventListener('click', (ev) => {
    const tile = ev.target.closest('.tile');
    if (!tile) return;
    const i = Number(tile.dataset.index);
    if (Number.isInteger(i)) {
      pickTile(game.state, i);
      game.render();
    }
  });

  els.btnStart.addEventListener('click', () => game.start());
  els.btnAgain.addEventListener('click', () => game.restart());

  document.addEventListener('keydown', (ev) => {
    if (game.state.screen !== 'play') {
      if ((ev.key === 'Enter' || ev.key === ' ') && game.state.screen === 'howto') {
        ev.preventDefault();
        game.start();
      }
      return;
    }
    if (ev.key >= '1' && ev.key <= '8') {
      const i = Number(ev.key) - 1;
      pickTile(game.state, i);
      game.render();
    } else if (ev.key === 'Escape') {
      clearPick(game.state);
      game.render();
    }
  });
}
