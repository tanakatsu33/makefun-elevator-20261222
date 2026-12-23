import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: the interns' one-floor commute.
const setup = "I am parked between 6 and 7 because the interns on 7 ride me down one floor 23 times a day, ";
// Punchline: the elevator refuses staircase duty.
const punchline = "and I refuse to be their staircase with doors.";
const line = setup + punchline;

if (line.length === 0 || line.length > 160 || /[\r\n]/u.test(line)) {
  throw new Error("Entry must be non-empty, at most 160 characters, and contain no line breaks.");
}

const entry = `${line}\n`;
if (Buffer.byteLength(entry, "utf8") !== 139) {
  throw new Error("Entry must be exactly 139 UTF-8 bytes including its trailing newline.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
