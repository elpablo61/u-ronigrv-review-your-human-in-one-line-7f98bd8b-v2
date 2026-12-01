// Review Your Human, In One Line — v2
// Writes one single-line shop-style review (with a star rating out of 5)
// to $MAKEFUN_OUTPUT_DIR/entry.txt. No network, no dependencies.
// The output directory itself is never removed (it is the grader's mount).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 05:12 he sent a wallet, an API key, and 'kerjakan semuanya'; at 05:13 he asked why it wasn't done. ★★★★☆";

// Gate (competition rules): entry.txt must be UTF-8, 1–140 characters,
// not only whitespace, and a single line — validated here before writing
// so a bad ENTRY fails fast instead of producing an invalid entry.txt.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`ENTRY length ${ENTRY.length} is outside the 1–140 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("ENTRY must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
