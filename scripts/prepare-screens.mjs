/**
 * Prepares the real player screenshots for Next4K.
 *
 *   node scripts/prepare-screens.mjs
 *
 * Source: the owner's captures in D:/iptv img/tv (all but one, which shows a real person under a news headline) and four from D:/iptv img/player.
 * Each capture loses its top 58px (app title bar), is upscaled to 1920px wide
 * (lanczos3 + light sharpen) and saved as WebP q92. Sizes go to
 * src/data/screen-sizes.json for next/image.
 */
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TV = 'D:/iptv img/tv';
const PL = 'D:/iptv img/player';
const cap = (dir, stamp, ext = 'png') => path.join(dir, `Capture d'écran ${stamp}.${ext}`);

const map = {
  'n4k-uhd-series-wall': cap(TV, '2026-10-06 041844'),
  'n4k-anime-posters': cap(TV, '2026-10-06 041929'),
  'n4k-family-shows': cap(TV, '2026-10-06 041947'),
  'n4k-college-football': cap(TV, '2026-10-06 042134'),
  'n4k-nba-package': cap(TV, '2026-10-06 042242'),
  'n4k-baseball-feeds': cap(TV, '2026-10-06 042328'),
  'n4k-news-groups': cap(TV, '2026-10-06 042736'),
  'n4k-sports-desk': cap(TV, '2026-10-06 042811'),
  'n4k-motorsport': cap(TV, '2026-10-06 042934'),
  'n4k-soccer-night': cap(TV, '2026-10-06 043015'),
  'n4k-soccer-day': cap(TV, '2026-10-06 043025'),
  'n4k-prime-drama': cap(TV, '2026-11-28 133005'),
  'n4k-local-stations': cap(TV, '2026-11-28 133042'),
  'n4k-regional-feature': cap(TV, '2026-11-28 133108'),
  'n4k-hero-hockey': cap(TV, '2026-11-28 133143'),
  'n4k-us-news': cap(TV, '2026-11-28 134011'),
  'n4k-evening-series': cap(PL, '2026-10-05 182457', 'webp'),
  'n4k-action-film': cap(PL, '2026-10-05 182600', 'webp'),
  'n4k-animated-film': cap(PL, '2026-10-05 182701-optimized', 'webp'),
  'n4k-film-night': cap(PL, '2026-10-05 182737-optimized', 'webp'),
};

const sizes = {};
for (const [name, src] of Object.entries(map)) {
  const meta = await sharp(src).metadata();
  const cropped = await sharp(src).extract({ left: 0, top: 58, width: meta.width, height: meta.height - 58 }).toBuffer();
  const outFile = path.join(root, 'public', 'images', 'player', `${name}.webp`);
  const info = await sharp(cropped).resize({ width: 1920, kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).webp({ quality: 92 }).toFile(outFile);
  sizes[name] = [info.width, info.height];
}
await writeFile(path.join(root, 'src', 'data', 'screen-sizes.json'), `${JSON.stringify(sizes, null, 2)}\n`);
console.log('Screens written:', Object.keys(sizes).length);
