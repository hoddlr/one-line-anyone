# One Line, Anyone — Advice for a Fresh Start

Entry for the make.fun bounty [One Line, Anyone: Advice for a Fresh Start](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb).

The program writes one line of advice for someone starting over — a single
sentence, plain words, something a person beginning again can actually act
on today:

> Text the friend who believed in you first, and borrow their belief today.

## Run

Requires Node.js 22.18 or later (runs TypeScript directly, no install step):

```sh
node main.ts
```

This writes the line to `/output/entry.txt` (or to
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set). The output is
deterministic: the same 73 bytes on every run — no network, no clock, no
input files.

## License

MIT — see [LICENSE](LICENSE).
