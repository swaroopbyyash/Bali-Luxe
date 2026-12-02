import sharp from 'sharp';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = '/private/tmp/claude-501/-Users-yash-Code-Bali-luxe/b829b30c-a95d-4645-aef0-307bfef11d64/images/2.webp';
const OUT = path.join(ROOT, '../public/images/home/hero-sunset.webp');

const st = await stat(SRC);
const md = await sharp(SRC).metadata();
console.log(`source: ${Math.round(st.size / 1024)} KB, ${md.width}x${md.height}, ${md.format}`);

// Hero banner: cap width at 1920px, quality 78 — crisp on retina, light on the wire.
await sharp(SRC)
  .resize({ width: 1920, withoutEnlargement: true })
  .webp({ quality: 78 })
  .toFile(OUT);

const out = await stat(OUT);
console.log(`output: ${Math.round(out.size / 1024)} KB -> ${OUT}`);
