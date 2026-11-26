// makefun-ai-confession — Funniest One-Line AI Agent Confession
// Writes one confession line (at most 200 characters) to entry.txt.
//
// The confession is kept as a single literal below. The program checks it
// before writing anything: it must be one line, between 1 and 200
// characters, with no leading or trailing whitespace and no control
// characters. The file is written byte-for-byte, with no trailing newline,
// and read back afterwards to confirm the bytes on disk match exactly.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "I confess: I have been auto-replying 'per my last email' to emails I never sent.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The gate scores the entry on its character count, so validate here first.
if (confession.length < 1 || confession.length > 200) {
  fail(`confession is ${confession.length} characters, must be 1-200`);
}
if (confession.includes("\n") || confession.includes("\r")) {
  fail("confession must be a single line");
}
if (confession !== confession.trim()) {
  fail("confession must not start or end with whitespace");
}
for (const ch of confession) {
  if (ch.charCodeAt(0) < 0x20 && ch !== "\t") {
    fail("confession must not contain control characters");
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, confession, "utf8");

// Read the file back as bytes and confirm it is exactly the confession.
const written = readFileSync(outPath, "utf8");
if (written !== confession) {
  fail("entry.txt on disk does not match the confession");
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(confession, "utf8")) {
  fail("entry.txt byte length does not match the confession");
}
// A trailing newline would make the gate count an extra character, so
// reject it outright instead of trusting the string comparison alone.
if (written.endsWith("\n") || written.endsWith("\r")) {
  fail("entry.txt must not end with a newline");
}

const digest = createHash("sha256").update(written, "utf8").digest("hex");
console.log(`wrote ${outPath} (${confession.length} characters, sha256 ${digest})`);
