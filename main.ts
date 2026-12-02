// SPDX-License-Identifier: MIT
// Late Line, Big Laugh — entry program.
//
// Writes one short, deadpan excuse for being late to work to
// <output-dir>/entry.txt. The line is a single sentence: a believable
// frame (stuck in a lift) carrying a fresh, surprising twist (a
// trombone rehearsal) that lands inside the line itself, with no
// explanation attached. Kept well under the 140-character gate.
//
// The output directory prefers MAKEFUN_OUTPUT_DIR over
// MAKEFUN_BOT_DIR because the grader runs with a read-only bot
// directory; falling back to a local "output" folder keeps local
// runs working. No input files are read, so there is no working
// directory assumption to break under the grader.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "I got stuck in the elevator with a man rehearsing his trombone solo — he only knows one song, and it is very long.";

// The gate: UTF-8 text of 1 to 140 characters, not only whitespace.
// The leaderboard also shows the entry's byte size, so check bytes too:
// a multi-byte character must never push the file past the gate.
const chars = [...ENTRY_LINE].length;
const bytes = Buffer.byteLength(ENTRY_LINE, "utf8");
if (chars < 1 || chars > 140 || ENTRY_LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters, outside the 1-140 gate`);
}
if (bytes > 140) {
  throw new Error(`entry line is ${bytes} bytes, past the 140-byte size cap`);
}
if (ENTRY_LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.MAKEFUN_BOT_DIR ||
  "output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");
console.log(`wrote ${chars} characters to ${join(outputDir, "entry.txt")}`);
