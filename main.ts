// Wordforge hand-in (Node 22, standard library only): the game is this
// directory's game/ folder — plain static files a desktop browser loads
// offline — plus screenshots/ of the game in play. The program copies both
// to /output and writes /output/dossier.json with the vendored make.fun
// dossier library. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { closeSync, lstatSync, openSync, readdirSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import {
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  INDEX_HTML_MAX_BYTES,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(refusalReport(out, caps, err));
  process.exitCode = 1;
}

/**
 * A short report of every refusal buildDossier would make, one line each:
 * game/ caps (files, bytes, path length, index.html) and screenshots/ rules
 * (count, size, PNG/JPEG magic, name pattern). Diagnostic only — the gate
 * itself runs buildDossier and stops at the first refusal.
 */
function refusalReport(dir: string, caps: DossierCaps, err: Error): string {
  const lines: string[] = [];
  const fmt = (v: number): string => v.toLocaleString('en-US');
  const gameDir = join(dir, 'game');
  let entries = 0;
  let bytes = 0;
  let indexBytes = -1;
  const stack = [gameDir];
  while (stack.length > 0) {
    const cur = stack.pop()!;
    for (const e of readdirSync(cur, { withFileTypes: true })) {
      entries++;
      const p = join(cur, e.name);
      const rel = p.slice(gameDir.length + 1);
      if (Buffer.byteLength(rel) > GAME_PATH_MAX_BYTES) {
        lines.push(`dossier cap: game/${rel} is a path of ${fmt(Buffer.byteLength(rel))} bytes (max ${fmt(GAME_PATH_MAX_BYTES)})`);
      }
      if (e.isDirectory()) stack.push(p);
      else if (e.isFile()) {
        const size = lstatSync(p).size;
        bytes += size;
        if (rel === 'index.html') indexBytes = size;
      } else {
        lines.push(`dossier: game/${rel} is a symbolic link or special file`);
      }
    }
  }
  if (entries > caps.game_max_files) lines.push(`dossier cap: game/ has ${fmt(entries)} files and directories (max ${fmt(caps.game_max_files)})`);
  if (bytes > caps.game_max_bytes) lines.push(`dossier cap: game/ files come to ${fmt(bytes)} bytes (max ${fmt(caps.game_max_bytes)})`);
  if (indexBytes === -1) lines.push('dossier: game/index.html is missing');
  else if (indexBytes > INDEX_HTML_MAX_BYTES) lines.push(`dossier cap: game/index.html is ${fmt(indexBytes)} bytes (max ${fmt(INDEX_HTML_MAX_BYTES)})`);

  const shotsDir = join(dir, 'screenshots');
  const maxShots = Math.min(caps.screenshots?.max ?? DOSSIER_MAX_IMAGES, DOSSIER_MAX_IMAGES);
  const maxShotBytes = Math.min(caps.screenshots?.max_bytes ?? DOSSIER_MAX_BYTES, DOSSIER_MAX_BYTES);
  let shots: string[] = [];
  try {
    shots = readdirSync(shotsDir, { withFileTypes: true })
      .filter((e) => e.isFile() && !e.name.startsWith('.'))
      .map((e) => e.name)
      .sort();
  } catch {
    lines.push('dossier: screenshots/ is missing or not a directory');
  }
  if (shots.length === 0) lines.push('dossier: screenshots/ holds no image');
  if (shots.length > maxShots) lines.push(`dossier cap: screenshots/ has ${fmt(shots.length)} files (max ${fmt(maxShots)})`);
  const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  for (const name of shots) {
    if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) {
      lines.push(`dossier: screenshots/${name}: a name is letters, digits and . _ -, 1 to 128 characters, not starting with . or -`);
    }
    const p = join(shotsDir, name);
    const size = lstatSync(p).size;
    if (size > maxShotBytes) lines.push(`dossier cap: screenshots/${name} is ${fmt(size)} bytes (max ${fmt(maxShotBytes)})`);
    const head = Buffer.alloc(8);
    const fd = openSync(p, 'r');
    try {
      readSync(fd, head, 0, 8, 0);
    } finally {
      closeSync(fd);
    }
    if (!head.equals(pngMagic) && !(head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff)) {
      lines.push(`dossier: screenshots/${name} is neither a PNG nor a JPEG`);
    }
  }

  if (lines.length === 0) return `main.ts: no dossier.json written: ${err.message}`;
  return [
    `main.ts: no dossier.json written: buildDossier refuses this entry (${lines.length} reason${lines.length === 1 ? '' : 's'}):`,
    ...lines.map((line) => `  ${line}`),
    `(buildDossier stopped at the first it met: ${err.message})`,
  ].join('\n');
}
