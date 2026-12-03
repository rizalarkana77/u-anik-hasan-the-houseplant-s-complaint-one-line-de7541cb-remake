// Remake entry for "The Houseplant's Complaint, One Line" on make.fun.
// The whole program does one job: put a single complaint line into
// entry.txt inside MAKEFUN_OUTPUT_DIR (or ./output when unset), prove
// the file matches the gate, and stop. Node 22, standard library only.
//
// Gate summary: 1 to 140 characters, no more than 20 words, exactly
// one line, plain ASCII, never blank.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const complaint =
  "You repotted your life three times this year; I am still in the starter pot.";

function enforceGate(text) {
  if (text.trim() === "") {
    throw new Error("gate: blank entry");
  }
  if (text.length > 140) {
    throw new Error("gate: entry longer than 140 characters");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("gate: entry must stay on one line");
  }
  if (Buffer.byteLength(text, "utf8") !== text.length) {
    throw new Error("gate: entry must be plain ASCII");
  }
  const words = text.trim().split(/\s+/);
  if (words.length > 20) {
    throw new Error("gate: entry longer than 20 words");
  }
  return words.length;
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
mkdirSync(targetDir, { recursive: true });
const filePath = join(targetDir, "entry.txt");
writeFileSync(filePath, complaint, "utf8");

const saved = readFileSync(filePath, "utf8");
if (saved !== complaint) {
  throw new Error("verify: saved bytes differ from the complaint");
}
const totalWords = enforceGate(saved);
console.log(
  "ok: " + saved.length + " chars, " + totalWords + " words -> " + saved,
);
