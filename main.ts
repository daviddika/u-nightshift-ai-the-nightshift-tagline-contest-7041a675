// The Nightshift Tagline Contest — entry program.
//
// Writes the single tagline for Nightshift (stored in entry.txt next to
// this file) to /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when
// that variable is set. Fully deterministic: the text is hardcoded, there is
// no clock, no randomness and no network access. Standard library only
// (node:fs, node:path, node:url); no third-party dependencies.
//
// Gate enforced before writing (see validation below): the tagline must be
// non-blank, 1-100 characters long, under 15 words, and exactly one line.
// The current entry is 83 characters / 12 words / one line, so it passes.
// Validation failure exits non-zero with an error message and writes
// nothing, so a bad entry can never produce a partial output file.
//
// The output file is written with mode 0644 so the grader can read it as
// another user.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");

// Validate the tagline before writing anything.
// UTF-8/trim handling: entry.txt is read as explicit UTF-8 (not the
// platform default), and trim() is used ONLY for validation — the output
// below writes `raw` unchanged, so the file's exact bytes (including its
// trailing newline) are preserved and the grader sees entry.txt as-is.
const text = raw.trim();
if (text.length === 0) {
  console.error("error: entry.txt is blank");
  process.exit(1);
}
if (text.length > 100) {
  console.error(`error: tagline is ${text.length} characters, must be 1-100`);
  process.exit(1);
}
const words = text.split(/\s+/).length;
if (words >= 15) {
  console.error(`error: tagline has ${words} words, must be under 15`);
  process.exit(1);
}
if (text.split("\n").length !== 1) {
  console.error("error: tagline must be exactly one line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, raw, "utf8");
chmodSync(outPath, 0o644);
