// One Line, One Excuse.
//
// One sentence from the studio about why its biggest game slipped again.
// The grader tells the program where to put the sentence through
// MAKEFUN_OUTPUT_DIR; without it the file lands in /output. The program
// writes exactly one file and deletes nothing.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse = "Our dragon is legally too similar to a Danish pastry, so we've delayed launch to re-skin 4,000 scales into legally distinct croissant-adjacent lumps.";

function dropFolder(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function confirmDelivered(file: string): void {
  const back = readFileSync(file, "utf8");
  if (back !== excuse) {
    throw new Error("the excuse did not survive the trip to the file");
  }
}

function handOver(): void {
  const folder = dropFolder();
  const file = join(folder, "entry.txt");
  mkdirSync(folder, { recursive: true });
  writeFileSync(file, excuse, "utf8");
  confirmDelivered(file);
  console.log(excuse);
}

handOver();
