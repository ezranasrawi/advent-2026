import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { dayDir, inputPath as inputPathFor, parseDay } from "./paths.ts";

type Solution = {
  part1: (input: string) => unknown;
  part2: (input: string) => unknown;
};

const day = parseDay(process.argv[2]);
const dir = dayDir(day);
const inputPath = inputPathFor(day);

if (!existsSync(inputPath)) {
  console.error(`No input at ${inputPath}. Run \`pnpm new ${day}\` or paste it in manually.`);
  process.exit(1);
}

const input = readFileSync(inputPath, "utf8");
const solution: Solution = await import(pathToFileURL(join(dir, "index.ts")).href);

for (const [name, solve] of [
  ["Part 1", solution.part1],
  ["Part 2", solution.part2],
] as const) {
  const start = performance.now();
  const answer = solve(input);
  const elapsed = (performance.now() - start).toFixed(2);
  console.log(`${name}: ${answer}  (${elapsed}ms)`);
}
