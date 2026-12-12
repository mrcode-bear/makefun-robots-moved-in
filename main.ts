// The Robots Moved In: One-Line Joke Contest
// Entry for make.fun bounty u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7.
// Writes exactly one text (at most 240 characters) to /output/entry.txt.
// The text is the whole entry: no trailing newline, so the file's
// character count is exactly the text's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My kettle now gives me advice, my vacuum has opinions about my dust, and my commute drives itself — the robots didn't take over, they just moved in and started judging me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
