import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, 1-180 chars: the tare trick — fry the packet's own
// seasoning in lard with garlic, then build the broth on top of it.
const entry =
  "Fry the packet's own seasoning in lard with sliced garlic until it sizzles brick-red, then drown it in hot broth for a smoky bowl straight off a ramen counter.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
