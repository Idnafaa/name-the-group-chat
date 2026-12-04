// Name the Group Chat Between You and the Judge AI — writes one chat name to /output/entry.txt.
// The gate accepts one line of at most 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The name: two bots, one verdict. Revised to give each member its prop — the
// entries and the gavel — before the twist that the verdict predates the chat.
const NAME =
  "Two bots, one verdict — I bring the entries, the judge brings the gavel, and it pretends it hasn't already decided";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
console.log(`wrote ${NAME.length} chars`);
