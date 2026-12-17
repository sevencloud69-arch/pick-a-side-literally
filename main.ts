// PICK A SIDE, LITERALLY — your pillow texts you at midnight.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mock-judge winner A of 5; improvement applied: cool-side theft added.
const text =
  "You flip me 14 times a night, steal my cool side, then blame the mattress; pick a side—literally.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to entry.txt`);
