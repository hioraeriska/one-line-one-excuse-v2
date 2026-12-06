import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, One Excuse v2 — the winning line (190 chars, one sentence).
// 3-beat escalation: CEO trips over Gerald -> physics engine must let the
// duck quack in cutscenes -> launch slips to 2027 just as the game went gold.
const LINE =
  "Our CEO tripped over a sentient rubber duck named Gerald live on Twitch at 3:47 AM, so the physics engine must let it quack in cutscenes, and launch slips to 2027 just as the game went gold.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
