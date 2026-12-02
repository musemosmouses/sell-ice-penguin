// Sell Ice to a Penguin in One Line: writes a single original sales
// pitch (one sentence, at most 199 characters) to entry.txt.
// The line is a fixed string: no randomness, no network, no clock, so
// the program is fully deterministic and writes byte-identical output
// on every run. The output directory comes from MAKEFUN_OUTPUT_DIR,
// falling back to a local out/ directory for manual runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, under the 199-character cap.
// Setup answers the penguin's core objection head-on ("you already live
// on ice") and turns it into the reason to buy; the laugh lands
// mid-line ("never been pooped on") and the close is social proof —
// the whole huddle asking where the ice came from.
const LINE =
  "You live on ice, so you know the difference: limited-edition reserve cubes, never been stood on, never been pooped on, and your whole huddle will ask where you got them.";

// The gate's hard ceiling, taken from the kit's competition.yaml:
// entry.txt must hold 1 to 199 characters, no more.
const MAX_CHARS = 199;

// Refuse to write an entry the gate would reject, instead of silently
// producing an invalid file: the length check runs before any output.
function checkLength(line: string): void {
  if (line.length > MAX_CHARS || line.trim().length === 0) {
    throw new Error(
      `entry length ${line.length} is outside 1..${MAX_CHARS} characters`,
    );
  }
}

checkLength(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
// Write the line exactly, with no trailing newline, so the file holds
// precisely the one sentence the judge reads.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");