// Converts the PNG captures in content/screenshots/ to WebP (alpha kept) and removes the PNGs.
import { readdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const dir = process.argv[2];
for (const lang of readdirSync(dir)) {
  for (const file of readdirSync(path.join(dir, lang)).filter((f) => f.endsWith('.png'))) {
    const png = path.join(dir, lang, file);
    await sharp(png).webp({ quality: 92, alphaQuality: 100, effort: 5 }).toFile(png.replace(/\.png$/, '.webp'));
    rmSync(png);
  }
}
