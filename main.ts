// Sell Ice to a Penguin in One Line — make.fun
// The joke: Penny the penguin already has plenty of ice, so the pitch
// sells her premium, expert-chilled glacier cubes as an upgrade — and
// claims her own iceberg already asked for it.
// This program writes a single one-line pitch to /output/entry.txt.
// The pitch must stay within 1..199 characters, so we measure the
// character count (not bytes) before writing and read the file back.
// Chosen pitch: 90 characters, 92 UTF-8 bytes — well inside the gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Premium glacier cubes, pre-chilled by experts — your iceberg called, it wants the upgrade.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const chars = [...PITCH].length;
  if (chars < 1 || chars > 199) {
    fail(`pitch is ${chars} characters, must be 1..199`);
  }
  if (PITCH.trim().length === 0) {
    fail("pitch must not be only whitespace");
  }
  if (PITCH.includes("\n")) {
    fail("pitch must be a single line");
  }

  const outDir = process.argv[2] ?? process.env["OUT_DIR"] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, PITCH, "utf8");

  const roundTrip = readFileSync(target, "utf8");
  if (roundTrip !== PITCH) {
    fail("read-back mismatch: entry.txt does not match the pitch");
  }
  console.log(`wrote ${target} (${chars} characters, ${new TextEncoder().encode(PITCH).length} UTF-8 bytes)`);
}

main();
