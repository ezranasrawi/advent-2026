import { lines, singleLine } from "../../utils/index.ts";

const colorPosition: Record<string, number> = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

const COLOR_COUNT = 6;
const START = colorPosition.r;

const distanceBetween = (from: number, to: number): number => {
  const distance = to - from;
  return distance <= 0 ? distance + COLOR_COUNT : distance;
};

export const part1 = (input: string) => {
  const program = singleLine(input);

  let total = 0;
  let current = START;

  for (const color of program) {
    const next = colorPosition[color];
    total += distanceBetween(current, next);
    current = next;
  }

  return total;
};

export const part2 = (input: string) => {
  const rows = lines(input);
  return rows.length;
};
