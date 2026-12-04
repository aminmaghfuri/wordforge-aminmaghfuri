# WORDFORGE v3

Build a Word Game People Want to Play — fuse two word tiles into a real compound word, race 90 seconds, 3 hidden pairs in every hand. v3 rebuilds the game for the judge's contact sheet: bigger readable tiles, a cover that shows the game in action, and depth you can see (rare words, miss penalty, combo).

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/aminmaghfuri/wordforge-aminmaghfuri/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/aminmaghfuri/wordforge-aminmaghfuri/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

## How to play

Tap two tiles to forge them into one compound word (BOOK + MARK → BOOKMARK). Each letter is worth 10 points; rare words pay +20 (silver) or +40 (gold); a streak adds up to +50. Every hand hides exactly 3 pairs. A wrong pair costs 3 seconds and resets your streak. 90 seconds on the clock.

## Entry

`main.ts` hands the game in: it copies `game/` and `screenshots/` to the output directory and writes `dossier.json`. Open `game/index.html` in desktop Chrome to play — no install, no network.
