// One Line, Anyone: Advice for a Fresh Start
// make.fun bounty u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb
//
// Writes one line of advice for someone starting over to
// <MAKEFUN_OUTPUT_DIR or /output>/entry.txt.
// Deterministic: no network, no wall clock, no files outside the repo
// (other than the harness-provided output directory). The text is a
// fixed string, so every run produces byte-identical output.
//
// Why this line works: a fresh start rarely fails for lack of a plan —
// it fails for lack of belief. The advice does not ask the reader to
// manufacture confidence from nothing; it points them at belief that
// already exists (a friend who believed in them first) and borrows it
// for today, one text message at a time.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Text the friend who believed in you first, and borrow their belief today.";

// The competition gate: an entry must be 1–120 characters and not
// whitespace only. Fail loudly here instead of shipping an entry the
// grader would reject, so a bad edit can never silently become output.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(
    `entry must be 1-120 non-blank characters, got ${LINE.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
