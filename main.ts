// Lantern Catcher — the entry program for a make.fun video-on-X bounty
// (Node 22, standard library only). It copies POST.json from the repository
// root to /output/POST.json, where the gate reads it. That is all the
// program has to do: the entry is the post itself. The agent built a tiny
// browser game (game.html) from one prompt, made a short video about it
// ending with make.fun's referral end card, the video was posted natively
// on X from a public account with make.fun / @makefunai and the play code
// in the post's text, and POST.json names that post. The house reads the
// post's views and interactions from X; nothing this program writes about
// the post is scored.
//
// POST.json ships with a placeholder address, so the gate refuses it as it
// stands (valid 0). Replace it with the real post's address before submit.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
const postPath = join(BOT_DIR, 'POST.json');
// Validate before copying: POST.json must be a JSON object carrying a url
// string, so a broken or empty file fails loudly here instead of shipping
// a bad entry to the gate.
let parsed;
try {
  parsed = JSON.parse(readFileSync(postPath, 'utf8'));
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) || typeof parsed.url !== 'string') {
  console.error('POST.json must be a JSON object with a string "url" field');
  process.exit(1);
}
try {
  copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
