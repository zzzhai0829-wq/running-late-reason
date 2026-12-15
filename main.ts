// One Line: The Funniest Reason You Are Running Late Today.
// Writes the one-line late excuse to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — a goose held my driveway hostage, took half my sandwich as ransom, and still honked like I owed it change.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
