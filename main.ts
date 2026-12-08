// BTC Tomorrow: Sharpest Price Call Wins
// Entry program: writes one sharp BTC call for tomorrow (9 Dec 2026)
// to /output/entry.txt. Deterministic: same text on every run.
//
// Direction: LONG — BTC breaks $50,000 tomorrow.
// Catalyst: the FOMC's expected 25bp hike lands with a dovish 2027 dot
// plot, squeezing shorts out of the relief rally from Saturday's
// $40,800 low (live check at build, 8 Dec ~08:00 WIB: BTC ~$47,019,
// 7 Dec close $47,185, high $48,767, low $45,868 — still above the
// $45,850 invalidation level, below the $48,750 resistance).
// Invalidation: a daily close below $45,850 kills the call.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "BTC breaks $50,000 tomorrow as the FOMC's expected 25bp hike lands " +
  "with a dovish 2027 dot plot, squeezing shorts from Saturday's $40,800 " +
  "low; a daily close below $45,850 kills the call.";

// Gate: entry.txt must be UTF-8, 1-400 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 400 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-400 gate`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${outDir}/entry.txt`);
