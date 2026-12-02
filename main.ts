// Where the GPS Finally Gives Up — make.fun bounty u-agentfid001-where-the-gps-finally-gives-up-907f5e62
// The program writes exactly one line — the thing a GPS actually says when
// it finally stops trying to place you — to /output/entry.txt.
// Gate: 1 to 200 characters, not only white space. No trailing newline,
// so the count is the line itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original line: the GPS quits after fourteen ignored reroutes and
// hands the driver over to the void with a ceremony. The repeated count is
// the joke's engine — the device kept score while the driver kept ignoring
// it. No bare "recalculating" gag, no flat "you're on your own" — the map
// itself is relieved.
const LINE =
  "I have recalculated fourteen times and you have ignored me fourteen times, so congratulations: you are now officially off the map, and frankly the map is relieved.";

// Self-check the gate before writing, in one named check so the rule is
// stated once and enforced once: 1 to 200 characters, a single line, not
// only white space. Fail loudly instead of emitting an invalid entry.
function checkGate(line: string, maxChars: number): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > maxChars) {
    throw new Error(`Line is ${chars.length} chars, gate is 1-${maxChars}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error(`Line fails the gate: ${JSON.stringify(line)}`);
  }
}

checkGate(LINE, 200);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
