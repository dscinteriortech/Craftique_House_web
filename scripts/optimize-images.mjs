/**
 * Converts the original product photos (assets/products-src/*.jpg) into the
 * light WebP files the website actually serves (public/img/p/).
 *
 *   node scripts/optimize-images.mjs
 *
 * Two files per photo:   NAME.webp (full size)   NAME-480.webp (phones / cards)
 * Re-run this after adding or replacing photos in assets/products-src/.
 * The custom loader in src/lib/image-loader.ts picks the right one.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = path.join(process.cwd(), "assets/products-src");
const OUT = path.join(process.cwd(), "public/img/p");
fs.mkdirSync(OUT, { recursive: true });

const files = fs.readdirSync(SRC).filter((f) => /\.(jpe?g|png)$/i.test(f));
let before = 0;
let after = 0;

for (const f of files) {
  const name = f.replace(/\.[^.]+$/, "");
  const input = path.join(SRC, f);
  before += fs.statSync(input).size;

  const img = sharp(input).rotate();
  const { width = 0 } = await img.metadata();

  const full = path.join(OUT, `${name}.webp`);
  await img.clone().webp({ quality: 74, effort: 5 }).toFile(full);

  const small = path.join(OUT, `${name}-480.webp`);
  await img
    .clone()
    .resize({ width: Math.min(480, width), withoutEnlargement: true })
    .webp({ quality: 72, effort: 5 })
    .toFile(small);

  after += fs.statSync(full).size + fs.statSync(small).size;
}

const mb = (n) => (n / 1e6).toFixed(1) + " MB";
console.log(`${files.length} photos: originals ${mb(before)} -> ${mb(after)} (both sizes)`);
