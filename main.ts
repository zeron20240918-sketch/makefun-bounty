import { mkdirSync, writeFileSync } from "node:fs";

// The entry text is the source code of a Node.js 22 program that solves the
// JSON cleanup task: keep the first record per id, sort by ascending numeric
// id, preserve every field, and write only the resulting JSON array to stdout.
const ENTRY_PROGRAM = `const fs = require("node:fs");

// Input: a JSON array of records whose ids are safe integers.
const records = JSON.parse(fs.readFileSync(0, "utf8"));

// Keep the first record seen for each id; later duplicates are dropped.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Numeric ascending order, including negative and large safe-integer ids.
const sorted = [...firstById.values()].sort((a, b) => a.id - b.id);

process.stdout.write(JSON.stringify(sorted));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_PROGRAM, "utf8");
