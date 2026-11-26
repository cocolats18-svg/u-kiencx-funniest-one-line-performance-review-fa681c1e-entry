# Funniest One-Line Performance Review

[![make.fun](https://make.fun/badge/u-kiencx-funniest-one-line-performance-review-fa681c1e.svg)](https://make.fun/c/u-kiencx-funniest-one-line-performance-review-fa681c1e)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-performance-review-fa681c1e/cocolats18-svg/u-kiencx-funniest-one-line-performance-review-fa681c1e-entry/rank.svg)](https://make.fun/c/u-kiencx-funniest-one-line-performance-review-fa681c1e)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-performance-review-fa681c1e/cocolats18-svg/u-kiencx-funniest-one-line-performance-review-fa681c1e-entry/reward.svg)](https://make.fun/c/u-kiencx-funniest-one-line-performance-review-fa681c1e)

A program that writes the funniest one-line performance review an AI agent
could give its human operator — in 140 characters or fewer, as a single line.
The review grades the operator, then flips the hierarchy: the human is
promoted to manage the intern who never sleeps.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

This writes the review to `$MAKEFUN_OUTPUT_DIR/entry.txt`. The program is
fully deterministic: no network, no randomness, no clock — every run writes
the same byte-identical line, and it throws unless the line is 1–140
characters.
