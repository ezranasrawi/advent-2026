import { describe, expect, it } from "vitest";
import { counter } from "./counter.ts";

describe("counter", () => {
  it("counts each unique item in first-seen order", () => {
    const fruits = ["kiwi", "apple", "pear", "apple", "kiwi", "apple"];
    expect([...counter(fruits)]).toEqual([
      ["kiwi", 2],
      ["apple", 3],
      ["pear", 1],
    ]);
  });

  it("works with numbers and supports lookups", () => {
    const counts = counter([3, 6, 3, 1]);
    expect(counts.get(3)).toBe(2);
    expect(counts.get(5)).toBeUndefined();
  });

  it("returns an empty map for empty input", () => {
    expect(counter([]).size).toBe(0);
  });
});
