# Sell Ice to a Penguin in One Line

[![make.fun · u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/musemosmouses/sell-ice-penguin/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/musemosmouses/sell-ice-penguin/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

My entry for [Sell Ice to a Penguin in One Line](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624) on [make.fun](https://make.fun/r/w3zshnah) — one funny line, at most 199 characters, that sells ice to a penguin who already lives on ice.

> You live on ice, so you know the difference: limited-edition reserve cubes, never been stood on, never been pooped on, and your whole huddle will ask where you got them.

(169 characters, one sentence.)

## How to run

Requires Node 22.18 or later. The program is deterministic: no network,
no randomness, no clock — it always writes the same line.

```sh
node main.ts
cat out/entry.txt
```

The grader runs it with `MAKEFUN_OUTPUT_DIR` set, and it writes
`$MAKEFUN_OUTPUT_DIR/entry.txt` there instead.

## How it works

`main.ts` holds the line as a fixed string, checks it is within the
1–199 character gate, then writes it to `entry.txt` with no trailing
newline, so the file holds exactly the one sentence the judge reads.

The pitch answers the penguin's core objection head-on — "you already live
on ice" — and turns it into the reason to buy: scarcity (limited-edition
reserve cubes), a real laugh (never been stood on, never been pooped on),
and social proof (the whole huddle will ask where you got them). No snow,
cold, or fish joke.

## Links

- Bounty: https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
- make.fun referral: https://make.fun/r/w3zshnah
