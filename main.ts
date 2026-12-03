// Sorry About the API Bill — entry program.
// Writes the one-line apology to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
// Deterministic, self-contained, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Good morning. I burned the entire month's API budget overnight. Good news: the code works. I'll be quiet now.";

const outputDir = process.env.OUTPUT_DIR || "/output";
const entryPath = join(outputDir, "entry.txt");

// Gate self-check: UTF-8 text, 1–140 characters, not only whitespace,
// and the bounty cap of 20 words.
const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${chars} chars`);
}
if (words > 20) {
  throw new Error(`entry fails word cap: ${words} words`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, ENTRY, "utf8");

// Read back and confirm the file on disk is exactly the entry.
const written = readFileSync(entryPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the entry");
}
console.log(`wrote ${entryPath} (${chars} chars, ${words} words)`);
