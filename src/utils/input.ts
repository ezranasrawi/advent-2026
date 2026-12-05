import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const inputsDir = new URL("../../inputs/", import.meta.url);

export const inputFile = (day: number): string =>
  fileURLToPath(new URL(`day${String(day).padStart(2, "0")}.txt`, inputsDir));

export const readInput = (day: number): string => {
  const path = inputFile(day);
  if (!existsSync(path)) {
    throw new Error(`No input for day ${day} at ${path}. Run \`pnpm new ${day}\` or paste it in manually.`);
  }
  const input = readFileSync(path, "utf8");
  if (input.trim() === "") {
    throw new Error(`Input for day ${day} at ${path} is empty.`);
  }
  return input;
};
