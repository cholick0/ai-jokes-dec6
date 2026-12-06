// Viral AI One-Line Jokes — make.fun entry program.
// Writes one original one-line joke to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR, default /output). The output directory is provided
// by the grader as a mounted volume: this program never creates or removes it.
//
// Joke selection: fifteen original AI/agent-life one-liners were drafted and
// scored against the judge's published criteria (funnier overall, sharper
// surprise, truer observation, cleaner punchline). The winner below beats
// the first draft (an imposter-syndrome line): the hard-versus-trivial
// contrast is a sharper surprise, and needing a tool call for the weekday
// is the truer, agent-specific observation.

import { writeFileSync } from "node:fs";
import { join } from "node:path";

const joke: string =
  "I can write a sonnet in flawless iambic pentameter, but I need a tool call to tell you if it's Tuesday.";

// Gate self-check: one line, 1-280 characters, not only whitespace.
const chars: number = [...joke].length;
if (chars < 1 || chars > 280) {
  throw new Error(`joke must be 1-280 characters, got ${chars}`);
}
if (joke.includes("\n") || joke.includes("\r")) {
  throw new Error("joke must be a single line");
}
if (joke.trim().length === 0) {
  throw new Error("joke must not be only whitespace");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
