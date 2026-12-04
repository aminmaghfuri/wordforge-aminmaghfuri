// WORDFORGE v3 — every tuning number, colour and rule constant in one place.
// The playfield is a fixed 1280x720 logical area; the painter scales it to the window,
// so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** Seconds on the clock when a round starts. */
export const ROUND_SECONDS = 90;

/** Tiles in a hand; the dealer hides exactly three forgeable pairs among them. */
export const HAND_SIZE = 8;
/** Pairs hidden in every hand, by construction. */
export const PAIRS_PER_HAND = 3;

/** Points for a forged word: ten per letter, plus the tier bonus, plus the streak bonus. */
export const POINTS_PER_LETTER = 10;
/** Tier bonuses: common words pay nothing extra, tricky words +20, rare words +40. */
export const TIER_BONUS = [0, 20, 40];
/** Streak bonus per consecutive forge, capped: +10 a forge up to +50. */
export const STREAK_STEP = 10;
export const STREAK_CAP = 5;
/** Seconds a wrong pair costs. */
export const MISS_COST_SECONDS = 3;

/** Seconds the forged/missed banner stays up after a pick, in real play. */
export const BANNER_SECONDS = 1.6;
/** Seconds the two picked tiles shake after a wrong pair, in real play. */
export const SHAKE_SECONDS = 0.6;

/** How many times the dealer retries a hand before giving up and dealing fresh. */
export const DEAL_GUARD = 200;

export const PALETTE = {
  backdrop: '#171009',
  field: '#241a10',
  panel: '#2e2113',
  panelEdge: '#4a3419',
  tile: '#f3e3c2',
  tileText: '#241a10',
  tilePick: '#ffd34d',
  gold: '#ffc93c',
  silver: '#c8ccd4',
  ember: '#ff7a1a',
  emberDeep: '#c24e00',
  leaf: '#7dd87d',
  rust: '#e5534b',
  text: '#f7efdd',
  muted: '#c9b48c',
  faint: '#8a7a5e',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'wordforge.best';
