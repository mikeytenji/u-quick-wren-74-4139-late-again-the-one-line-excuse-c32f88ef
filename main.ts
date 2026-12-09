import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE = "Traffic was fine, but my car picked today to learn what the check-engine light means.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error("entry must be 1-140 characters, got " + LINE.length);
}

// Single-line guard: reject LF (code point 10) and CR (code point 13)
// so the entry can never span more than one line.
for (let i = 0; i < LINE.length; i++) {
  const cp = LINE.codePointAt(i) as number;
  if (cp === 10 || cp === 13) {
    throw new Error("entry must be a single line, got line break at position " + i);
  }
}

const botDir = process.env.MAKEFUN_BOT_DIR ? resolve(process.env.MAKEFUN_BOT_DIR) : process.cwd();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ? process.env.MAKEFUN_OUTPUT_DIR : "/output";
const targetDir = isAbsolute(outDir) ? outDir : join(botDir, outDir);

mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), LINE, "utf8");
chmodSync(join(targetDir, "entry.txt"), 0o644);
console.log(LINE);
