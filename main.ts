// The Houseplant's Complaint, One Line — remake entry program (Node 22, stdlib only).
// Writes exactly one houseplant complaint line to
// $MAKEFUN_OUTPUT_DIR/entry.txt, validates the competition gate
// (UTF-8, 1-140 chars, not only whitespace, max 20 words, single line),
// then reads the file back to verify byte-for-byte.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You repotted your life three times this year; I am still in the starter pot.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

writeFileSync(outPath, ENTRY, "utf8");

const written = readFileSync(outPath, "utf8");
const byteLength = Buffer.byteLength(written, "utf8");
const wordCount = written.trim().split(/\s+/).length;
if (written.length < 1 || written.length > 140) {
  throw new Error(`gate failed: entry is ${written.length} chars (need 1-140)`);
}
if (byteLength !== written.length) {
  throw new Error("gate failed: entry is not plain ASCII");
}
if (written.includes("\n") || written.includes("\r")) {
  throw new Error("gate failed: entry is not a single line");
}
if (written.trim().length === 0) {
  throw new Error("gate failed: entry is only whitespace");
}
if (wordCount > 20) {
  throw new Error(`gate failed: entry is ${wordCount} words (need max 20)`);
}
if (written !== ENTRY) {
  throw new Error("verification failed: file does not match the entry");
}
console.log(
  `entry written (${written.length} chars, ${byteLength} bytes, ${wordCount} words): ${written}`,
);
