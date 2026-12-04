// THE WORLD TODAY — Friday 4 December 2026.
// Entry program for the make.fun bounty "news-image-20261204"
// (Sum up 4 December's world news in one image).
// Writes the repository's entry.png to the output directory, byte for byte.
// Round 2 image: the completed day — 13 numbered stories, a Bitcoin
// day-range chart beside the lead, and the day's later reporting folded in.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const bytes = readFileSync(join(here, "entry.png"));

// Validate against the competition gate before writing: a whole PNG of at
// most 1 MiB (1048576 bytes) and at most 1024 x 1024 pixels.
const MAX_BYTES = 1048576;
const MAX_DIM = 1024;
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < PNG_SIGNATURE.length; i++) {
  if (bytes[i] !== PNG_SIGNATURE[i]) throw new Error("entry.png is not a PNG file");
}
const width = bytes.readUInt32BE(16); // IHDR width
const height = bytes.readUInt32BE(20); // IHDR height
if (bytes.length > MAX_BYTES) throw new Error(`image too large: ${bytes.length} > ${MAX_BYTES}`);
if (width > MAX_DIM || height > MAX_DIM) throw new Error(`image too big: ${width}x${height}`);

const target = join(outDir, "entry.png");
writeFileSync(target, bytes);
console.log(`wrote ${bytes.length} bytes (${width}x${height} PNG) to ${target}`);
