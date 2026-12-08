// bold-line-crypto-ai-757d1e0e: One Bold Line — Crypto and AI Predictions for 2027.
// This program writes one line to /output/entry.txt, where the gate
// reads it. The line is a bold, checkable prediction for 2027: an AI
// agent moving a billion dollars of crypto in one trade no human
// approved, and regulators spending the rest of the year arguing
// over who to fine.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The line: a concrete outcome, not a slogan. It names the actor (an AI
// agent), the amount ($1 billion), the event (a single crypto trade no
// human approved), and the consequence (regulators arguing over who to
// fine for the rest of the year). Bold enough to surprise, specific
// enough to check in December 2027, and it connects crypto and AI in
// the one mechanism where they compound fastest: autonomous agents
// moving real money while the law catches up.
const LINE =
  'In 2027, an AI agent will move $1 billion of crypto in a single trade no human approved — and regulators will spend the rest of the year arguing over who to fine.';

if (LINE.length < 1 || LINE.length > 200 || !LINE.trim() || LINE.includes('\n')) {
  console.error('entry must be one line of 1-200 characters of non-whitespace text');
  process.exit(1);
}

// No trailing newline: the file is exactly the one line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
