import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const IMAGE_FILE = "entry.png";

// "THE WORLD TODAY" — 3 December 2026 front page, held in this repo as
// entry.png. The program copies it byte-for-byte to the output directory.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
const image = readFileSync(join(here, IMAGE_FILE));
const outPath = join(outDir, IMAGE_FILE);
writeFileSync(outPath, image);

// Read the output back and confirm it is byte-for-byte the source image,
// so a partial or corrupted write fails loudly instead of silently.
const written = readFileSync(outPath);
if (!written.equals(image)) {
  throw new Error("output does not match the source image byte-for-byte");
}
