// Dealing: every hand holds eight tiles and hides exactly three forgeable pairs —
// no more, no fewer. The dealer draws, checks every pair against the dictionary,
// and retries until the count is exactly three; after a fuse it refills the two spent
// tiles the same way, so the promise holds for the whole round. Pure logic, no screen.

import { COMPOUNDS, allHalves, fuseOf, pairsIn } from './lexicon.js';
import { DEAL_GUARD, HAND_SIZE, PAIRS_PER_HAND } from './tuning.js';

/** Words that are halves of nothing: last-resort decoys that can never fuse. */
const FILLERS = ['ZEBRA', 'QUILT', 'JUMBO', 'PIZZA', 'KOALA', 'BANJO'];

/** Shuffle `items` in place with the seeded source, Fisher–Yates. */
function shuffle(items, random) {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const other = random.below(index + 1);
    const held = items[index];
    items[index] = items[other];
    items[other] = held;
  }
  return items;
}

/** Compounds still available: everything not already forged this round. */
function freshCompounds(used) {
  return COMPOUNDS.filter((entry) => !used.has(entry.word));
}

/** Three compounds whose six halves are all different and fuse into exactly three pairs. */
function pickThree(random, used) {
  const pool = freshCompounds(used);
  for (let attempt = 0; attempt < DEAL_GUARD; attempt += 1) {
    const picked = [];
    const seen = new Set();
    while (picked.length < 3) {
      const entry = pool[random.below(pool.length)];
      if (picked.includes(entry)) continue;
      picked.push(entry);
      seen.add(entry.first);
      seen.add(entry.second);
    }
    if (seen.size !== 6) continue;
    const halves = picked.flatMap((entry) => [entry.first, entry.second]);
    if (pairsIn(halves).length === PAIRS_PER_HAND) return { picked, halves };
  }
  return null;
}

/**
 * Decoy halves for `halves`: words from compounds not yet forged, different from every
 * tile already held, that fuse with nothing in the hand and nothing each other. Falls
 * back to filler words that are halves of nothing.
 */
function pickDecoys(halves, used, random, count) {
  const held = new Set(halves);
  const candidates = shuffle(
    allHalves().filter((half) => !held.has(half)),
    random,
  );
  const decoys = [];
  for (const half of candidates) {
    if (decoys.length >= count) break;
    if (decoys.includes(half)) continue;
    const trial = [...halves, ...decoys, half];
    if (pairsIn(trial).length !== pairsIn([...halves, ...decoys]).length) continue;
    decoys.push(half);
  }
  while (decoys.length < count) {
    const filler = FILLERS.find((word) => !held.has(word) && !decoys.includes(word));
    if (filler === undefined) return null;
    decoys.push(filler);
  }
  return decoys;
}

/** Deal a fresh hand of eight tiles hiding exactly three pairs. */
export function dealHand(random, used) {
  for (let attempt = 0; attempt < DEAL_GUARD; attempt += 1) {
    const three = pickThree(random, used);
    if (three === null) continue;
    const decoys = pickDecoys(three.halves, used, random, HAND_SIZE - 6);
    if (decoys === null) continue;
    const tiles = shuffle([...three.halves, ...decoys], random);
    const pairs = pairsIn(tiles);
    if (pairs.length === PAIRS_PER_HAND) return { tiles, pairs };
  }
  throw new Error('dealer: no hand with exactly three pairs could be dealt');
}

/**
 * Refill a hand after a fuse: `kept` is the six tiles left standing, and they still
 * hide exactly two pairs (each tile sat in exactly one pair, and the fused pair is
 * gone). So the two fresh tiles must bring exactly one more pair: both halves of a
 * single fresh compound, checked to fuse with nothing already held. Falls back to a
 * fresh deal when no compound fits cleanly.
 */
export function refillHand(kept, used, random) {
  const held = new Set(kept);
  const pool = freshCompounds(used).filter(
    (entry) => !held.has(entry.first) && !held.has(entry.second),
  );
  for (let attempt = 0; attempt < DEAL_GUARD; attempt += 1) {
    const entry = pool[random.below(pool.length)];
    const tiles = shuffle([...kept, entry.first, entry.second], random);
    const pairs = pairsIn(tiles);
    if (pairs.length === PAIRS_PER_HAND) return { tiles, pairs };
  }
  return dealHand(random, used);
}

export { FILLERS };
