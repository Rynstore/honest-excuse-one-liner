// The Honest Excuse
// make.fun entry (Node 22, standard library only).
// The program writes one line to /output/entry.txt: the excuse given to a
// boss for missing a deadline — too honest to be safe, but with a remedy
// attached so it might actually get the speaker off the hook.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse, assembled from its beats so the joke lands in order:
// the confession that reverses the usual status update, the recognisable
// working week behind it, then the honest progress and the fix.
const BEATS = [
  "Honestly? I kept saying 'nearly done' when I was only nearly started",
  'I spent the week answering messages about the work instead of doing it',
  "It's genuinely half-finished now, and you'll have it tonight, no status meeting required",
];

function buildExcuse(beats: string[]): string {
  const [confession, week, remedy] = beats;
  return `${confession} — ${week}. ${remedy}.`;
}

function checkGate(text: string): void {
  // Competition gate: 1-280 characters, not only whitespace, one line.
  if (text.length < 1 || text.length > 280 || text.trim().length === 0) {
    throw new Error(`Excuse must be 1-280 characters, got ${text.length}.`);
  }
  if (text.includes('\n')) {
    throw new Error('Excuse must be a single line.');
  }
  // Revision after kit check: the remedy is what saves the speaker, so
  // fail loudly if an edit ever drops the concrete delivery promise.
  if (!text.includes("you'll have it tonight")) {
    throw new Error('Excuse must keep its concrete remedy: delivery tonight.');
  }
}

const excuse = buildExcuse(BEATS);
checkGate(excuse);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, excuse, 'utf8');
console.log(`Wrote ${excuse.length}-character excuse to ${target}`);
console.log(`Gate: ${excuse.length} chars, single line, within the 1-280 limit.`);
