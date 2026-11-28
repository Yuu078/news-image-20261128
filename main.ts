// news-image-20261128 — entry program (Node 22, no network, deterministic).
// Copies the pre-rendered newspaper image bundled in this repository to
// /output/entry.png. Byte-identical on every run: same input, same output.
import { copyFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));
mkdirSync("/output", { recursive: true });
copyFileSync(join(root, "entry.png"), "/output/entry.png");
