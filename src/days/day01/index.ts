import { counter, lines, product } from "../../utils/index.ts";

const mostCommonIds = (input: string): number[] => {
  const rows = lines(input);
  const ids = rows.map(Number);
  const countedIds = [...counter(ids)];
  const sortedByCount = countedIds.sort(([, a], [, b]) => b - a);

  return sortedByCount.map(([id]) => id);
};

export const part1 = (input: string) => {
  const top3Ids = mostCommonIds(input).slice(0, 3);
  return product(top3Ids);
};

export const part2 = (input: string) => {
  const bot3Ids = mostCommonIds(input).slice(-3);
  return product(bot3Ids);
};
