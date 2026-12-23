// one-line-cheeseburger
// A McDonald's-style cheeseburger recipe in a single line.
// Entered on make.fun — free entry, no dependencies, plain Node TypeScript.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Classic fast-food build, in cooking order: toasted bun, thin salty
// patty, American cheese melted over it, then the sharp trio of
// pickles, diced onion and ketchup-mustard. The final wrap is the
// step that steams the bun soft and marries cheese to patty.
const RECIPE =
  "Toast a warm soft bun; sear a salty 45g beef patty thin till crisp-edged, melt American cheese over it, add pickles, diced onion, ketchup, mustard; wrap 1 min.";

const MAX_LENGTH = 160;

function validate(line: string): void {
  if (!line || line.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n\t]/.test(line) || /[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must be a single printable line");
  }
  if (line.length > MAX_LENGTH) {
    throw new Error(`entry is ${line.length} characters, limit is ${MAX_LENGTH}`);
  }
  // The brief asks for a cheeseburger recipe: bun, patty and cheese
  // must all be named, or the line is off-subject.
  for (const word of ["bun", "patty", "cheese"]) {
    if (!line.toLowerCase().includes(word)) {
      throw new Error(`entry must name the ${word}`);
    }
  }
}

function main(): void {
  validate(RECIPE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });

  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, `${RECIPE}\n`, { encoding: "utf8" });

  console.log(RECIPE);
  console.log(`[${RECIPE.length}/${MAX_LENGTH} chars] written to ${entryPath}`);
}

main();
