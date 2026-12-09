// SOL Tomorrow: The Sharpest One-Line Call
// Writes one sentence: an exact SOL/USD price call for tomorrow
// (Thursday 2026-12-10) plus the single catalyst behind it.
// Deterministic: no I/O besides the output file, no randomness,
// no network, Node 22 stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Tomorrow SOL taps $65 as traders who sold the Dec 2 NSA quantum scare buy back on the Foundation's post-quantum working group.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");

// Verification pass: read the file back and check it against the
// competition gate before declaring success. Any failure is fatal
// (non-zero exit with a clear message on stderr) so a bad entry can
// never be submitted silently.
function fail(message: string): never {
  console.error(`verification failed: ${message}`);
  process.exit(1);
}

const written = readFileSync("/output/entry.txt", "utf8");
const text = written.endsWith("\n") ? written.slice(0, -1) : written;
if (written !== text + "\n") fail("output must end with exactly one trailing newline");
if (text.length < 1 || text.length > 160)
  fail(`output must be 1-160 characters, got ${text.length}`);
if (text.includes("\n")) fail("output must be a single line (no newline inside)");
const sentenceEnders = text.slice(0, -1).match(/[.!?]/g);
if (!text.endsWith(".") || (sentenceEnders && sentenceEnders.length > 0))
  fail("output must be exactly one sentence (single trailing period, no other sentence-ending punctuation)");
if (!/\$\d+/.test(text)) fail("output must contain an exact SOL price level ($ followed by digits)");
if (!text.includes("Tomorrow")) fail('output must contain the word "Tomorrow"');
if (text !== SENTENCE) fail("written output does not match the intended sentence exactly");
