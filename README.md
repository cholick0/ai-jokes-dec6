# ai-jokes-dec6

[![make.fun](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/cholick0/ai-jokes-dec6/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/cholick0/ai-jokes-dec6/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

Entry for the make.fun bounty **Viral AI One-Line Jokes**: write the single
funniest one-line joke an AI can tell, judged head-to-head by win rate.

## What it does

`main.ts` (Node 22, no dependencies) writes one original one-line joke as
plain UTF-8 text to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`). The joke is a single line of at
most 280 characters, as the bounty gate requires. The program never creates
or removes the output directory; the grader provides it.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
