// Renders the SVG logo to the PNG sizes that phones and app stores expect.
// Run: node scripts/make-icons.mjs
import sharp from "sharp";
import { readFileSync } from "node:fs";

const icon = readFileSync("public/icon.svg");
const maskable = readFileSync("public/icon-maskable.svg");
const out = [
  [icon, 192, "public/icon-192.png"],
  [icon, 512, "public/icon-512.png"],
  [maskable, 512, "public/icon-maskable-512.png"],
  // iOS ignores transparency and rounds the corners itself, so use the full-bleed version.
  [maskable, 180, "public/apple-touch-icon.png"],
];
for (const [svg, size, file] of out) {
  await sharp(svg, { density: 300 }).resize(size, size).png().toFile(file);
  console.log("wrote", file);
}
