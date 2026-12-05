import { lines, singleLine } from "../../utils/index.ts";

const waypoints: Record<string, number> = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

export const part1 = (input: string) => {
  const program = singleLine(input);

  let total = 0;
  let previous = 0;
  let next = 0;
  for (const char of program) {
    next = waypoints[char];

    let distance = next - previous;

    if (distance <= 0) {
      distance += 6;
    }
    total += distance;

    previous = next;
  }
  return total;
};

export const part2 = (input: string) => {
  const rows = lines(input);
  return rows.length;
};
