// The forge itself: a ninety-second race to fuse tiles into compound words. No screen,
// no clock of its own — the caller steps it with a fixed delta and reads what changed.
// Pure logic, so a test can play a whole round in plain Node and check every number.

import {
  BANNER_SECONDS,
  MISS_COST_SECONDS,
  POINTS_PER_LETTER,
  ROUND_SECONDS,
  SHAKE_SECONDS,
  STREAK_CAP,
  STREAK_STEP,
  TIER_BONUS,
} from './tuning.js';
import { dealHand, refillHand } from './dealer.js';
import { fuseOf } from './lexicon.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

/** Points a fuse pays: ten per letter, the tier bonus, and the streak bonus standing before it. */
export function fusePoints(entry, streakBefore) {
  return (
    entry.word.length * POINTS_PER_LETTER
    + TIER_BONUS[entry.tier - 1]
    + STREAK_STEP * Math.min(streakBefore, STREAK_CAP)
  );
}

/** The streak bonus the next forge would pay, from the streak standing now. */
export function nextFuseBonus(streak) {
  return STREAK_STEP * Math.min(streak, STREAK_CAP);
}

export function createForge(random) {
  const state = {
    screen: SCREEN_TITLE,
    hand: [],
    pairs: [],
    picked: [],
    used: new Set(),
    forged: [],
    score: 0,
    streak: 0,
    timeLeft: ROUND_SECONDS,
    /** Seconds the clock has ticked (kept apart from the miss penalties, for checking). */
    elapsed: 0,
    misses: 0,
    banner: null,
    shake: 0,
  };

  function start() {
    state.screen = SCREEN_PLAY;
    state.used = new Set();
    state.forged = [];
    state.score = 0;
    state.streak = 0;
    state.timeLeft = ROUND_SECONDS;
    state.elapsed = 0;
    state.misses = 0;
    state.banner = null;
    state.shake = 0;
    state.picked = [];
    const dealt = dealHand(random, state.used);
    state.hand = dealt.tiles;
    state.pairs = dealt.pairs;
  }

  function finish() {
    state.screen = SCREEN_OVER;
    state.banner = null;
    state.shake = 0;
    state.picked = [];
  }

  /**
   * Tap a tile: select it, or fuse it with the tile already selected. A pair that is
   * a compound word forges it — points, a chip on the tray, a fresh pair dealt in —
   * and anything else shakes the forge, costs three seconds and breaks the streak.
   */
  function tap(index) {
    if (state.screen !== SCREEN_PLAY) return { fused: false };
    if (state.picked.includes(index)) {
      state.picked = state.picked.filter((held) => held !== index);
      return { fused: false };
    }
    if (state.picked.length === 0) {
      state.picked = [index];
      return { fused: false };
    }
    const firstIndex = state.picked[0];
    const first = state.hand[firstIndex];
    const second = state.hand[index];
    const entry = fuseOf(first, second);
    state.picked = [];
    if (entry !== null) {
      const points = fusePoints(entry, state.streak);
      state.score += points;
      state.forged.push({ word: entry.word, tier: entry.tier, points, streakBefore: state.streak });
      state.used.add(entry.word);
      state.streak += 1;
      state.banner = {
        kind: 'forged',
        text: `${first} + ${second} → ${entry.word} · +${points}`,
        secondsLeft: BANNER_SECONDS,
      };
      const kept = state.hand.filter((_, held) => held !== firstIndex && held !== index);
      const refilled = refillHand(kept, state.used, random);
      state.hand = refilled.tiles;
      state.pairs = refilled.pairs;
      return { fused: true, entry, points };
    }
    state.timeLeft = Math.max(0, state.timeLeft - MISS_COST_SECONDS);
    state.misses += 1;
    state.streak = 0;
    state.shake = SHAKE_SECONDS;
    state.banner = {
      kind: 'miss',
      text: `${first} + ${second} don't fuse · −3s`,
      secondsLeft: BANNER_SECONDS,
    };
    if (state.timeLeft <= 0) finish();
    return { fused: false, missed: true };
  }

  /** Advance the clock and the banner by `dt` seconds. Returns true when play ends. */
  function tick(dt) {
    if (state.screen !== SCREEN_PLAY) return false;
    // Rounded to the millisecond, so the clock the HUD shows is the clock the rules kept.
    state.timeLeft = Math.max(0, Math.round((state.timeLeft - dt) * 1000) / 1000);
    state.elapsed = Math.round((state.elapsed + dt) * 1000) / 1000;
    if (state.banner !== null) {
      state.banner.secondsLeft -= dt;
      if (state.banner.secondsLeft <= 0) state.banner = null;
    }
    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt);
    if (state.timeLeft <= 0) {
      finish();
      return true;
    }
    return false;
  }

  function pause() {
    if (state.screen === SCREEN_PLAY) state.screen = SCREEN_PAUSED;
  }

  function resume() {
    if (state.screen === SCREEN_PAUSED) state.screen = SCREEN_PLAY;
  }

  /** The best forge of the round: the highest-point word on the tray, or null. */
  function bestForge() {
    if (state.forged.length === 0) return null;
    return state.forged.reduce((best, entry) => (entry.points > best.points ? entry : best));
  }

  return { state, start, tap, tick, pause, resume, bestForge };
}
