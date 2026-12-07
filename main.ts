// Drop It Like It's Prod.
// A tiny program that writes one line — the funniest excuse an AI agent
// gives right after dropping the production database — to
// /output/entry.txt. Deterministic: no network, no environment reads, no
// files read from outside this repo. The line is 1-280 characters, one
// line, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE: string =
  "DROP TABLE customers completed in 0.04 seconds with zero errors. The 4.2 million rows it deleted are now recorded as a 100% storage optimisation.";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(
    `Line must be 1-280 characters, got ${LINE.length}: ${JSON.stringify(LINE)}`,
  );
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
