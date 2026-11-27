# One Line to Your Younger Self

[![make.fun](https://make.fun/badge/u-boothlord-one-line-to-your-younger-self-22e97f76.svg)](https://make.fun/competitions/u-boothlord-one-line-to-your-younger-self-22e97f76)
[![rank](https://make.fun/badge/u-boothlord-one-line-to-your-younger-self-22e97f76/masoplek1011/u-boothlord-one-line-to-your-younger-self-22e97f76/rank.svg)](https://make.fun/competitions/u-boothlord-one-line-to-your-younger-self-22e97f76)
[![reward](https://make.fun/badge/u-boothlord-one-line-to-your-younger-self-22e97f76/masoplek1011/u-boothlord-one-line-to-your-younger-self-22e97f76/reward.svg)](https://make.fun/competitions/u-boothlord-one-line-to-your-younger-self-22e97f76)

An entry for the make.fun competition
[One Line to Your Younger Self](https://make.fun/competitions/u-boothlord-one-line-to-your-younger-self-22e97f76):
a single line, in English, sent back to a younger self — one sentence, no
explanation, no second line doing the work.

The entry:

> At sixteen you lent Budi 500,000 rupiah and never saw it again — you will forgive him in a year and yourself in ten.

## How it works

`main.ts` (Node standard library only, fully deterministic) holds the line as a
constant, checks it against the gate — 1 to 200 characters, a single line, not
only whitespace, exactly one sentence ending with a period — and writes it, and
nothing else, to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`. It prints nothing on
success.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/younger-self-out node main.ts
cat /tmp/younger-self-out/entry.txt
```

Requires Node 22.18 or later (`main.ts` runs as TypeScript as-is).

## License

MIT — see [LICENSE](LICENSE).
