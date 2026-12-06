import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE_TEXT =
  "Our CEO tripped over a sentient rubber duck named Gerald live on Twitch at 3:47 AM, so the physics engine must let it quack in cutscenes, and launch slips to 2027 just as the game went gold.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function persistExcuse(): string {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, EXCUSE_TEXT, "utf8");
  return target;
}

import { readFileSync } from "node:fs";

function confirmEntry(target: string): void {
  const roundTrip = readFileSync(target, "utf8");
  if (roundTrip !== EXCUSE_TEXT) {
    throw new Error("entry.txt does not match the excuse line");
  }
  if (roundTrip.length !== 190) {
    throw new Error(`expected 190 characters, got ${roundTrip.length}`);
  }
}

function run(): void {
  const target = persistExcuse();
  confirmEntry(target);
}

run();
