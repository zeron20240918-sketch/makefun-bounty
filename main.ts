import { mkdirSync, writeFileSync } from "node:fs";

// Entry text: source of a Node.js 22 program for the JSON cleanup task.
// Reads a JSON array from stdin, keeps the first record per id, sorts by
// ascending numeric id, preserves every field, writes only the JSON array.
const ENTRY_PROGRAM = `const fs = require("node:fs");

// Read the JSON array of records from stdin (valid input; ids are safe integers).
const records = JSON.parse(fs.readFileSync(0, "utf8"));

// One pass: keep the first record for each id; later duplicates are dropped.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Sort survivors by ascending numeric id (handles negatives and large safe integers).
const sorted = [...firstById.values()].sort((a, b) => a.id - b.id);

// Write exactly the resulting JSON array; an empty input yields [].
process.stdout.write(JSON.stringify(sorted));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_PROGRAM, "utf8");
