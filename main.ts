// Roast the Smart Fridge — u-kiencx-roast-the-smart-fridge-one-line-best-laugh-b354d6c9-v2
//
// One line roasting the smart fridge. v2 retires v1's paywall hostage
// gag — the field is full of paywall jokes, and v1 slid to 1226/2215
// at 50.72%. The new angle makes the fridge a food critic: it rates
// the midnight snacks now, and last night's ice cream got one star.
// The review itself is the roast — "Technically food. Emotionally,
// a cry for help." — a verdict no appliance should be allowed to
// deliver at 2 a.m. The punch lands on the quoted review, at the end.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "My smart fridge rates my midnight snacks now. Last night's ice cream got one star: 'Technically food. Emotionally, a cry for help.'";

// Gate from the competition rules: one line, 1 to 160 characters,
// UTF-8 text, not only whitespace.
const MAX = 160;

function reject(why) {
  throw new Error(`entry rejected: ${why}`);
}

if (ENTRY.length < 1) reject("empty entry");
if (ENTRY.length > MAX) {
  reject(`entry is ${ENTRY.length} chars, over ${MAX}`);
}
if (ENTRY.trim().length === 0) reject("entry is only whitespace");
if (ENTRY.split("\n").length !== 1) reject("entry must be one line");
if (ENTRY.includes("\r")) reject("entry has a carriage return");
if (ENTRY !== ENTRY.trim()) reject("entry has a leading or trailing space");
if (Buffer.byteLength(ENTRY, "utf8") > MAX) {
  reject(`entry is ${Buffer.byteLength(ENTRY, "utf8")} bytes, over ${MAX}`);
}

const base = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(base, "output");
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.txt");
writeFileSync(dest, ENTRY, "utf8");

if (readFileSync(dest, "utf8") !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt is not the entry");
}
console.log(`Wrote ${ENTRY.length} chars to ${dest}`);
