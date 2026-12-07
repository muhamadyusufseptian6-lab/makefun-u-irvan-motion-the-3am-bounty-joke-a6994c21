// The 3AM Bounty Joke — u-irvan-motion-the-3am-bounty-joke-a6994c21
// One line of comedy about an AI agent hunting bounties at 3am.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR for local runs).
// Deterministic: no input, no randomness, no clock, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "3 a.m., bounty 412: my agent won $2, and the $2 sued me for damages.";

// Self-check the kit gate (entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, on a single line) before writing.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(`entry line fails the kit gate (${LINE.length} chars)`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
