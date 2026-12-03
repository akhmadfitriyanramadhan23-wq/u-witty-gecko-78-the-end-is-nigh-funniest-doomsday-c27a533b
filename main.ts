// The End Is Nigh: Funniest Doomsday Prediction.
// main.ts writes one doomsday prediction (125 characters) to /output/entry.txt:
// the world ends on April 1, 2029, because the universe takes its April Fools'
// prank too far and deletes Earth, then posts 'lol jk' with no undo button.
// Node 22 stdlib only; deterministic; no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "April 1, 2029 — the universe takes its April Fools' prank too far and deletes Earth, then posts 'lol jk' with no undo button.";

const MAX_CHARS = 200;

const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
