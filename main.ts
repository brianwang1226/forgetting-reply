import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Sorry, I held a contest among 14 replies in my head, crowned 'haha yes,' and never told the winner to send itself.";

function entryText(): string {
  return ENTRY;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, entryText(), "utf8");
