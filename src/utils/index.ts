export const lines = (input: string): string[] => input.trimEnd().split("\n");

export const singleLine = (input: string): string => input.trim();

export const paragraphs = (input: string): string[] =>
  input.trimEnd().split("\n\n");

export const ints = (text: string): number[] =>
  (text.match(/-?\d+/g) ?? []).map(Number);

export const grid = (input: string): string[][] =>
  lines(input).map((line) => [...line]);

export const sum = (values: number[]): number =>
  values.reduce((total, value) => total + value, 0);

export const product = (values: number[]): number =>
  values.reduce((total, value) => total * value, 1);

export const DIRECTIONS_4 = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
] as const;

export const DIRECTIONS_8 = [
  ...DIRECTIONS_4,
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
] as const;

export * from "./input.ts";
export * from "./counter.ts";
