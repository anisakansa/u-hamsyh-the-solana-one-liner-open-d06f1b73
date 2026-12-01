import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of copy pitching Solana to someone who has never used the network.
// Specific and true: Solana confirms a payment in about 400 milliseconds
// (roughly a blink) for a fee well under a cent — speed + near-zero cost,
// in plain words, with the surprise (the price) landing last.
const LINE =
  "Solana moves your money before you finish blinking \u2014 and it costs less than a penny.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Bounty gate: the entry must be exactly one line, 1-200 characters.
// Fail loudly instead of shipping an out-of-spec line.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(
    `one-liner must be a single line of 1-200 characters (got ${LINE.length})`,
  );
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
