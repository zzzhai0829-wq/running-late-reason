// One line, no setup: the excuse has to land on first read, so the
// program writes exactly that line and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The turn is the toll: the goose is not an obstacle, it is running a
// checkpoint, and losing the staring contest is what cost the minutes.
const excuse =
  "Sorry I'm late — a goose blocked my driveway, won our staring contest, and charged me ten minutes as a toll.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
