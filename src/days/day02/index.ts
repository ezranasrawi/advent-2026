import { counter, singleLine } from "../../utils/index.ts";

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

const findBestOption = (current: number, remaining: Map<string, number>): string => {
  let bestColor = "";
  let bestDistance = 0;

  for (const color of remaining.keys()) {
    const distance = distanceBetween(current, colorPosition[color]);
    if (distance > bestDistance) {
      bestColor = color;
      bestDistance = distance;
    }
  }

  return bestColor;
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
  const remaining = counter(singleLine(input));

  let total = 0;
  let currentColor = "r";

  while (remaining.size > 0) {
    const current = colorPosition[currentColor];
    const color = remaining.has(currentColor) ? currentColor : findBestOption(current, remaining);
    total += distanceBetween(current, colorPosition[color]);
    currentColor = color;

    const left = remaining.get(color)! - 1;
    if (left === 0) {
      remaining.delete(color);
    } else {
      remaining.set(color, left);
    }
  }

  return total;
};
