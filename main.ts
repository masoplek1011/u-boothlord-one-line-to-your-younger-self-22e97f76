import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One line to my younger self. Written in this build session.
const LINE =
  "At sixteen you lent Budi 500,000 rupiah and never saw it again — you will forgive him in a year and yourself in ten.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

// Self-check gate: 1-200 characters, a single line, not only whitespace,
// exactly one sentence ending with a period.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  console.error(`entry must be 1-200 characters, got ${chars}`);
  process.exit(1);
}
if (LINE.includes("\r") || LINE.includes("\n")) {
  console.error("entry must be a single line");
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("entry must not be only whitespace");
  process.exit(1);
}
if (!LINE.endsWith(".") || LINE.split(".").length - 1 !== 1) {
  console.error("entry must be exactly one sentence ending with a period");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
