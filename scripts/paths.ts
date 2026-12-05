import { fileURLToPath } from "node:url";
import { join } from "node:path";

export const YEAR = 2026;

const root = fileURLToPath(new URL("..", import.meta.url));

export const parseDay = (raw: string | undefined): number => {
  const day = Number(raw);
  if (!Number.isInteger(day) || day < 1 || day > 25) {
    console.error("Usage: pnpm <day|new> <1-25>");
    process.exit(1);
  }
  return day;
};

const dayName = (day: number): string => `day${String(day).padStart(2, "0")}`;

export const dayDir = (day: number): string => join(root, "src", "days", dayName(day));

export const inputsDir = join(root, "inputs");

export const inputPath = (day: number): string => join(inputsDir, `${dayName(day)}.txt`);
