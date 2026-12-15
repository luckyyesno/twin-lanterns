// Twin Lanterns — hand-in program (Node 22, standard library only).
// The game is game/index.html: six hand-drawn twin pictures (harbor dawn,
// night market, alpine cabin, desert oasis, cozy library, garden tea party)
// with 48 hidden differences, found-markers on both twins, a still-hidden
// counter, timer, combo scoring, hints and keyboard + mouse play, all offline.
// This program copies game/ and screenshots/ into the output directory and
// writes dossier.json with the vendored make.fun library, so the judge reads
// exactly the files that were play-tested and screenshotted.
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps for this bounty: at most 4 screenshots of 256 KiB each,
// the game tree bounded well above what one HTML file needs.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('Twin Lanterns handed in: game, screenshots, dossier.');
