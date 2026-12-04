// Staged scenes for the screenshots: each one plays the real rules forward from a
// fresh forge with a fixed seed, so the shot shows a position the game can actually
// reach, with the score, the tray and the clock the rules produce — never numbers
// typed by hand. The cover deals a real hand and spotlights its best pair; the play
// shot forges a rare word, then misses a pair on purpose; the fuse shot catches a
// third forge in a row; the end shot forges a full round out, rare words included.

import { STEP } from './tuning.js';
import { createRandom } from './random.js';
import { dealHand } from './dealer.js';
import { createForge, fusePoints, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './forge.js';
import { fuseOf } from './lexicon.js';

/** Advance the clock by `seconds` in fixed steps, the way the live loop does. */
function tickSeconds(forge, seconds) {
  const steps = Math.round(seconds / STEP);
  for (let index = 0; index < steps; index += 1) forge.tick(STEP);
}

/** The pair in the hand that pays the most right now (rarity and length included). */
function bestPair(forge) {
  const state = forge.state;
  let best = null;
  for (const pair of state.pairs) {
    const points = fusePoints(pair.entry, state.streak);
    if (best === null || points > best.points) {
      best = { first: pair.first, second: pair.second, entry: pair.entry, points };
    }
  }
  return best;
}

/** The best pair of a given tier in the hand, or null when the hand hides none. */
function bestPairOfTier(forge, tier) {
  const state = forge.state;
  let best = null;
  for (const pair of state.pairs) {
    if (pair.entry.tier !== tier) continue;
    const points = fusePoints(pair.entry, state.streak);
    if (best === null || points > best.points) {
      best = { first: pair.first, second: pair.second, entry: pair.entry, points };
    }
  }
  return best;
}

/** Forge the given pair: two taps, the way a player does it. */
function fusePair(forge, pair) {
  forge.tap(pair.first);
  return forge.tap(pair.second);
}

/** Two tiles in the hand that fuse into nothing — the first such pair found. */
function wrongPair(forge) {
  const tiles = forge.state.hand;
  for (let a = 0; a < tiles.length; a += 1) {
    for (let b = a + 1; b < tiles.length; b += 1) {
      if (fuseOf(tiles[a], tiles[b]) === null) return { first: a, second: b };
    }
  }
  return null;
}

/** Re-deal the opening hand until it hides a rare (tier 3) pair. Deterministic per seed. */
function ensureRarePair(forge, random) {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    if (bestPairOfTier(forge, 3) !== null) return;
    const dealt = dealHand(random, forge.state.used);
    forge.state.hand = dealt.tiles;
    forge.state.pairs = dealt.pairs;
  }
}

/** The cover's hand and demo: a real dealt hand, its best pair, and what it pays. */
export function buildCover(random) {
  const dealt = dealHand(random, new Set());
  const state = { hand: dealt.tiles, pairs: dealt.pairs, streak: 0 };
  let demo = null;
  for (const pair of state.pairs) {
    const points = fusePoints(pair.entry, 0);
    if (demo === null || points > demo.points) {
      demo = { first: pair.first, second: pair.second, entry: pair.entry, points };
    }
  }
  return {
    hand: dealt.tiles,
    demo: {
      first: demo.first,
      second: demo.second,
      text: `${dealt.tiles[demo.first]} + ${dealt.tiles[demo.second]} → ${demo.entry.word} · +${demo.points}`,
    },
  };
}

/**
 * Build the named scene. `start` is the cover; `play` forges three words — the first
 * a rare one — then misses a pair on purpose, so the tray holds a gold chip and the
 * banner shows the three-second penalty; `fuse` catches a third forge in a row with
 * its banner still up; `end` plays a full round out, with at least two rare words on
 * the tray, until the fire dies.
 */
export function runShot(stage, seed) {
  const random = createRandom(seed);
  if (stage === 'start') {
    const forge = createForge(random);
    return { forge, screen: SCREEN_TITLE, best: 0, cover: buildCover(random) };
  }
  if (stage === 'end') {
    const forge = createForge(random);
    forge.start();
    let rare = 0;
    for (let count = 0; count < 14; count += 1) {
      const pair = bestPair(forge);
      if (pair === null) break;
      if (pair.entry.tier === 3) rare += 1;
      fusePair(forge, pair);
      if (forge.state.forged.length >= 9 && rare >= 2) break;
      tickSeconds(forge, 2);
    }
    while (forge.state.screen === SCREEN_PLAY) forge.tick(STEP);
    return { forge, screen: SCREEN_OVER, best: forge.state.score, cover: null };
  }
  const forge = createForge(random);
  forge.start();
  if (stage === 'play') {
    ensureRarePair(forge, random);
    fusePair(forge, bestPairOfTier(forge, 3));
    tickSeconds(forge, 2);
    fusePair(forge, bestPair(forge));
    tickSeconds(forge, 2);
    fusePair(forge, bestPair(forge));
    tickSeconds(forge, 4);
    const wrong = wrongPair(forge);
    forge.tap(wrong.first);
    forge.tap(wrong.second);
    return { forge, screen: SCREEN_PLAY, best: 0, cover: null };
  }
  // 'fuse': three forges in a row, the third one's banner still up.
  fusePair(forge, bestPair(forge));
  tickSeconds(forge, 2);
  fusePair(forge, bestPair(forge));
  tickSeconds(forge, 2);
  fusePair(forge, bestPair(forge));
  tickSeconds(forge, 0.4);
  return { forge, screen: SCREEN_PLAY, best: 0, cover: null };
}
