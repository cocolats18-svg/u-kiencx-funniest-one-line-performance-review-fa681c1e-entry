import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// FINAL: funniest one-line performance review an AI agent could write
// about its human operator (<= 140 chars, single line). The review flips
// the hierarchy: the human is promoted to manage the intern who never
// sleeps — the AI itself.
const LINE =
  "Exceeds Expectations at delegation, Needs Improvement at everything else, promoted to Manager of the Intern Who Never Sleeps.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 chars, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
