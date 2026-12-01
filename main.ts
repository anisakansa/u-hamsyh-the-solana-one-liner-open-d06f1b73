import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of copy pitching Solana to someone who has never used the network.
// Specific and true: Solana confirms a payment in about 400 milliseconds
// (roughly a blink) for a fee well under a cent — speed + near-zero cost,
// in plain words, with the surprise (the price) landing last.
const LINE =
  "Solana moves your money before you finish blinking \u2014 and it costs less than a penny.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
