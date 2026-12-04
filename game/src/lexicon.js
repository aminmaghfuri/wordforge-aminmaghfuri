// The forge's dictionary: compound words a player builds by fusing two tiles.
// Every entry is written as its two halves plus its tier, so the game never has to
// guess how a word splits. Tier 1 is everyday (+0), tier 2 is tricky (+20), tier 3
// is rare (+40). Both halves of every entry are words on their own — no clipped
// stems — and no single second half covers more than a small share of tier 3.
//
// The list below is my own composition for this build: 130 words, 50 / 48 / 32
// across the three tiers.

export const COMPOUNDS = [
  // Tier 1 — everyday.
  { word: 'SUNFLOWER', first: 'SUN', second: 'FLOWER', tier: 1 },
  { word: 'RAINBOW', first: 'RAIN', second: 'BOW', tier: 1 },
  { word: 'BUTTERFLY', first: 'BUTTER', second: 'FLY', tier: 1 },
  { word: 'FOOTBALL', first: 'FOOT', second: 'BALL', tier: 1 },
  { word: 'BASKETBALL', first: 'BASKET', second: 'BALL', tier: 1 },
  { word: 'BASEBALL', first: 'BASE', second: 'BALL', tier: 1 },
  { word: 'SUNSET', first: 'SUN', second: 'SET', tier: 1 },
  { word: 'SUNRISE', first: 'SUN', second: 'RISE', tier: 1 },
  { word: 'MOONLIGHT', first: 'MOON', second: 'LIGHT', tier: 1 },
  { word: 'STARFISH', first: 'STAR', second: 'FISH', tier: 1 },
  { word: 'SEASHELL', first: 'SEA', second: 'SHELL', tier: 1 },
  { word: 'CUPCAKE', first: 'CUP', second: 'CAKE', tier: 1 },
  { word: 'PANCAKE', first: 'PAN', second: 'CAKE', tier: 1 },
  { word: 'POPCORN', first: 'POP', second: 'CORN', tier: 1 },
  { word: 'HOTDOG', first: 'HOT', second: 'DOG', tier: 1 },
  { word: 'PLAYGROUND', first: 'PLAY', second: 'GROUND', tier: 1 },
  { word: 'KEYBOARD', first: 'KEY', second: 'BOARD', tier: 1 },
  { word: 'NOTEBOOK', first: 'NOTE', second: 'BOOK', tier: 1 },
  { word: 'BACKPACK', first: 'BACK', second: 'PACK', tier: 1 },
  { word: 'TOOTHBRUSH', first: 'TOOTH', second: 'BRUSH', tier: 1 },
  { word: 'SUNSHINE', first: 'SUN', second: 'SHINE', tier: 1 },
  { word: 'RAINCOAT', first: 'RAIN', second: 'COAT', tier: 1 },
  { word: 'SNOWMAN', first: 'SNOW', second: 'MAN', tier: 1 },
  { word: 'FIREFLY', first: 'FIRE', second: 'FLY', tier: 1 },
  { word: 'LADYBUG', first: 'LADY', second: 'BUG', tier: 1 },
  { word: 'BEDROOM', first: 'BED', second: 'ROOM', tier: 1 },
  { word: 'BATHROOM', first: 'BATH', second: 'ROOM', tier: 1 },
  { word: 'CLASSROOM', first: 'CLASS', second: 'ROOM', tier: 1 },
  { word: 'BLACKBOARD', first: 'BLACK', second: 'BOARD', tier: 1 },
  { word: 'WHITEBOARD', first: 'WHITE', second: 'BOARD', tier: 1 },
  { word: 'HOMEMADE', first: 'HOME', second: 'MADE', tier: 1 },
  { word: 'HANDMADE', first: 'HAND', second: 'MADE', tier: 1 },
  { word: 'FOOTPRINT', first: 'FOOT', second: 'PRINT', tier: 1 },
  { word: 'FINGERPRINT', first: 'FINGER', second: 'PRINT', tier: 1 },
  { word: 'HEADPHONE', first: 'HEAD', second: 'PHONE', tier: 1 },
  { word: 'SMARTPHONE', first: 'SMART', second: 'PHONE', tier: 1 },
  { word: 'WATERFALL', first: 'WATER', second: 'FALL', tier: 1 },
  { word: 'RAINFALL', first: 'RAIN', second: 'FALL', tier: 1 },
  { word: 'SNOWFALL', first: 'SNOW', second: 'FALL', tier: 1 },
  { word: 'STARLIGHT', first: 'STAR', second: 'LIGHT', tier: 1 },
  { word: 'DAYLIGHT', first: 'DAY', second: 'LIGHT', tier: 1 },
  { word: 'SUNLIGHT', first: 'SUN', second: 'LIGHT', tier: 1 },
  { word: 'FIREWORK', first: 'FIRE', second: 'WORK', tier: 1 },
  { word: 'WORKSHOP', first: 'WORK', second: 'SHOP', tier: 1 },
  { word: 'BOOKSTORE', first: 'BOOK', second: 'STORE', tier: 1 },
  { word: 'PLAYHOUSE', first: 'PLAY', second: 'HOUSE', tier: 1 },
  { word: 'TREEHOUSE', first: 'TREE', second: 'HOUSE', tier: 1 },
  { word: 'DOGHOUSE', first: 'DOG', second: 'HOUSE', tier: 1 },
  { word: 'BIRTHDAY', first: 'BIRTH', second: 'DAY', tier: 1 },
  { word: 'WEEKEND', first: 'WEEK', second: 'END', tier: 1 },
  // Tier 2 — tricky.
  { word: 'CROSSWORD', first: 'CROSS', second: 'WORD', tier: 2 },
  { word: 'CROSSBOW', first: 'CROSS', second: 'BOW', tier: 2 },
  { word: 'KEYCHAIN', first: 'KEY', second: 'CHAIN', tier: 2 },
  { word: 'LIFEGUARD', first: 'LIFE', second: 'GUARD', tier: 2 },
  { word: 'BODYGUARD', first: 'BODY', second: 'GUARD', tier: 2 },
  { word: 'HEADLIGHT', first: 'HEAD', second: 'LIGHT', tier: 2 },
  { word: 'FLASHLIGHT', first: 'FLASH', second: 'LIGHT', tier: 2 },
  { word: 'SPOTLIGHT', first: 'SPOT', second: 'LIGHT', tier: 2 },
  { word: 'STREETLIGHT', first: 'STREET', second: 'LIGHT', tier: 2 },
  { word: 'NIGHTLIGHT', first: 'NIGHT', second: 'LIGHT', tier: 2 },
  { word: 'HIGHWAY', first: 'HIGH', second: 'WAY', tier: 2 },
  { word: 'RAILWAY', first: 'RAIL', second: 'WAY', tier: 2 },
  { word: 'SUBWAY', first: 'SUB', second: 'WAY', tier: 2 },
  { word: 'DRIVEWAY', first: 'DRIVE', second: 'WAY', tier: 2 },
  { word: 'PATHWAY', first: 'PATH', second: 'WAY', tier: 2 },
  { word: 'BOOKCASE', first: 'BOOK', second: 'CASE', tier: 2 },
  { word: 'SUITCASE', first: 'SUIT', second: 'CASE', tier: 2 },
  { word: 'SHOWCASE', first: 'SHOW', second: 'CASE', tier: 2 },
  { word: 'BOOKMARK', first: 'BOOK', second: 'MARK', tier: 2 },
  { word: 'LANDMARK', first: 'LAND', second: 'MARK', tier: 2 },
  { word: 'BIRTHMARK', first: 'BIRTH', second: 'MARK', tier: 2 },
  { word: 'CHECKMARK', first: 'CHECK', second: 'MARK', tier: 2 },
  { word: 'TRADEMARK', first: 'TRADE', second: 'MARK', tier: 2 },
  { word: 'WATERMARK', first: 'WATER', second: 'MARK', tier: 2 },
  { word: 'SKYLINE', first: 'SKY', second: 'LINE', tier: 2 },
  { word: 'COASTLINE', first: 'COAST', second: 'LINE', tier: 2 },
  { word: 'DEADLINE', first: 'DEAD', second: 'LINE', tier: 2 },
  { word: 'PIPELINE', first: 'PIPE', second: 'LINE', tier: 2 },
  { word: 'CLOTHESLINE', first: 'CLOTHES', second: 'LINE', tier: 2 },
  { word: 'EARTHQUAKE', first: 'EARTH', second: 'QUAKE', tier: 2 },
  { word: 'NIGHTFALL', first: 'NIGHT', second: 'FALL', tier: 2 },
  { word: 'DOWNFALL', first: 'DOWN', second: 'FALL', tier: 2 },
  { word: 'PITFALL', first: 'PIT', second: 'FALL', tier: 2 },
  { word: 'WINDMILL', first: 'WIND', second: 'MILL', tier: 2 },
  { word: 'WATERMILL', first: 'WATER', second: 'MILL', tier: 2 },
  { word: 'SAWMILL', first: 'SAW', second: 'MILL', tier: 2 },
  { word: 'WINDPIPE', first: 'WIND', second: 'PIPE', tier: 2 },
  { word: 'BAGPIPE', first: 'BAG', second: 'PIPE', tier: 2 },
  { word: 'DOORBELL', first: 'DOOR', second: 'BELL', tier: 2 },
  { word: 'COWBELL', first: 'COW', second: 'BELL', tier: 2 },
  { word: 'BLUEBELL', first: 'BLUE', second: 'BELL', tier: 2 },
  { word: 'DUMBBELL', first: 'DUMB', second: 'BELL', tier: 2 },
  { word: 'HONEYMOON', first: 'HONEY', second: 'MOON', tier: 2 },
  { word: 'AFTERNOON', first: 'AFTER', second: 'NOON', tier: 2 },
  { word: 'MOONBEAM', first: 'MOON', second: 'BEAM', tier: 2 },
  { word: 'OVERNIGHT', first: 'OVER', second: 'NIGHT', tier: 2 },
  { word: 'GOODNIGHT', first: 'GOOD', second: 'NIGHT', tier: 2 },
  { word: 'DAYDREAM', first: 'DAY', second: 'DREAM', tier: 2 },
  // Tier 3 — rare.
  { word: 'BUMBLEBEE', first: 'BUMBLE', second: 'BEE', tier: 3 },
  { word: 'HONEYSUCKLE', first: 'HONEY', second: 'SUCKLE', tier: 3 },
  { word: 'DRAGONFLY', first: 'DRAGON', second: 'FLY', tier: 3 },
  { word: 'GRASSHOPPER', first: 'GRASS', second: 'HOPPER', tier: 3 },
  { word: 'BUTTERCUP', first: 'BUTTER', second: 'CUP', tier: 3 },
  { word: 'BLUEBERRY', first: 'BLUE', second: 'BERRY', tier: 3 },
  { word: 'STRAWBERRY', first: 'STRAW', second: 'BERRY', tier: 3 },
  { word: 'MOONSTONE', first: 'MOON', second: 'STONE', tier: 3 },
  { word: 'SUNSTONE', first: 'SUN', second: 'STONE', tier: 3 },
  { word: 'STARGAZER', first: 'STAR', second: 'GAZER', tier: 3 },
  { word: 'HUMMINGBIRD', first: 'HUMMING', second: 'BIRD', tier: 3 },
  { word: 'BLACKBIRD', first: 'BLACK', second: 'BIRD', tier: 3 },
  { word: 'THUNDERBOLT', first: 'THUNDER', second: 'BOLT', tier: 3 },
  { word: 'LIGHTHOUSE', first: 'LIGHT', second: 'HOUSE', tier: 3 },
  { word: 'GREENHOUSE', first: 'GREEN', second: 'HOUSE', tier: 3 },
  { word: 'CROSSROADS', first: 'CROSS', second: 'ROADS', tier: 3 },
  { word: 'UNDERGROUND', first: 'UNDER', second: 'GROUND', tier: 3 },
  { word: 'BACKGROUND', first: 'BACK', second: 'GROUND', tier: 3 },
  { word: 'FOOTBRIDGE', first: 'FOOT', second: 'BRIDGE', tier: 3 },
  { word: 'DRAWBRIDGE', first: 'DRAW', second: 'BRIDGE', tier: 3 },
  { word: 'WORDSMITH', first: 'WORD', second: 'SMITH', tier: 3 },
  { word: 'GOLDSMITH', first: 'GOLD', second: 'SMITH', tier: 3 },
  { word: 'SPACESHIP', first: 'SPACE', second: 'SHIP', tier: 3 },
  { word: 'FRIENDSHIP', first: 'FRIEND', second: 'SHIP', tier: 3 },
  { word: 'BUTTERSCOTCH', first: 'BUTTER', second: 'SCOTCH', tier: 3 },
  { word: 'HOPSCOTCH', first: 'HOP', second: 'SCOTCH', tier: 3 },
  { word: 'WATCHDOG', first: 'WATCH', second: 'DOG', tier: 3 },
  { word: 'SHEEPDOG', first: 'SHEEP', second: 'DOG', tier: 3 },
  { word: 'BULLFROG', first: 'BULL', second: 'FROG', tier: 3 },
  { word: 'LEAPFROG', first: 'LEAP', second: 'FROG', tier: 3 },
  { word: 'MOONWALK', first: 'MOON', second: 'WALK', tier: 3 },
  { word: 'BOARDWALK', first: 'BOARD', second: 'WALK', tier: 3 },
];

