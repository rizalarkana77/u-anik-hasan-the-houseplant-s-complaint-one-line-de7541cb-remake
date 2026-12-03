# Houseplant Complaint — Remake Entry

[![make.fun](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![Rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/rizalarkana77/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb-remake/rank.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![Reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/rizalarkana77/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb-remake/reward.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

A fresh remake for [The Houseplant's Complaint, One Line](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb) on make.fun, built after the first entry placed outside the winning cutoff.

## The line

> You repotted your life three times this year; I am still in the starter pot.

76 characters, 15 words, one line, nothing before it and nothing after it.

## Why this angle

Most plant jokes reach for thirst or sunlight. This one watches the owner instead. All year the owner has changed jobs, cities, habits — a full repotting of a life, three times over — while the plant has never left the small nursery pot it arrived in. The contrast does the work: constant growth on one side of the windowsill, permanent starter conditions on the other. It is specific enough to picture instantly and dry enough to survive a cold read against 2,700 rivals.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
cat output/entry.txt
```

`main.ts` needs nothing beyond Node 22. It creates the output folder, writes the complaint to `entry.txt`, reads the bytes back, and enforces the gate before printing a short confirmation: 1–140 characters, at most 20 words, a single line, plain ASCII, never blank. Run it twice and the file is identical both times.

## License

MIT — see [LICENSE](LICENSE).
