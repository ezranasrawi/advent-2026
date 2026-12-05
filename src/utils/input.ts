import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const inputsDir = new URL("../../inputs/", import.meta.url);

const dayName = (day: number): string => `day${String(day).padStart(2, "0")}`;

export const inputFile = (day: number): string => fileURLToPath(new URL(`${dayName(day)}.txt`, inputsDir));

export const exampleFile = (day: number): string =>
  fileURLToPath(new URL(`${dayName(day)}.example.txt`, inputsDir));

const readNonEmpty = (path: string, description: string, hint: string): string => {
  if (!existsSync(path)) {
    throw new Error(`No ${description} at ${path}. ${hint}`);
  }
  const content = readFileSync(path, "utf8");
  if (content.trim() === "") {
    throw new Error(`The ${description} at ${path} is empty.`);
  }
  return content;
};

export const readInput = (day: number): string =>
  readNonEmpty(inputFile(day), `input for day ${day}`, `Run \`pnpm new ${day}\` or paste it in manually.`);

export const readExample = (day: number): string =>
  readNonEmpty(exampleFile(day), `example for day ${day}`, "Paste the example from the puzzle page into it.");
