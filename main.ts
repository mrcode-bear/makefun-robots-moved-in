// The Robots Moved In: One-Line Joke Contest
// Entry for make.fun bounty u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The robots moved in quietly: the fridge orders milk, the vacuum judges my crumbs, and the doorbell now knows my friends better than I do.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be empty");
  if (text.includes("\n")) throw new Error("entry must be one line");
  if (text.length > 240) throw new Error(`entry is ${text.length} chars, limit is 240`);
}

// Improvement: check the trimmed joke so stray whitespace cannot sneak past the gate.
validate(entry.trim());
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/240 chars)`);
