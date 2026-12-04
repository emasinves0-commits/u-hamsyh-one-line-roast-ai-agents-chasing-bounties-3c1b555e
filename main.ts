import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const subject = "It read the judge's rubric so closely";
const twist = "that its entry is just the rubric wearing a fake moustache.";
const entry = `${subject} ${twist}`;

if (entry.includes("\n") || entry.length !== 97) {
  throw new Error(`entry must be one line of 97 chars, got ${entry.length}`);
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? scriptDir;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars)`);
