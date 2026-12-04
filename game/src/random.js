// A tiny seeded random source, so a fixed seed always deals the same hand and the
// same pairs. Real play seeds from the clock; staged shots seed from a fixed number.

/** Mulberry32: a small, fast generator with a full 32-bit state. */
export function createRandom(seed) {
  let state = seed >>> 0;
  function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  }
  return {
    /** A float in [0, 1). */
    next,
    /** An integer in [0, count). */
    below(count) {
      return Math.floor(next() * count);
    },
    /** One element of `items`, uniformly. */
    pick(items) {
      return items[Math.floor(next() * items.length)];
    },
  };
}
