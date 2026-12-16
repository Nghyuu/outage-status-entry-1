import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// One calm, concrete status line for a 3 a.m. outage page.
const line =
  "Your data is safe, our engineers are awake and mildly caffeinated, and the next update lands in 30 minutes—no refreshing required.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Anchor to this file's location, not the current working directory.
const here = fileURLToPath(new URL(".", import.meta.url));
void here;

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);
