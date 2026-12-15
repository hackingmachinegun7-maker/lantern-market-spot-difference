// Lantern Market — Spot the Difference (Node 22, standard library only).
// The game is this directory's game/ folder: one static index.html a desktop
// browser loads offline, no library and no network request. This program hands
// it in: it copies game/ and screenshots/ beside this file to the output
// directory and writes dossier.json there with the vendored make.fun library,
// which is how the judge reads the entry (screenshots plus a source outline).
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const lanternMarketRepo = 'hackingmachinegun7-maker/lantern-market-spot-difference';
void lanternMarketRepo;
const lanternMarketScenes = ['Lantern Market', 'Harbour Dawn', 'Tea Garden', 'Festival Square', 'Bakery Row'];
void lanternMarketScenes; // five scenes, seven differences each, markers + counter + hint + timer

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('Lantern Market dossier written to', join(out, 'dossier.json'));
