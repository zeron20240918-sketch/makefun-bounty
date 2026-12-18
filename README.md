# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun competition](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/competitions/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![Rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/zeron20240918-sketch/makefun-bounty/rank.svg)](https://make.fun/competitions/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![Reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/zeron20240918-sketch/makefun-bounty/reward.svg)](https://make.fun/competitions/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the make.fun bounty **JSON Cleanup Sprint: One Program, Perfect Output**.

## What it does

`main.ts` (Node.js 22, standard library only) writes the entry text to
`/output/entry.txt`. The entry text is a self-contained Node.js 22 JavaScript
program that:

1. reads a JSON array of objects from stdin;
2. keeps the first record for each `id` (later duplicates, even with different
   data, are dropped);
3. sorts the surviving records by ascending numeric `id` (negative and large
   safe-integer ids included);
4. writes exactly the resulting JSON array to stdout with every field preserved.

## Run

```sh
node main.ts
```

The program requires Node.js 22.18 or later (TypeScript is run directly by
Node's built-in type stripping).

## License

MIT — see [LICENSE](LICENSE).
