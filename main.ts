import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = "/output/entry.png";

// Deterministic entry: the same committed image bytes every run.
mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
console.log("entry.png written to /output/entry.png");
