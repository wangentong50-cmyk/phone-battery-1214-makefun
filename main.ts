import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The battery narrates the day back: charger ignored, 4K concert filmed,
// then Maps asked for the owner's own street. One specific detail per
// clause, deadpan verdict at the end, no stacked generic complaints.
const charge = "3% left.";
const evidence =
  "You ignored the charger, filmed the concert in 4K, " +
  "and asked Maps where your own street is.";
const verdict = "I die informed; you live improvised.";
const parts = [charge, evidence, verdict];
const entry = parts.join(" ");
if (parts.some((p) => p.trim() !== p || p.length === 0))
  throw new Error("gate: malformed entry part");

// Gate: one line, 25 words or fewer, 1-200 characters, spoken at 3%.
const words = entry.split(/\s+/).filter(Boolean);
if (entry.includes("\n")) throw new Error("gate: entry must be one line");
if (words.length > 25) throw new Error(`gate: ${words.length} words over 25`);
if (!entry.startsWith("3%")) throw new Error("gate: battery must be at 3%");
for (const detail of ["charger", "4K", "Maps"])
  if (!entry.includes(detail)) throw new Error(`gate: missing ${detail}`);
if (entry.length < 1 || entry.length > 200)
  throw new Error(`gate: ${entry.length} chars outside 1-200`);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644); // umask would otherwise strip it to 640
console.log(`wrote ${entry.length} chars, ${words.length} words to ${out}`);
