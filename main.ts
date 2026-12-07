// cat-review: the honest review a cat would give its human.
//
// The program writes exactly one line of text to entry.txt: a two-star
// review covering the food service, the laptop that is now a bed, and the
// human's habit of sitting on the cat's warm spot and calling it work.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review itself: 118 characters, within the bounty's 1-120 limit.
const LINE =
  "Two stars. He feeds me on time, then sits on my laptop \u2014 the warm bed I trained him to leave open \u2014 and calls it work.";

// Guard the gate before writing: one line, 1-120 characters, not blank.
if (!LINE || LINE.length > 120 || LINE.includes("\n")) {
  throw new Error(`review line invalid: ${LINE.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
