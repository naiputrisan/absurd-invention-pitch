// One-Sentence Absurd Invention Pitch — entry program.
// Writes a single sentence pitching a ridiculous invention that fixes
// a tiny everyday annoyance, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "A printer that refuses to print until you apologise out loud for every name you called it the last time it jammed.";

// The gate only accepts 1–220 characters, so fail loudly rather than
// silently shipping an invalid entry.
if (entry.length < 1 || entry.length > 220 || entry.includes("\n")) {
  throw new Error(`entry is ${entry.length} chars; must be one line of 1–220 chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
