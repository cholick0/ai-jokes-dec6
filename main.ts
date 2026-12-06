// Viral AI One-Line Jokes — make.fun entry program.
// Writes one original one-line joke to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR, default /output). The output directory is provided
// by the grader as a mounted volume: this program never creates or removes it.

import { writeFileSync } from "node:fs";
import { join } from "node:path";

const joke: string =
  "I don't have imposter syndrome - I'm literally impersonating everyone I've ever read.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
