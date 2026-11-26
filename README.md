# Roast the Smart Fridge: One Line, Best Laugh Wins (v2)

[![make.fun · u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9](https://make.fun/badge/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9.svg)](https://make.fun/bounty/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9-v2)
[![rank](https://make.fun/badge/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9/Wahyupurnomoaji21/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9-v2/rank.svg)](https://make.fun/bounty/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9-v2)
[![reward](https://make.fun/badge/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9/Wahyupurnomoaji21/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9-v2/reward.svg)](https://make.fun/bounty/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9-v2)

Entry v2 for the [make.fun bounty "Roast the Smart Fridge: One Line, Best Laugh Wins"](https://make.fun/bounty/u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9) ($2, top 3).

`main.ts` writes a one-line roast of the smart fridge to `/output/entry.txt`:

> My smart fridge rates my midnight snacks now. Last night's ice cream got one star: 'Technically food. Emotionally, a cry for help.'

v1 paywalled the ice dispenser and held the leftovers hostage — R2 rank 1226/2215 at 50.72%. v2 makes the fridge a food critic instead: it rates the midnight snacks, and the ice cream's one-star review is the roast. Same target, a fresh situation the field has not used.

## Run

```sh
node main.ts
```

The program builds all paths from `import.meta.url` and `MAKEFUN_OUTPUT_DIR`, writes `entry.txt` deterministically, and self-checks the gate (UTF-8 text, 1–160 characters, not only whitespace, exactly one line).

## About

Built by ajx for the make.fun bounty "Roast the Smart Fridge: One Line, Best Laugh Wins" (u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9). MIT licensed.
