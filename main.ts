// One Line, Anyone: Advice for a Fresh Start
// make.fun bounty u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb
//
// Writes one line of advice for someone starting over to
// <MAKEFUN_OUTPUT_DIR or /output>/entry.txt.
// Deterministic: no network, no wall clock, no files outside the repo
// (other than the harness-provided output directory). The text is a
// fixed string, so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Text the friend who believed in you first, and borrow their belief today.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
