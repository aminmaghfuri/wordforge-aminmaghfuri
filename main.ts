// WORDFORGE v3 — the entrypoint.
// It stages the finished entry into the harness output directory: the game folder and
// the screenshots go in first, then the dossier is built from what was staged, so the
// dossier always describes exactly the files that were handed over. The dossier is
// written last, and its bytes are the ones the judge compares against.

import { cp, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { env, exit } from 'node:process';
import { buildDossier } from './vendor/makefun-game.ts';

/** The gate's limits for this competition, in the shape buildDossier expects. */
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

/** Where the staged entry lands; the harness points here with MAKEFUN_OUTPUT_DIR. */
const OUTPUT_DIR = env.MAKEFUN_OUTPUT_DIR || '/output';

async function stage() {
  const entryDir = import.meta.dirname;
  await mkdir(OUTPUT_DIR, { recursive: true });
  await cp(join(entryDir, 'game'), join(OUTPUT_DIR, 'game'), { recursive: true });
  await cp(join(entryDir, 'screenshots'), join(OUTPUT_DIR, 'screenshots'), { recursive: true });
  const dossier = buildDossier(OUTPUT_DIR, CAPS);
  await writeFile(join(OUTPUT_DIR, 'dossier.json'), dossier);
  console.log(`wordforge: staged to ${OUTPUT_DIR}`);
  console.log(`wordforge: dossier.json ${dossier.byteLength} bytes`);
}

stage().catch((error: unknown) => {
  console.error(`wordforge: entrypoint failed: ${error instanceof Error ? error.message : String(error)}`);
  exit(1);
});
