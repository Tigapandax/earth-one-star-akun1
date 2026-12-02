import { mkdirSync, writeFileSync } from "node:fs";

// One-Star Reviews of Planet Earth: a single plain-text line that reads
// as a 1-star review of the planet. The sealed gate scorer reads
// /output/entry.txt and requires UTF-8 text of 1 to 159 characters that
// is not only white space, so the file write below is the entry itself.
const MAX_CHARS = 159;
const MIN_CHARS = 1;

// The complaint list is concrete on purpose: sunburn, mosquitoes, and
// earthquakes waved off by the landlord, closed with the reviewer's
// verdict that they would not come back for another lifetime.
const line =
  "★☆☆☆☆ Booked for the views; got sunburn, mosquito roommates, and a landlord who calls earthquakes 'normal settling.' Would not reincarnate here.";

// Count code points so the local check matches the gate's character cap.
const charCount = [...line].length;

function fail(reason: string): never {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

if (charCount < MIN_CHARS) fail("line is empty");
if (charCount > MAX_CHARS) {
  fail(`line is ${charCount} characters, over the ${MAX_CHARS} limit`);
}
if (line.includes("\n") || line.includes("\r")) {
  fail("line must be a single line with no newline characters");
}
if (line.trim().length === 0) fail("line is only whitespace");
if (line.startsWith(" ") || line.endsWith(" ")) {
  fail("line must not start or end with a space");
}
if (!/[.!?]$/.test(line)) {
  fail("line must end with terminal punctuation (. ! or ?)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
console.log(`OK: ${charCount}/${MAX_CHARS} characters, written to /output/entry.txt`);