/** "FIRST|SECOND" (halves sorted) for every compound: the pair test. */
const PAIR_KEYS = new Set(
  COMPOUNDS.map((entry) => [entry.first, entry.second].sort().join('|')),
);

/** The compound two halves fuse into, or null when they fuse into nothing. */
export function fuseOf(first, second) {
  if (first === second) return null;
  const key = [first, second].sort().join('|');
  if (!PAIR_KEYS.has(key)) return null;
  return COMPOUNDS.find(
    (entry) => [entry.first, entry.second].sort().join('|') === key,
  ) || null;
}

/** All the pairs a hand of tiles hides: every two tiles that fuse into a word. */
export function pairsIn(tiles) {
  const found = [];
  for (let a = 0; a < tiles.length; a += 1) {
    for (let b = a + 1; b < tiles.length; b += 1) {
      const entry = fuseOf(tiles[a], tiles[b]);
      if (entry !== null) found.push({ first: a, second: b, entry });
    }
  }
  return found;
}

/** Every tile word in the dictionary (both halves of every compound). */
export function allHalves() {
  return [...new Set(COMPOUNDS.flatMap((entry) => [entry.first, entry.second]))];
}

/** How many words sit in each tier, as [tier 1, tier 2, tier 3]. */
export function tierCounts() {
  const counts = [0, 0, 0];
  for (const entry of COMPOUNDS) counts[entry.tier - 1] += 1;
  return counts;
}
