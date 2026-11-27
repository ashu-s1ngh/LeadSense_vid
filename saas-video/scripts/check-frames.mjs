// Renders a composition as small PNG frames and reports what a viewer would
// notice but a still-frame review can miss: empty frames, frozen stretches and
// sudden jumps. Usage: node scripts/check-frames.mjs [CompositionId] [--strict]
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { inflateSync } from "node:zlib";

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const id = args.find((a) => !a.startsWith("--")) ?? "LeadSensePromo";
const dir = join("out", "qa", `frames-${id}`);

const FROZEN_RUN = 4; // identical frames in a row that count as a dead stretch
const END_HOLD = 15; // the plan allows the last 15 frames to be still

rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
execFileSync(
  "npx",
  [
    "remotion",
    "render",
    id,
    dir,
    "--sequence",
    "--image-format=png",
    "--scale=0.25",
    "--is-production=false",
    "--log=error",
  ],
  { stdio: ["ignore", "ignore", "inherit"] },
);

// Minimal PNG reader: 8-bit RGB or RGBA, not interlaced (what Remotion writes).
const readPng = (file) => {
  const data = readFileSync(file);
  let pos = 8;
  let width = 0;
  let height = 0;
  let channels = 0;
  const chunks = [];
  while (pos < data.length) {
    const length = data.readUInt32BE(pos);
    const type = data.toString("latin1", pos + 4, pos + 8);
    const body = data.subarray(pos + 8, pos + 8 + length);
    if (type === "IHDR") {
      width = body.readUInt32BE(0);
      height = body.readUInt32BE(4);
      const colorType = body[9];
      if (body[8] !== 8 || (colorType !== 2 && colorType !== 6) || body[12]) {
        throw new Error(`${file}: unsupported PNG format`);
      }
      channels = colorType === 2 ? 3 : 4;
    } else if (type === "IDAT") {
      chunks.push(body);
    }
    pos += 12 + length;
  }
  const raw = inflateSync(Buffer.concat(chunks));
  const stride = width * channels;
  const pixels = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const src = y * (stride + 1) + 1;
    const dst = y * stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= channels ? pixels[dst + x - channels] : 0;
      const b = y > 0 ? pixels[dst + x - stride] : 0;
      const c =
        x >= channels && y > 0 ? pixels[dst + x - stride - channels] : 0;
      let predictor = 0;
      if (filter === 1) predictor = a;
      else if (filter === 2) predictor = b;
      else if (filter === 3) predictor = (a + b) >> 1;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        predictor = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      pixels[dst + x] = (raw[src + x] + predictor) & 255;
    }
  }
  return { pixels, channels };
};

const isBlank = ({ pixels, channels }) => {
  for (let i = channels; i < pixels.length; i += channels) {
    for (let c = 0; c < 3; c++) {
      if (Math.abs(pixels[i + c] - pixels[c]) > 2) return false;
    }
  }
  return true;
};

const difference = (one, two) => {
  let sum = 0;
  for (let i = 0; i < one.pixels.length; i++) {
    sum += Math.abs(one.pixels[i] - two.pixels[i]);
  }
  return sum / one.pixels.length;
};

const ranges = (frames) => {
  const out = [];
  for (const f of frames) {
    const last = out[out.length - 1];
    if (last && last[1] === f - 1) last[1] = f;
    else out.push([f, f]);
  }
  return out.map(([a, b]) => (a === b ? `${a}` : `${a}-${b}`)).join(", ");
};

const files = readdirSync(dir)
  .filter((f) => f.endsWith(".png"))
  .sort();
const blank = [];
const frozen = [];
const jumps = [];
let previous = null;
let run = 0;
files.forEach((file, frame) => {
  const image = readPng(join(dir, file));
  if (isBlank(image)) blank.push(frame);
  if (previous) {
    const d = difference(previous, image);
    jumps.push({ frame, d });
    run = d === 0 ? run + 1 : 0;
    if (run >= FROZEN_RUN - 1 && frame < files.length - END_HOLD) {
      frozen.push(frame);
    }
  }
  previous = image;
});

const sorted = [...jumps].sort((a, b) => a.d - b.d);
const median = sorted[Math.floor(sorted.length / 2)]?.d ?? 0;
const biggest = sorted.slice(-5).reverse();

console.log(`${id}: ${files.length} frames checked at quarter size`);
console.log(`  empty frames (one flat colour): ${ranges(blank) || "none"}`);
console.log(
  `  frozen stretches (${FROZEN_RUN}+ equal frames, last ${END_HOLD} excused): ${ranges(frozen) || "none"}`,
);
console.log(
  `  typical change per frame: ${median.toFixed(2)}; biggest changes: ` +
    biggest.map((j) => `frame ${j.frame} (${j.d.toFixed(1)})`).join(", "),
);
console.log(
  "  A big change at a cut between beats means the hand-off frames do not match.",
);

const problems = blank.length + frozen.length;
if (problems && strict) {
  console.error(`FAILED in strict mode: ${problems} frame(s) to look at.`);
  process.exit(1);
}
