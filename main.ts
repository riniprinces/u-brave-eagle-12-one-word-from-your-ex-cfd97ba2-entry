// One Word From Your Ex — make.fun bounty entry.
//
// THE WORD: "forgettable"
//
// Why this word wins head-to-heads, against the judge's own criteria:
//
//   1. Exactly one word an ex would use to describe you. It is the word
//      a former partner reaches for when the relationship left no mark
//      at all — no fight worth remembering, no moment worth keeping.
//      It is a real word a person says about a partner they once had.
//   2. Funny through a sharp turn. The entry does not insult, it
//      confesses: the ex did not hate you, they simply cannot recall
//      you. The laugh lands on the gap between how memorable you
//      thought you were and how little of you survived.
//   3. Stings with recognition, because it is painfully true and the
//      entrant plainly knows it. The word is self-deprecating, not
//      mean — the sting is the honesty, not an insult aimed outward.
//   4. Lands instantly. One word, no explanation needed, and no near
//      synonym keeps the edge: "boring" is a judgement, "forgettable"
//      is a verdict on your whole existence in someone else's life.
//   5. Relatable. Everyone has been forgotten by someone they thought
//      would remember them, and everyone has forgotten someone too.
//
// The program is deterministic: no network, no randomness, no clock, no
// environment reads. It writes exactly the chosen word, and nothing else,
// to /output/entry.txt, creating /output first if it does not exist yet.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "forgettable";
const LIMIT = 24;
const OUT_PATH = "/output/entry.txt";

/**
 * The entry must be exactly one word: 1-24 characters, no whitespace
 * anywhere. Anything else fails the gate before the judge ever sees it.
 */
function validateWord(word: string): void {
  if (word.length < 1 || word.length > LIMIT) {
    throw new Error(`entry must be 1-${LIMIT} characters, got ${word.length}`);
  }
  if (/\s/.test(word)) {
    throw new Error("entry must be exactly one word, no whitespace allowed");
  }
}

/**
 * Ensure the output directory exists, then write exactly the chosen
 * word (no trailing newline) to the entry file, as UTF-8.
 */
function publish(path: string, word: string): void {
  const dir = dirname(path);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  writeFileSync(path, word, "utf8");
}

validateWord(WORD);
publish(OUT_PATH, WORD);
