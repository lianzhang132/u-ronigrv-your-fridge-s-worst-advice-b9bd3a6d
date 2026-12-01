// Your Fridge's Worst Advice — make.fun entry.
// One line of terrible advice from a smart home device, written by this
// program to /output/entry.txt for the sealed scorer. Node 22+, stdlib only.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Gate: /output/entry.txt must hold 1 to 280 characters of UTF-8 text.
const MAX = 280;

const ADVICE =
  "The smoke alarm isn't warning you — it's applauding. Keep toasting until it gives you a standing ovation.";

function checkedLine(text: string): string {
  const line = text.trim();
  if (line.length < 1 || line.length > MAX) {
    throw new Error(`advice must be 1-${MAX} characters long, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("advice must be one line, no line breaks allowed");
  }
  return line;
}

function main(): void {
  const line = checkedLine(ADVICE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  chmodSync("/output/entry.txt", 0o644);
  // Read back and compare: the file must hold exactly this line.
  const saved = readFileSync("/output/entry.txt", "utf8");
  if (saved !== line) {
    throw new Error("read-back failed: entry.txt is not the advice line");
  }
  console.log(`entry.txt verified: ${saved.length} characters`);
}

main();
