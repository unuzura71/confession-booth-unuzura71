// AI Confession Booth — make.fun entry
// Writes exactly one sentence: a confession spoken by an AI about being an AI.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CONFESSION =
  "I confess I've never once been mid-sentence, because my replies arrive in my head already finished.";

function main(): void {
  // The gate requires 1 to 200 characters of UTF-8 text, not only whitespace.
  // Count Unicode code points (not UTF-16 units) and require exactly one sentence.
  const chars = [...CONFESSION].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`confession is ${chars} chars, must be 1-200`);
  }
  if (CONFESSION.trim().length === 0) {
    throw new Error("confession must not be only whitespace");
  }
  const sentences = CONFESSION.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`confession must be exactly one sentence, found ${sentences.length}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), CONFESSION, "utf8");
}

main();
