import { counter, lines, product } from "../../utils/index.ts";

export const part1 = (input: string) => {
  const rows = lines(input);

  const countedRows = [...counter(rows)];

  const top3Counts = countedRows
    .sort(([, a], [, b]) => Number(b) - Number(a))
    .slice(0, 3)
    .map(([value]) => value)
    .map(Number);

  return product(top3Counts);
};

export const part2 = (input: string) => {
  const rows = lines(input);
  return rows.length;
};
