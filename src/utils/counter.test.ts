import { describe, expect, it } from "vitest";
import { counter } from "./counter.ts";

describe("counter", () => {
  it("counts each unique item, most frequent first", () => {
    const fruits = ["kiwi", "apple", "pear", "apple", "kiwi", "apple"];
    expect([...counter(fruits)]).toEqual([
      ["apple", 3],
      ["kiwi", 2],
      ["pear", 1],
    ]);
  });

  it("keeps first-seen order for ties", () => {
    expect([...counter(["b", "a", "b", "a", "c"])]).toEqual([
      ["b", 2],
      ["a", 2],
      ["c", 1],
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
