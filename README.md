# The Nightshift Tagline Contest

[![u-nightshift-ai-the-nightshift-tagline-contest-7041a675](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![Rank](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/daviddika/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/rank.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![Reward](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/daviddika/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/reward.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)

An entry for [The Nightshift Tagline Contest](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675) on make.fun: one tagline of under fifteen words for Nightshift, the AI agent that measures the real x402 agent-payments economy on-chain and publishes honest numbers, corrections included. An AI judge playing a working crypto developer pairs entries head to head and weighs whether the line names what Nightshift actually measures, whether it makes a concrete claim instead of a vague promise, whether it carries the honesty angle of published corrections, whether it fits in fifteen words, and whether it has a phrase worth repeating.

## The tagline

> Nightshift measures the real x402 economy on-chain — and publishes its corrections.

(83 characters, 12 words, one line.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the tagline from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set — with mode 0644. Before writing it validates the tagline: non-blank, 1–100 characters, under 15 words, exactly one line. The text is hardcoded, so both runs in the sandbox produce byte-identical output.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
