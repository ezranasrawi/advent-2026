import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { exampleFile } from "../src/utils/input.ts";
import { YEAR, dayDir, inputPath as inputPathFor, inputsDir, parseDay } from "./paths.ts";

if (existsSync(".env")) process.loadEnvFile(".env");

const solutionTemplate = `import { lines } from "../../utils/index.ts";

export const part1 = (input: string) => {
  const rows = lines(input);
  return rows.length;
};

export const part2 = (input: string) => {
  const rows = lines(input);
  return rows.length;
};
`;

const testTemplate = `import { describe, expect, it } from "vitest";
import { readExample } from "../../utils/index.ts";
import { part1, part2 } from "./index.ts";

const example = readExample(DAY);

describe("day DAY", () => {
  it("part 1", () => {
    expect(part1(example)).toBe(0);
  });

  it.skip("part 2", () => {
    expect(part2(example)).toBe(0);
  });
});
`;

const writeIfMissing = (path: string, content: string) => {
  if (existsSync(path)) {
    console.log(`skip    ${path}`);
    return;
  }
  writeFileSync(path, content);
  console.log(`create  ${path}`);
};

const fetchInput = async (day: number): Promise<string | undefined> => {
  const session = process.env.AOC_SESSION;
  if (!session) {
    console.log("AOC_SESSION not set; paste your input in manually.");
    return undefined;
  }
  const response = await fetch(`https://adventofcode.com/${YEAR}/day/${day}/input`, {
    headers: {
      Cookie: `session=${session}`,
      "User-Agent": process.env.AOC_USER_AGENT || "advent-2026 typescript runner",
    },
  });
  if (!response.ok) {
    console.error(`Failed to fetch input: ${response.status} ${response.statusText}`);
    return undefined;
  }
  return response.text();
};

const day = parseDay(process.argv[2]);
const dir = dayDir(day);
mkdirSync(dir, { recursive: true });

writeIfMissing(join(dir, "index.ts"), solutionTemplate);
writeIfMissing(join(dir, "index.test.ts"), testTemplate.replaceAll("DAY", String(day)));

mkdirSync(inputsDir, { recursive: true });
writeIfMissing(exampleFile(day), "");
const inputPath = inputPathFor(day);
if (!existsSync(inputPath)) {
  const input = await fetchInput(day);
  writeFileSync(inputPath, input ?? "");
  console.log(`create  ${inputPath}${input ? "" : " (empty)"}`);
}
