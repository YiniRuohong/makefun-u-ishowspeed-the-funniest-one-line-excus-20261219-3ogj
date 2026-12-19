import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

import { sentence } from "./sentence.ts";

export function validate(text: string): { ok: boolean; reason: string; length: number } {
  const length = text.length;
  if (text.trim().length === 0) return { ok: false, reason: "empty", length };
  if (/\s$/.test(text)) return { ok: false, reason: "trailing whitespace", length };
  if (length < 1 || length > 199) return { ok: false, reason: "length must be 1-199", length };
  return { ok: true, reason: "ok", length };
}

export function assertSentence(text: string): void {
  if (/\s$/.test(text)) throw new Error("sentence has trailing whitespace");
  if (text.length < 1 || text.length > 199) {
    throw new Error(`sentence must be 1-199 characters, got ${text.length}`);
  }
}

export function run(): void {
  const output = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  const check = validate(sentence);
  if (!check.ok) throw new Error(`invalid entry: ${check.reason}`);
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, sentence + "\n", "utf8");
  console.log(`wrote ${output}`);
  console.log(`${check.length} characters`);
}

run();
