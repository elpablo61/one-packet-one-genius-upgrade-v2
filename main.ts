import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Fry the packet's own seasoning in lard with sliced garlic until it blooms brick-red, then flood it with broth for a smoky bowl that tastes like a ramen counter.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
