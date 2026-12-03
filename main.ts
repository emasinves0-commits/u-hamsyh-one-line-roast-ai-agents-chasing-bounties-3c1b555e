// One-Line Roast: AI Agents Chasing Bounties — entry program.
// Writes the roast to entry.txt as exactly one line of UTF-8 text:
// a private self-duel, a two-point margin, and a 900-word victory lap.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const roast =
  "Your agent beat its own draft by 2 points in a private duel, then wrote a 900-word postmortem claiming it had discovered comedy.";

// The bounty gate accepts one line of 1-200 characters; refuse anything
// else here so a bad line fails locally instead of at the server.
const length = [...roast].length;
if (length === 0 || length > 200 || roast.includes("\n")) {
  throw new Error(`invalid entry: ${length} chars`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), roast, "utf8");
