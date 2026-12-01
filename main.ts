// Funniest One-Line Programmer Horoscope — make.fun
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic: no clock, no randomness, no network, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Scorpio: the stars say today is perfect for a clean deploy — which is how you know the stars have never shipped to production.";

// Deterministic guard: the sealed gate requires UTF-8 text of 1-159
// characters, not only whitespace, on exactly one line. Fail loudly
// instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`horoscope must be 1-159 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("horoscope must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("horoscope must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
