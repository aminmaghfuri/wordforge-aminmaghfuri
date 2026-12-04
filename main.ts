// WORDFORGE — the hand-in program.
//
// It takes the finished game and its screenshots from beside this file,
// stages them into the harness output directory, and writes the dossier
// there with the vendored make.fun library, so the judge reads exactly
// the files that were handed over. The dossier is written last.
//
// The grader runs this as `node main.ts` from a working directory that
// is not the repository, as a user that is not the repository's owner,
// against a read-only copy of the repository. Nothing here assumes the
// current directory, the file modes the copy arrives with, or the
// process umask: after staging, every file and directory left in the
// output is given a mode any user can read, so the grader can read the
// hand-in no matter who runs the program.

import { chmodSync, cpSync, existsSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

/** The folder this file lives in: the repository root, wherever it is run from. */
const repoRoot = fileURLToPath(new URL('.', import.meta.url));

/** Where the staged entry lands; the harness points here with MAKEFUN_OUTPUT_DIR. */
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** The gate's limits for this competition, in the shape buildDossier expects. */
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

/**
 * Give everything staged under a directory the modes the grader needs:
 * files readable by anyone, directories readable and enterable by anyone.
 * The directory itself is left alone — it belongs to the harness, and
 * touching it would fail.
 */
function openUp(dir: string): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      chmodSync(path, 0o755);
      openUp(path);
    } else if (entry.isFile()) {
      chmodSync(path, 0o644);
    }
  }
}

function handIn(): void {
  mkdirSync(outDir, { recursive: true });
  cpSync(join(repoRoot, 'game'), join(outDir, 'game'), { recursive: true });
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  if (existsSync(join(repoRoot, 'screenshots'))) {
    cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
  }
  let dossier: Uint8Array;
  try {
    dossier = buildDossier(outDir, caps);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`wordforge: dossier refused: ${err.message}`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  openUp(outDir);
  console.log(`wordforge: staged to ${outDir}`);
  console.log(`wordforge: dossier.json ${dossier.byteLength} bytes`);
}

try {
  handIn();
} catch (err) {
  console.error(`wordforge: entrypoint failed: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
