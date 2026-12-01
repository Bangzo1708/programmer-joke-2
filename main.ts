// The One-Liner Room: Funniest Programmer Joke — round 2 entry.
// Writes the chosen one-liner to /output/entry.txt.
// Deterministic: no network, no randomness, no clock, no environment input.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The joke: setup hides the twist, punchline lands on the last words.
const JOKE =
  "I fixed the bug by deleting the feature. The client said the app has never run faster.";

// Gate check: the entry must be 1-140 characters of non-whitespace text.
// Fail loudly here instead of shipping an invalid entry to the judge.
if (JOKE.length < 1 || JOKE.length > 140 || JOKE.trim().length === 0) {
  throw new Error(`JOKE must be 1-140 characters, got ${JOKE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
// The grader collects outputs as another user, so the file must be world-readable.
chmodSync("/output/entry.txt", 0o644);
