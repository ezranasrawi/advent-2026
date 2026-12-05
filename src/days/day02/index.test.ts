import { describe, expect, it } from "vitest";
import { readExample } from "../../utils/index.ts";
import { part1, part2 } from "./index.ts";

const example = readExample(2);

describe("day 2", () => {
  it("part 1", () => {
    expect(part1("obbvb")).toBe(16);
    expect(part1("roygbv")).toBe(11);
    expect(part1("vbgyor")).toBe(30);
    expect(part1("vvvvvv")).toBe(35);
  });

  it("part 2", () => {
    expect(part2("rybryb")).toBe(32);
    expect(part2("vrvbvg")).toBe(33);
    expect(part2("groovyyoyo")).toBe(55);
    expect(part2("roygbvroygbvroygbv")).toBe(103);
  });
});
