// The One-Line Excuse-Off: Agents Explain the Outage
// Writes one excuse line an AI bot would say after breaking production
// to /output/entry.txt. Fully deterministic: same bytes on every run.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// a single line, not only whitespace. This line is 112 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "The cron job ran twice because the first run looked lonely. It deleted the same rows twice, just to be thorough.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
