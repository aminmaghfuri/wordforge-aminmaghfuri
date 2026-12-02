// Every tuning number in one place. The stage is a fixed 1280x720 logical area;
// CSS scales it to the window, so no rule below depends on the screen size.

export const ROUND_SECONDS = 90;
export const HAND_SIZE = 8;
export const TARGET_PAIRS_PER_HAND = 3;
export const WRONG_PAIR_TIME_PENALTY = 3;
export const COMBO_BONUS_PER_STEP = 10;

export const TIER_BONUS = { 1: 0, 2: 20, 3: 40 };
export const TIER_NAME = { 1: 'common', 2: 'tricky', 3: 'rare' };

/** Points for forging a compound word of `letters` letters in tier `tier`. */
export function fusePoints(letters, tier) {
  return letters * 10 + (TIER_BONUS[tier] ?? 0);
}

export const PALETTE = {
  amber: '#f2a33c',
  ember: '#e5533b',
  gold: '#f2c94c',
  green: '#58c98a',
};

export const BEST_KEY = 'wordforge.best';
export const STORAGE_BEST = 'wordforge.best.score';
