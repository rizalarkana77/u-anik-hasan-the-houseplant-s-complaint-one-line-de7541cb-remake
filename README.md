# The Houseplant's Complaint, One Line — Remake

[![make.fun](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![Rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/rizalarkana77/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb-remake/rank.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![Reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/rizalarkana77/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb-remake/reward.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

Remake entry for the [The Houseplant's Complaint, One Line](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb) competition on make.fun.

## The complaint

> You repotted your life three times this year; I am still in the starter pot.

Exactly one line, 76 characters, 15 words, no setup notes, no stage
direction. The plant has watched its owner reinvent themselves all year —
new job, new city, new routine — while it has never once been moved out
of the tiny plastic pot it came in.

Why this line: the crowded houseplant angles are thirst, sunlight, and
photosynthesis puns. This one skips all of them and lands on a parallel
the owner cannot unsee: constant self-reinvention for them, permanent
starter conditions for the plant. The turn is quiet, specific, and
immediately visual — anyone who has left a plant root-bound in its
nursery pot gets it on a cold read.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts   # writes and validates entry.txt
cat output/entry.txt                      # exactly the line above, 76 bytes
```

## How it works

`main.ts` (Node 22, stdlib only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, then validates the competition gate
(UTF-8 text, 1–140 characters, max 20 words, single line, not only
whitespace) and reads the file back to verify it byte-for-byte.

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
