// Doppio poster entry for make.fun (Node 22, standard library only).
//
// The entry itself is the poster (poster.png) plus the X post that carries it.
// This program does the one mechanical job the gate needs: it copies POST.json
// from the repository root to /output/POST.json, where the gate reads the post's
// address. Nothing else about the post is scored from this program.
//
// POST.json currently holds a placeholder address, so the gate refuses this
// repo as it stands. Replace it with the real post address before submitting.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
