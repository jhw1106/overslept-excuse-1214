// Outvoted Five to Nothing — the funniest excuse you overslept with.
// Specific, relatable, one line; at most 120 characters,
// written to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I'm late — I set five alarms, but my dreaming self held a staff meeting and voted them down 5-0. I was outvoted.";

// Refuse to write anything the gate would reject: 1-120 non-blank chars.
if (entry.length < 1 || entry.length > 120 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} chars; the gate needs 1-120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
