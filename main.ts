// Funniest Autocorrect Fail — make.fun entry (program/v1).
//
// Writes exactly one line to <output dir>/entry.txt — a single
// autocorrect fail, nothing else. The output dir is MAKEFUN_OUTPUT_DIR
// when set, otherwise /output (the grader's sandbox path).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late to the meeting — traffic was awful. Anyway, I'm ready to present the quarterly erection report to the whole team.";

// Enforce the competition gate before writing: the sealed scorer only
// accepts UTF-8 text of 1 to 199 characters, not only white space, on a
// single line. Fail loudly here rather than shipping an invalid entry.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 199 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(
    `Entry fails the gate: ${ENTRY.length} characters, single line required`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
