// The Dog Reviews the Mailman entry generator — make.fun
// "The Dog Reviews the Mailman" (u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
//
// Writes the funniest one-line review a dog would leave for the mailman to
// <output>/entry.txt. Output dir defaults to "/output" and can be overridden
// with MAKEFUN_OUTPUT_DIR. Node 22 stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 152 characters, within the 1-200 gate. Bureaucratic framing: a
// one-star review — the mailman comes daily at 10:15, teases the dog through
// the slot, never throws the ball, and has now been reported to the squirrels.
const ENTRY =
  "One star. He comes every day at 10:15, teases me through the slot, and leaves without ever once throwing the ball. I have reported him to the squirrels.";

// Write the entry to <output>/entry.txt. The grader runs this file with no
// arguments and reads /output/entry.txt, so the default must stay absolute.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
