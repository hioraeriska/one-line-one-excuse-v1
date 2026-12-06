// One Line, One Excuse — entry program.
//
// Writes exactly one sentence (the tournament-winning excuse) to
// /output/entry.txt. Deterministic by construction: no clock, no random
// numbers, no network, no subprocesses, no dynamic code. Standard
// library only.
//
// The output directory is /output in the grading sandbox. For a local
// run it can be pointed elsewhere with OUTPUT_DIR; the default is
// /output. The directory is created if missing; it is never deleted.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Our dragon is legally too similar to a Danish pastry, so we've delayed launch to re-skin 4,000 scales into legally distinct croissant-adjacent lumps.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
