/**
 * Makes the small WebP copies of the photos in public/assets/real, and
 * src/data/image-manifest.json with their sizes. Runs before every build, so to
 * add a photo you only drop it in that folder. Unchanged photos are skipped.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const DIR = 'public/assets/real';
const MANIFEST = 'src/data/image-manifest.json';
const WIDTHS = [480, 800, 1200];

const old = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
const next = {};

for (const name of fs.readdirSync(DIR).sort()) {
  if (!/\.(jpe?g|png)$/i.test(name)) continue;
  const key = `assets/real/${name}`;
  const base = path.join(DIR, name.replace(/\.\w+$/, ''));
  const source = fs.readFileSync(path.join(DIR, name));
  const hash = crypto.createHash('sha256').update(source).digest('hex').slice(0, 12);
  const { width, height } = await sharp(source).metadata();
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, width)))];
  next[key] = { width, height, widths, hash };
  if (old[key]?.hash === hash && widths.every((w) => fs.existsSync(`${base}-${w}.webp`))) continue;
  for (const w of widths) {
    await sharp(source).resize({ width: w }).webp({ quality: 74, effort: 6 }).toFile(`${base}-${w}.webp`);
  }
  console.log(`images: ${name} → ${widths.join(', ')}`);
}

const json = `${JSON.stringify(next, null, 2)}\n`;
if (!fs.existsSync(MANIFEST) || fs.readFileSync(MANIFEST, 'utf8') !== json) fs.writeFileSync(MANIFEST, json);
