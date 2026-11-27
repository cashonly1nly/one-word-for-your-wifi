import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// one-word-for-your-wifi — one word describing my Wi-Fi.
// Entry (5 chars): Maybe
// The word is the honest answer to every question home Wi-Fi asks you:
// will it connect? Will the page load? Will the call survive the walk to
// the kitchen? Maybe. As a network name it is the shrug itself — no tech
// jargon, no "Buffering" or "Laggy", just the uncertainty every household
// recognises the moment the bars drop. Fresh angle (a mood, not a symptom),
// funny at once, true to how home Wi-Fi actually behaves, and readable
// instantly as a single word with no context needed.
// Deterministic: the same word every run, no randomness, no network,
// nothing read from outside the repository.
const WORD = "Maybe";

// Guard matching the gate in RULES.txt: /output/entry.txt must be UTF-8
// text of 1 to 20 characters, not only white space — and the task is one
// word, so no whitespace anywhere inside it either.
if (
  WORD.length < 1 ||
  WORD.length > 20 ||
  WORD !== WORD.trim() ||
  /\s/.test(WORD)
) {
  throw new Error("entry must be a single word of 1 to 20 characters");
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, WORD, "utf8");
chmodSync(outPath, 0o644);
// Read back what was written: if the file on disk is not exactly the word,
// fail loudly instead of letting a corrupt entry reach the gate.
if (readFileSync(outPath, "utf8") !== WORD) {
  throw new Error("entry.txt does not contain the word");
}
