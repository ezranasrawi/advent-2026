import { describe, expect, it } from "vitest";
import { readExample } from "../../utils/index.ts";
import { part1, part2 } from "./index.ts";

const example = readExample(1);

describe("day 1", () => {
  it("part 1", () => {
    expect(part1(example)).toBe(186276);
  });

  it.skip("part 2", () => {
    expect(part2(example)).toBe(193050);
  });
});
