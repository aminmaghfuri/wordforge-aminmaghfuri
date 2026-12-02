// Dealing hands of word tiles. A hand always holds at least one fusable pair:
// three target compounds contribute their parts, two fillers round it out.
// A seeded RNG makes every deal reproducible (screenshots use ?shot=&seed=).

import { COMPOUNDS, allParts, fuse } from './words.js';
import { HAND_SIZE, TARGET_PAIRS_PER_HAND } from './config.js';

/** mulberry32: a small deterministic RNG from a numeric seed. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(arr, rng) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Pick `count` compounds the round has not used yet, shuffled by `rng`. */
function drawCompounds(rng, used, count) {
  const fresh = shuffle(
    COMPOUNDS.filter((c) => !used.has(c.w)),
    rng,
  );
  const picked = fresh.slice(0, count);
  for (const c of picked) used.add(c.w);
  return picked;
}

/**
 * Deal a fresh hand: the parts of `TARGET_PAIRS_PER_HAND` compounds plus
 * fillers, shuffled. A compound only joins the hand when neither of its
 * parts is already there (compounds share parts — BOAT belongs to many —
 * so a colliding draw is skipped, not doubled). Returns { tiles, pairs }
 * where pairs are the compounds whose parts are all in the hand (the
 * intended solutions).
 */
export function dealHand(rng, used) {
  const tiles = [];
  const pairs = [];
  let guard = 0;
  while (pairs.length < TARGET_PAIRS_PER_HAND && guard < 200) {
    guard++;
    const [c] = drawCompounds(rng, used, 1);
    if (!c) break;
    if (tiles.includes(c.a) || tiles.includes(c.b)) continue;
    tiles.push(c.a, c.b);
    pairs.push(c);
  }
  const parts = allParts();
  const fillers = shuffle(parts, rng).filter((p) => !tiles.includes(p));
  while (tiles.length < HAND_SIZE && fillers.length > 0) {
    tiles.push(fillers.pop());
  }
  return { tiles: shuffle(tiles, rng), pairs };
}

/**
 * Draw one fresh compound to refill two empty slots after a fuse.
 * Its parts never duplicate a tile already in the hand.
 */
export function drawRefill(rng, used, handTiles) {
  for (let tries = 0; tries < 50; tries++) {
    const fresh = drawCompounds(rng, used, 1);
    if (fresh.length === 0) return null;
    const c = fresh[0];
    if (!handTiles.includes(c.a) && !handTiles.includes(c.b)) return c;
  }
  return null;
}

/** Every pair in `tiles` that fuses (used by tests, not by the player). */
export function findPairs(tiles) {
  const found = [];
  for (let i = 0; i < tiles.length; i++) {
    for (let j = i + 1; j < tiles.length; j++) {
      const c = fuse(tiles[i], tiles[j]);
      if (c) found.push({ i, j, compound: c });
    }
  }
  return found;
}
