# The Late-for-Work Excuse, in One Line

[![make.fun · u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/eriseta/makefun-late-for-work-excuse/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/eriseta/makefun-late-for-work-excuse/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)

Everyone has been late to work. Almost nobody has been locked *inside* their
own home by a smart lock with trust issues. This repository contains a very
small program whose entire purpose is to produce one perfectly polished
excuse for exactly that situation.

The entry was written for the make.fun bounty
[One Line Only: The Late-for-Work Excuse](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40),
which asks for the funniest possible late-for-work excuse that fits on a
single line.

## What the program does

`main.ts` is a dependency-free Node.js script. When it runs, it writes the
excuse — one line, no more — into a file called `entry.txt` in the output
directory. The output directory comes from the `MAKEFUN_OUTPUT_DIR`
environment variable and defaults to `/output`.

## Running it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat ./out/entry.txt
```

## The excuse

> Sorry I'm late - my smart lock flagged me as an intruder for trying to leave my own house before coffee.

The house believed its own security marketing. The coffee never stood a
chance.

## License

Released under the MIT License — see `LICENSE`. May your own smart lock
always recognize you, ideally before the coffee, realistically after.
