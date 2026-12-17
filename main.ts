// A cat handing in notice over a closed bathroom door and wounded rank.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Please accept my resignation: after three years of lap service, you still close the bathroom door like I'm not management.";
const words = entry.trim().split(/\s+/).length;
if (!entry.trim() || words > 25 || entry.length > 200) throw new Error(`entry invalid: ${words} words, ${entry.length} chars`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
