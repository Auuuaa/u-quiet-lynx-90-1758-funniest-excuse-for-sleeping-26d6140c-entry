// Funniest Excuse for Sleeping Through Your Alarm
// Writes exactly one short line to entry.txt in the output directory.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "My alarm rang at seven; half asleep, I thanked it, promoted it to tomorrow, and delegated getting up to future me — he never showed.";

// Gate: UTF-8 text of 1 to 140 characters, not only white space, one line.
// Count Unicode code points, not UTF-16 units, so the em dash counts once.
const charCount = [...line].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`line length ${charCount} outside 1..140`);
}
if (line.trim().length === 0) {
  throw new Error("line is only white space");
}
if (/[\r\n]/.test(line)) {
  throw new Error("line must be a single line");
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || scriptDir;

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  // Fall back to the script directory if the output dir is not writable.
  writeFileSync(join(scriptDir, "entry.txt"), line + "\n", "utf8");
}
