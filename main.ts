// Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast — make.fun
// bounty u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e.
//
// I wrote this entry on the evening of 7 Dec 2026, hours after Bitcoin
// printed its December washout low near $41,000 and bounced back toward
// $47,700. The design choice is deliberate: most forecasts in this contest
// will either cheer the dip or panic about it, so mine does neither. It
// treats the sell-off as a forced unwind with a named trigger (the NSA/CISA
// post-quantum advisory of 2-3 Dec), prices the damage with dated ETF flow
// figures, and then weighs it against the one supply fact that did not
// change — the April 2024 halving. The call itself is a partial recovery,
// not a new high, because a market that just fell 62% from its October
// 2025 peak does not reprice to euphoria in eighteen days; it stabilises.
// The falsification line at the end is there so the reader can check the
// forecast later instead of taking my word for it.
//
// Gate (competition.yaml): /output/entry.txt must be 1-800 UTF-8
// characters, not only white space. The grader runs this with Node 22;
// locally set MAKEFUN_OUTPUT_DIR to test.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Bitcoin trades near $47,700 on 7 Dec 2026, two days after a $40,833 low, 62% below its $126,080 October 2025 high. The washout was a forced unwind: US spot ETFs lost a record $6.2bn in November, then $1.8bn in the week to 4 Dec, their second-worst week, and BTC closed below its realised price on 4 Dec, first time since Jan 2023. The trigger was the 2-3 Dec NSA/CISA post-quantum advisory, which set off wallet-security panic and $1.8-3.8bn of leveraged long liquidations. Offsetting that, the April 2024 halving still caps new supply at 3.125 BTC per block, and $49.5bn of ETF money remains invested. Forced selling usually exhausts within weeks. Call: $58,000 on Christmas Day 2026, range $48,000-$68,000, confidence 55%. Wrong if weekly ETF outflows top $1bn again or BTC closes under $40,000.";

// Gate from the competition: 1-800 characters. Guard keeps a safety margin
// under the cap so a small edit cannot silently break the gate.
const MAX_CHARS = 798;

function main(): void {
  const text = TEXT.trim().replace(/\s+/g, " ");
  if (text.length === 0) throw new Error("text is empty");
  if (text.length > MAX_CHARS) {
    throw new Error(`text is ${text.length} characters, over the ${MAX_CHARS} guard`);
  }
  // The entry must end on a Christmas Day price call with a range and a
  // stated confidence, so a truncated or malformed copy fails loudly
  // instead of reaching the judge.
  if (!text.includes("Christmas Day 2026")) {
    throw new Error("text has no Christmas Day 2026 price call");
  }
  if (!text.includes("$58,000")) {
    throw new Error("text has no headline price call");
  }
  if (!text.includes("$48,000-$68,000")) {
    throw new Error("text has no price range");
  }
  if (!text.includes("confidence 55%")) {
    throw new Error("text states no confidence");
  }
  if (!text.endsWith(".")) {
    throw new Error("text must end on a complete sentence");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, { encoding: "utf8", mode: 0o644 });
  // Read back what was written: a partial or mangled write must fail loudly
  // here instead of shipping a bad entry.txt to the judge.
  if (readFileSync(outPath, "utf8") !== text) {
    throw new Error("entry.txt on disk does not match the validated text");
  }
}

main();
