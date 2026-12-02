// Deterministic screenshot states: ?shot=howto|play|fuse|end&seed=N renders one
// fixed moment of the game, so the screenshots are reproducible renders of
// the game's own code — never edited or borrowed images.

import { newGame, startRound } from './state.js';
import { mulberry32 } from './deal.js';
import { allParts } from './words.js';

function withHand(state, tiles) {
  state.tiles = tiles;
  state.picked = [];
  return state;
}

function fillerTiles(rng, exclude, count) {
  const pool = allParts().filter((p) => !exclude.includes(p));
  const out = [];
  while (out.length < count && pool.length > 0) {
    const i = Math.floor(rng() * pool.length);
    out.push(pool.splice(i, 1)[0]);
  }
  return out;
}

/** Build the state for one named shot. Seed keeps the deal stable. */
export function buildShot(name, seed) {
  const rng = mulberry32(seed);
  const state = newGame(seed);

  if (name === 'howto') {
    state.screen = 'howto';
    return state;
  }

  if (name === 'play') {
    startRound(state);
    state.score = 270;
    state.timeLeft = 61;
    state.forged = [
      { word: 'SUNFLOWER', parts: ['SUN', 'FLOWER'], tier: 1, points: 90 },
      { word: 'RAINBOW', parts: ['RAIN', 'BOW'], tier: 1, points: 80 },
      { word: 'FIREWORK', parts: ['FIRE', 'WORK'], tier: 1, points: 100 },
    ];
    state.combo = 3;
    state.feedback = { kind: 'idle', text: 'Pick two tiles to fuse…' };
    return state;
  }

  if (name === 'fuse') {
    startRound(state);
    state.score = 270;
    state.timeLeft = 82;
    state.forged = [
      { word: 'RAINBOW', parts: ['RAIN', 'BOW'], tier: 1, points: 70 },
      { word: 'FIREWORK', parts: ['FIRE', 'WORK'], tier: 1, points: 90 },
      { word: 'SUNFLOWER', parts: ['SUN', 'FLOWER'], tier: 1, points: 110 },
    ];
    state.combo = 3;
    const fillers = fillerTiles(rng, ['SUN', 'FLOWER'], 6);
    withHand(state, ['SUN', 'FLOWER', ...fillers]);
    state.picked = [0, 1];
    state.feedback = { kind: 'good', text: 'SUN + FLOWER = SUNFLOWER! +110 (combo +20)' };
    return state;
  }

  if (name === 'end') {
    state.screen = 'end';
    state.timeLeft = 0;
    state.score = 1160;
    state.forged = [
      { word: 'SUNFLOWER', parts: ['SUN', 'FLOWER'], tier: 1, points: 90 },
      { word: 'RAINBOW', parts: ['RAIN', 'BOW'], tier: 1, points: 80 },
      { word: 'FIREWORK', parts: ['FIRE', 'WORK'], tier: 1, points: 100 },
      { word: 'MOONLIGHT', parts: ['MOON', 'LIGHT'], tier: 1, points: 120 },
      { word: 'THUNDERSTORM', parts: ['THUNDER', 'STORM'], tier: 2, points: 180 },
      { word: 'JELLYFISH', parts: ['JELLY', 'FISH'], tier: 2, points: 160 },
      { word: 'GATEWAY', parts: ['GATE', 'WAY'], tier: 3, points: 160 },
      { word: 'STARFISH', parts: ['STAR', 'FISH'], tier: 1, points: 130 },
      { word: 'BUTTERFLY', parts: ['BUTTER', 'FLY'], tier: 1, points: 140 },
    ];
    state.bestForge = { word: 'THUNDERSTORM', parts: ['THUNDER', 'STORM'], tier: 2, points: 180 };
    state.combo = 0;
    return state;
  }

  return state;
}
