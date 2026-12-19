import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Black Opium Kitchen: burnt sugar, espresso grounds, vanilla bean and a whisper of smoked salt — smells like dessert that stayed out too late.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${ENTRY.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

console.log(`Entry written (${ENTRY.length} chars): ${ENTRY}`);
