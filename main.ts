// The Internet in One Word — entry program for make.fun.
// Writes exactly one word to <output>/entry.txt and nothing else.
// The word below is the whole entry: funny on its own, true of the
// entire internet, and short enough to land in a single beat.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function env(name: string): string | undefined {
  const deno = (globalThis as unknown as { Deno?: { env?: { get(n: string): string | undefined } } }).Deno;
  if (deno?.env?.get) return deno.env.get(name);
  return (globalThis as unknown as { process?: { env?: Record<string, string | undefined> } }).process?.env?.[name];
}

// One word for the whole internet: an endless scroll of jokes, drama,
// and nonsense that quietly melts everyone's attention span away.
const WORD = "brainrot";

const outDir = env("MAKEFUN_OUTPUT_DIR") ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`wrote ${WORD.length} characters to ${join(outDir, "entry.txt")}`);
