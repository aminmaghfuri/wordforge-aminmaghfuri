// The game's state machine: howto -> play -> end. Pure logic, no DOM here;
// render.js turns this state into what the player sees.

import { COMPOUNDS, fuse } from './words.js';
import { fusePoints } from './config.js';
import {
  ROUND_SECONDS,
  WRONG_PAIR_TIME_PENALTY,
  COMBO_BONUS_PER_STEP,
} from './config.js';
import { dealHand, drawRefill, mulberry32 } from './deal.js';

export const SCREENS = { HOWTO: 'howto', PLAY: 'play', END: 'end' };

export function newGame(seed) {
  const rng = mulberry32(seed ?? ((Math.random() * 1e9) | 0));
  const used = new Set();
  const hand = dealHand(rng, used);
  return {
    screen: SCREENS.HOWTO,
    rng,
    used,
    tiles: hand.tiles,
    pairs: hand.pairs,
    picked: [],
    score: 0,
    forged: [],
    combo: 0,
    misses: 0,
    timeLeft: ROUND_SECONDS,
    best: 0,
    feedback: { kind: 'idle', text: 'Pick two tiles to fuse…' },
    justFused: null,
    bestForge: null,
  };
}

export function startRound(state) {
  state.screen = SCREENS.PLAY;
  state.timeLeft = ROUND_SECONDS;
  state.feedback = { kind: 'idle', text: 'Pick two tiles to fuse…' };
}

/** Toggle tile `i` in the pick; a second pick attempts the fuse. */
export function pickTile(state, i) {
  if (state.screen !== SCREENS.PLAY) return;
  if (state.tiles[i] === undefined) return;
  const at = state.picked.indexOf(i);
  if (at >= 0) {
    state.picked.splice(at, 1);
    return;
  }
  state.picked.push(i);
  if (state.picked.length === 2) attemptFuse(state);
}

export function clearPick(state) {
  state.picked = [];
}

function attemptFuse(state) {
  const [i, j] = state.picked;
  const a = state.tiles[i];
  const b = state.tiles[j];
  const compound = fuse(a, b);
  if (!compound) {
    state.misses += 1;
    state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - WRONG_PAIR_TIME_PENALTY);
    state.feedback = { kind: 'bad', text: `${a} + ${b} fuses into nothing — minus 3 seconds!` };
    state.picked = [];
    return;
  }
  const comboBonus = Math.min(state.combo, 5) * COMBO_BONUS_PER_STEP;
  const points = fusePoints(compound.w.length, compound.tier) + comboBonus;
  state.score += points;
  state.combo += 1;
  const forged = { word: compound.w, parts: [a, b], tier: compound.tier, points };
  state.forged.push(forged);
  state.justFused = forged;
  if (!state.bestForge || points > state.bestForge.points) state.bestForge = forged;
  state.feedback = {
    kind: 'good',
    text: `${a} + ${b} = ${compound.w}! +${points}${comboBonus > 0 ? ` (combo +${comboBonus})` : ''}`,
  };
  // Refill the two slots with a fresh compound's parts.
  const rest = state.tiles.filter((_, k) => k !== i && k !== j);
  const refill = drawRefill(state.rng, state.used, rest);
  state.tiles = refill ? [...rest, refill.a, refill.b] : rest;
  state.picked = [];
}

/** Advance the clock by `dt` seconds; returns true when the round ends. */
export function tick(state, dt) {
  if (state.screen !== SCREENS.PLAY) return false;
  state.timeLeft = Math.max(0, state.timeLeft - dt);
  if (state.timeLeft <= 0) {
    state.screen = SCREENS.END;
    return true;
  }
  return false;
}

/** How many distinct compounds the dictionary holds (for the how-to screen). */
export function dictionarySize() {
  return COMPOUNDS.length;
}
