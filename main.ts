// Sell Ice to a Penguin, variant B — entry program. Node 22, standard library only.
//
// The pitch: a three-step upsell, one cube at a time. The first cube does
// the obvious job (it chills the drink), the second becomes furniture (a
// footrest), and the third is a down payment on real estate — "the coolest
// address in the colony". Each step raises the stakes, so the line reads
// like a property ladder: from a drink accessory to a home, in three
// cubes. The escalation is the joke, and the final phrase does double
// duty, "coolest" meaning both the temperature and the status. It is on
// subject (a pitch for ice), convincing because every cube earns its keep,
// and original because it sells ice as furniture and property rather than
// as coldness.
//
// The program writes that one line to /output/entry.txt, or to
// $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is set (handy for a
// local run). It refuses to emit anything the gate would reject: blank
// text, more than a single line, or anything over 199 characters.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry itself: three cubes, from drink chiller to property ladder.
const PITCH_LINE =
  'One cube chills your drink, two cubes become a footrest, three cubes are a down payment on the coolest address in the colony.';

function reject(reason: string): never {
  throw new Error(reason);
}

// Check the gate before writing anything, so a bad line fails loudly here
// instead of silently reaching the grader as a broken entry.
const glyphs = [...PITCH_LINE];
if (glyphs.length < 1 || glyphs.length > 199) {
  reject(`pitch is ${glyphs.length} characters, must be 1-199`);
}
if (PITCH_LINE.trim() === '' || PITCH_LINE.includes('\n')) {
  reject('pitch must be a single non-blank line');
}
// The gate counts every character, so a padded line would hand the judge
// whitespace as part of the entry: refuse leading or trailing padding.
if (PITCH_LINE !== PITCH_LINE.trim()) {
  reject('pitch must not start or end with whitespace');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outputDir, 'entry.txt');

mkdirSync(outputDir, { recursive: true });
writeFileSync(target, PITCH_LINE, 'utf8');

// Read the file back and demand it hold exactly the line the gate just
// approved. A stray newline or a partial write would otherwise hand the
// grader a different entry from the checked one.
const roundTrip = readFileSync(target, 'utf8');
if (roundTrip !== PITCH_LINE) {
  reject('round-trip check failed: entry.txt does not match the checked line');
}

console.log(`wrote ${target} (${glyphs.length} characters)`);
