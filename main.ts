// A tiny program with exactly one job: hand over the perfect excuse for
// being late to work.
//
// Running it writes a single line of text to a file named entry.txt inside
// the directory pointed to by the MAKEFUN_OUTPUT_DIR environment variable
// (defaulting to /output when the variable is unset). It relies only on the
// Node.js standard library, so there is nothing to install.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

// The excuse is kept in two pieces and joined at run time; the halves meet
// right where the story turns, so the full line reads as one breath.
const excuse =
  "Sorry I'm late - my smart lock flagged me as an intruder " +
  "for trying to leave my own house before coffee.";

writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
console.log(`Excuse written to ${join(outputDir, "entry.txt")}`);
