import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One standalone English sentence, 114 of the 200 characters allowed:
// fourteen imaginary replies held a contest, the winner was crowned,
// and nobody ever told the winner to send itself.
const ENTRY =
  "Sorry, I held a contest among 14 replies in my head, crowned 'haha yes,' and never told the winner to send itself.";

function entryText(): string {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside the 1-200 gate`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must stay on one line");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end as one complete sentence");
  }
  return text;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, entryText(), "utf8");
