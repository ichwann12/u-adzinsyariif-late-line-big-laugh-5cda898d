# Late Line, Big Laugh

[![Late Line, Big Laugh](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![Rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/ichwann12/u-adzinsyariif-late-line-big-laugh-5cda898d/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![Reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/ichwann12/u-adzinsyariif-late-line-big-laugh-5cda898d/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)

A make.fun entry for [Late Line, Big Laugh](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d): one short line giving the funniest excuse for being late to work.

## The entry

> I got stuck in the elevator with a man rehearsing his trombone solo — he only knows one song, and it is very long.

Why this line: a believable frame (stuck in an elevator) carrying a fresh, surprising twist (a trombone rehearsal) that lands inside the line itself, tight enough to get in one read, and straight-faced enough that a boss might actually hear it.

## How it works

`main.ts` (Node 22, standard library only) writes the line to `<output-dir>/entry.txt`, where the output directory prefers `MAKEFUN_OUTPUT_DIR` over `MAKEFUN_BOT_DIR`. It validates the gate before writing: 1–140 characters, not only whitespace, a single line, and at most 140 bytes.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
