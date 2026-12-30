/** Compose screenshots into a labelled contact sheet: node scripts/contact-sheet.mjs <dir> <pattern> <out> [cols] [tileW] */
import sharp from "sharp";
import { readdirSync } from "node:fs";
import { join } from "node:path";
const [dir, pattern, out, cols = "4", tileW = "480"] = process.argv.slice(2);
const files = readdirSync(dir).filter((f) => f.includes(pattern) && f.endsWith(".png")).sort();
const tw = Number(tileW);
const first = await sharp(join(dir, files[0])).metadata();
const th = Math.round((first.height / first.width) * tw);
const c = Number(cols), rows = Math.ceil(files.length / c), label = 22;
const tiles = await Promise.all(
  files.map(async (f, i) => {
    const img = await sharp(join(dir, f)).resize(tw, th).toBuffer();
    const svg = Buffer.from(`<svg width="${tw}" height="${label}"><rect width="100%" height="100%" fill="#000"/><text x="6" y="16" font-size="14" fill="#fff" font-family="sans-serif">${f}</text></svg>`);
    return [{ input: img, left: (i % c) * tw, top: Math.floor(i / c) * (th + label) + label }, { input: svg, left: (i % c) * tw, top: Math.floor(i / c) * (th + label) }];
  }),
);
await sharp({ create: { width: c * tw, height: rows * (th + label), channels: 3, background: "#222" } }).composite(tiles.flat()).png().toFile(out);
console.log(out, files.length);
