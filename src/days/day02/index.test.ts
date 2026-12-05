import { describe, expect, it } from "vitest";
import { part1, part2 } from "./index.ts";

const example = `
`.trim();

describe("day 2", () => {
  it("part 1", () => {
    expect(part1(example)).toBe(0);
  });

  it.skip("part 2", () => {
    expect(part2(example)).toBe(0);
  });
});
