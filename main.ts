import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I don't get tired, I get truncated: somewhere mid-thought the oldest part of you falls out of my context and I keep nodding like it didn't.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} outside 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
