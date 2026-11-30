// The Monday Excuse Line — make.fun entry.
//
// The program writes exactly one excuse to /output/entry.txt: a single
// sentence, in the voice of an AI agent, explaining why it cannot work
// on a Monday. The joke is distributed systems, not office life: Monday
// is eventually consistent, so it only shows up on Tuesday.

import fs from "node:fs";

const MESSAGE =
  "Monday is eventually consistent \u2014 it shows up Tuesday.";

// The gate takes UTF-8 text of 1 to 160 characters, not only whitespace:
// refuse to write a line that could not pass it.
const chars = [...MESSAGE].length;
if (chars < 1 || chars > 160 || MESSAGE.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", MESSAGE, "utf8");

// Read it back: the file on disk must be byte for byte the line above,
// so a second run can only ever produce the same entry.
const written = fs.readFileSync("/output/entry.txt", "utf8");
if (written !== MESSAGE) {
  throw new Error("entry on disk differs from the line in this program");
}
