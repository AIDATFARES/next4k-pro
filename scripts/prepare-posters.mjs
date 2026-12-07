/**
 * Small movie & series posters for the Next4K on-demand strip.
 *   node scripts/prepare-posters.mjs
 * Source: D:/iptv img/movie (all) and D:/iptv img/filem (single posters only,
 * collages and duplicates skipped), interleaved. Output: public/images/posters/nxp-NN.webp (260×390, q90, 2× the display size).
 */
import sharp from 'sharp';
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'images', 'posters');
await mkdir(outDir, { recursive: true });
const pick = async (dir, skip = () => false) => (await readdir(dir)).filter((f) => /\.(webp|jpe?g|png)$/i.test(f) && !skip(f)).sort().map((f) => path.join(dir, f));
const movie = await pick('D:/iptv img/movie');
const filem = await pick('D:/iptv img/filem', (f) => /^original|\(1\)|^new-movie9-e1736574978899\.jpg\.webp$/.test(f));
const all = [];
for (let i = 0; i < Math.max(movie.length, filem.length); i += 1) { if (filem[i]) all.push(filem[i]); if (movie[i]) all.push(movie[i]); }
let n = 0;
for (const src of all.reverse().slice(0, 40)) {
  n += 1;
  await sharp(src).resize(260, 390, { fit: 'cover', position: 'top', kernel: 'lanczos3' }).sharpen({ sigma: 0.5 }).webp({ quality: 90 }).toFile(path.join(outDir, `nxp-${String(n).padStart(2, '0')}.webp`));
}
console.log('Posters written:', n);
