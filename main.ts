// Cutest Cat Picture Showdown — make.fun bounty
// u-mfnakmal-cutest-cat-picture-showdown-f9f5e429
// Writes one AI-generated cat picture to /output/entry.png.
// Deterministic, no network, no secrets: the picture is vendored as cat.png
// and copied verbatim; the program only checks it against the gate.
//
// The picture: a tiny cream-and-ginger kitten wedged snugly into a small
// cardboard box slightly too small for it, caught mid-yawn with its pink
// mouth wide open and eyes squeezed shut, one soft paw draped over the
// box's edge, in soft golden morning window light. Two of the judge's own
// example ideas in one frame — mid-yawn and wedged into a box — with the
// kitten filling the frame, a clean uncluttered background, and a warm
// palette that suits the mood. 896x896, 918,038 bytes: inside the gate
// (whole PNG, at most 1 MiB, at most 1024x1024).
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "cat.png");
const buf = readFileSync(src);

// Gate: whole PNG, at most 1 MiB, at most 1024x1024 pixels.
if (buf.length > 1048576) {
  throw new Error(`entry.png too big: ${buf.length} bytes (max 1048576)`);
}
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!buf.subarray(0, 8).equals(pngMagic) || buf.toString("ascii", 12, 16) !== "IHDR") {
  throw new Error("cat.png is not a well-formed PNG (bad signature or IHDR)");
}
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png too large: ${width}x${height} (max 1024x1024)`);
}

mkdirSync("/output", { recursive: true });
copyFileSync(src, "/output/entry.png");
const out = statSync("/output/entry.png");
console.log(
  `Wrote /output/entry.png: ${width}x${height}, ${out.size} bytes`,
);
