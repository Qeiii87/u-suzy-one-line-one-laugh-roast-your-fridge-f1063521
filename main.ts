// One Line, One Laugh: Roast Your Fridge
// Writes a single-line roast of a fridge to /output/entry.txt.
// Gate: UTF-8 text of 1-200 characters, one line, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My fridge keeps a crisper drawer where vegetables go to die — the lettuce in there has survived longer than my last three diets.";

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
  console.log(`wrote ${line.length} characters to /output/entry.txt`);
}

main();
