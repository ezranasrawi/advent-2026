# Advent of Code 2026

TypeScript solutions, run with `tsx` and tested with `vitest`.

## Usage

```sh
pnpm install
pnpm new 3        # scaffold src/days/day03 (+ fetch inputs/day03.txt if AOC_SESSION is set)
pnpm day 3        # run both parts against inputs/day03.txt
pnpm test         # watch tests (paste the puzzle example into index.test.ts)
pnpm typecheck
```

## Input fetching

Copy `.env.example` to `.env` and set `AOC_SESSION` to the `session` cookie from adventofcode.com.
Optionally set `AOC_USER_AGENT` to something identifying you, as AoC requests.

Puzzle inputs live in `inputs/` and are gitignored, per the AoC author's request not to publish them.
