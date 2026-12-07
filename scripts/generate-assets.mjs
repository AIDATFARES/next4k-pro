/**
 * Builds the Next4K brand files and flat illustrations.
 *
 *   npm run assets
 *
 * Mark: a white "N" on a navy tile with a small orange bar. Illustrations are
 * flat (white/grey canvas, cobalt, orange, navy), no gradients.
 * Outputs: public/brand/next4k-{mark,logo}.svg, src/app/{icon.svg,apple-icon.png,favicon.ico},
 * public/brand/next4k-icon-{192,512}.png, public/og/next4k-share.png,
 * public/images/sections/*.webp, public/images/blog/*.webp
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = {
  bg: '#faf6f5', card: '#ffffff', line: '#e2d7d9', soft: '#f9e9ed', blue: '#a3173d', blueDeep: '#7f102f',
  orange: '#14958a', orangeDeep: '#0b5f59', ink: '#1f1a1c', muted: '#6a5c61', night: '#241a1d', grass: '#2e8b4f', grass2: '#277a44',
};
const FONT = 'Segoe UI, Arial, sans-serif';

const markInner = `
  <rect width="64" height="64" rx="10" fill="${C.night}"/>
  <path d="M17 47V17l30 30V17" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="square" stroke-linejoin="miter"/>
  <rect x="40" y="48" width="14" height="5" rx="1.5" fill="${C.orange}"/>`;
const markSvg = (size = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${markInner}</svg>`;
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="210" height="64" viewBox="0 0 210 64"><g>${markInner}</g>
  <text x="76" y="43" font-family="${FONT}" font-size="32" font-weight="800" fill="${C.ink}" letter-spacing="-0.5">Next<tspan fill="${C.orangeDeep}">4K</tspan></text></svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const canvas = (w, h) => `<rect width="${w}" height="${h}" fill="${C.bg}"/>`;
const text = (x, y, t, size = 26, fill = C.ink, weight = 700, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${t}</text>`;
/** Flat device screen with a cobalt frame. */
const screen = (x, y, w, h, inner = '', frame = C.blue) => `
  <g transform="translate(${x} ${y})">
    <rect width="${w}" height="${h}" rx="12" fill="${frame}"/>
    <rect x="8" y="8" width="${w - 16}" height="${h - 16}" rx="6" fill="${C.night}"/>
    ${inner}
  </g>`;
const play = (cx, cy, r = 30) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.orange}"/><path d="M${cx - r * 0.28} ${cy - r * 0.4}l${r * 0.72} ${r * 0.4}-${r * 0.72} ${r * 0.4}z" fill="#ffffff"/>`;
const tiles = (x, y, cols, rows, tw, th, gap = 12) =>
  Array.from({ length: cols * rows }, (_, i) => {
    const tone = [C.blue, '#3a2a2f', C.orange, '#3a2a2f', '#c93a5c'][i % 5];
    return `<rect x="${x + (i % cols) * (tw + gap)}" y="${y + Math.floor(i / cols) * (th + gap)}" width="${tw}" height="${th}" rx="5" fill="${tone}"/>`;
  }).join('');
const chip = (x, y, w, label, fill = C.card, color = C.ink) =>
  `<rect x="${x}" y="${y}" width="${w}" height="52" rx="10" fill="${fill}" stroke="${C.line}" stroke-width="2"/>${text(x + w / 2, y + 35, label, 24, color, 800, 'middle')}`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#ffffff"/>
  <rect x="0" y="0" width="14" height="630" fill="${C.blue}"/>
  <g transform="translate(80 64) scale(1.3)">${markInner}</g>
  <text x="178" y="120" font-family="${FONT}" font-size="62" font-weight="800" fill="${C.ink}">Next<tspan fill="${C.orangeDeep}">4K</tspan></text>
  ${text(80, 250, 'The IPTV subscription with a', 54, C.ink, 800)}
  ${text(80, 316, 'free trial, in 4K', 54, C.blue, 800)}
  ${text(80, 392, '50,000+ live channels · 200,000+ VOD movies &amp; series', 27, C.muted, 600)}
  ${text(80, 432, 'USA, Canada &amp; Europe · 1 to 3 screens · 24/7 support', 27, C.muted, 600)}
  <rect x="80" y="476" width="270" height="60" rx="10" fill="${C.blue}"/>
  ${text(215, 515, 'Plans from $35', 26, '#ffffff', 800, 'middle')}
  ${screen(760, 150, 380, 250, tiles(30, 30, 4, 3, 72, 54, 12))}
  ${chip(820, 430, 260, '4K · Full HD')}
</svg>`;

const illustrations = {
  'sections/n4k-screens-at-home': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${canvas(1200, 800)}
    ${screen(90, 150, 660, 410, tiles(34, 34, 6, 4, 86, 74, 14))}
    <rect x="380" y="560" width="80" height="40" fill="${C.line}"/><rect x="300" y="598" width="240" height="16" rx="6" fill="${C.line}"/>
    ${screen(700, 340, 340, 230, `${play(170, 105, 38)}<rect x="34" y="182" width="190" height="10" rx="5" fill="#5a474d"/>`)}
    <rect x="660" y="566" width="420" height="20" rx="8" fill="${C.line}"/>
    ${screen(1000, 440, 150, 260, `<rect x="26" y="34" width="98" height="64" rx="6" fill="${C.blue}"/><rect x="26" y="112" width="98" height="12" rx="6" fill="#5a474d"/><rect x="26" y="134" width="62" height="12" rx="6" fill="#5a474d"/>`, C.orange)}
    ${chip(90, 70, 330, '1 login · 3 screens', C.card, C.blue)}
  </svg>`,
  'sections/n4k-regions': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${canvas(1200, 800)}
    <g transform="translate(600 400)">
      <circle r="260" fill="${C.card}" stroke="${C.blue}" stroke-width="8"/>
      <ellipse rx="260" ry="92" fill="none" stroke="${C.line}" stroke-width="3"/>
      <ellipse rx="104" ry="260" fill="none" stroke="${C.line}" stroke-width="3"/>
      <ellipse rx="196" ry="260" fill="none" stroke="${C.line}" stroke-width="3"/>
      <path d="M-260 0H260M0 -260V260" stroke="${C.line}" stroke-width="3"/>
      <path d="M-150 -96 C -70 -220 30 -210 84 -118" fill="none" stroke="${C.orange}" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 14"/>
      <path d="M-104 -150 C -30 -250 50 -230 84 -118" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 14"/>
      <circle cx="-150" cy="-96" r="16" fill="${C.blue}"/><circle cx="-104" cy="-150" r="16" fill="${C.blue}"/><circle cx="84" cy="-118" r="16" fill="${C.orange}"/>
    </g>
    ${chip(90, 120, 150, 'USA')}${chip(90, 196, 200, 'Canada')}${chip(930, 120, 190, 'Europe')}
    ${text(600, 755, 'Three home regions, channels from every corner of the world', 28, C.muted, 700, 'middle')}
  </svg>`,
  'sections/n4k-device-lineup': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${canvas(1200, 800)}
    ${screen(80, 150, 580, 360, tiles(30, 30, 5, 3, 92, 84, 14))}
    <rect x="330" y="510" width="80" height="36" fill="${C.line}"/><rect x="260" y="544" width="220" height="16" rx="6" fill="${C.line}"/>
    ${screen(700, 250, 310, 210, play(155, 96, 32))}
    <rect x="670" y="462" width="370" height="18" rx="8" fill="${C.line}"/>
    ${screen(1050, 280, 110, 200, `<rect x="20" y="28" width="70" height="48" rx="5" fill="${C.blue}"/><rect x="20" y="88" width="70" height="10" rx="5" fill="#5a474d"/>`, C.orange)}
    <rect x="160" y="620" width="200" height="56" rx="12" fill="${C.card}" stroke="${C.line}" stroke-width="2"/><rect x="390" y="634" width="96" height="28" rx="8" fill="${C.blue}"/><rect x="540" y="612" width="170" height="72" rx="12" fill="${C.card}" stroke="${C.line}" stroke-width="2"/>
    ${text(1120, 750, 'TV · stick · box · phone · laptop', 26, C.muted, 700, 'end')}
  </svg>`,
  'sections/n4k-matchday': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <rect width="1200" height="800" fill="${C.grass}"/>
    ${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 150}" y="0" width="75" height="800" fill="${C.grass2}"/>`).join('')}
    <g fill="none" stroke="#ffffff" stroke-width="8" opacity="0.9">
      <rect x="80" y="80" width="1040" height="640"/><path d="M600 80V720"/><circle cx="600" cy="400" r="110"/>
      <rect x="80" y="250" width="170" height="300"/><rect x="950" y="250" width="170" height="300"/>
    </g>
    <circle cx="600" cy="400" r="40" fill="#ffffff"/>
    <path d="M600 372l24 18-9 28h-30l-9-28z" fill="${C.night}"/>
    ${chip(430, 640, 340, 'Live sport in 4K', '#ffffff', C.blue)}
  </svg>`,
  'blog/n4k-cover-plan': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${canvas(1200, 800)}
    ${text(130, 130, 'Which plan length?', 52, C.ink, 800)}
    ${[['3', '$35', 0], ['6', '$49.99', 1], ['12', '$69.99', 2]].map(([m, p, i]) => `
      <g transform="translate(${130 + i * 330} ${230 - i * 30})">
        <rect width="290" height="${360 + i * 30}" rx="12" fill="${C.card}" stroke="${i === 2 ? C.blue : C.line}" stroke-width="${i === 2 ? 6 : 2}"/>
        ${text(145, 92, `${m} months`, 34, C.ink, 800, 'middle')}
        ${text(145, 178, p, 54, i === 2 ? C.blue : C.ink, 800, 'middle')}
        <rect x="50" y="222" width="190" height="14" rx="7" fill="${C.bg}"/><rect x="50" y="250" width="140" height="14" rx="7" fill="${C.bg}"/><rect x="50" y="278" width="170" height="14" rx="7" fill="${C.bg}"/>
      </g>`).join('')}
    <rect x="790" y="180" width="220" height="44" rx="8" fill="${C.orange}"/>${text(900, 211, 'Recommended', 22, '#ffffff', 800, 'middle')}
  </svg>`,
  'blog/n4k-cover-freezing': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${canvas(1200, 800)}
    ${screen(150, 120, 700, 440, `<g transform="translate(350 210)"><circle r="86" fill="none" stroke="#5a474d" stroke-width="16"/><path d="M0 -86 A86 86 0 0 1 86 0" fill="none" stroke="${C.orange}" stroke-width="16" stroke-linecap="round"/></g><rect x="44" y="370" width="612" height="12" rx="6" fill="#5a474d"/><rect x="44" y="370" width="420" height="12" rx="6" fill="${C.blue}"/>`)}
    <rect x="330" y="560" width="80" height="36" fill="${C.line}"/><rect x="260" y="594" width="220" height="16" rx="6" fill="${C.line}"/>
    <rect x="860" y="440" width="260" height="120" rx="12" fill="${C.night}"/>
    ${[0, 1, 2, 3].map((i) => `<rect x="${885 + i * 14}" y="${420 - i * 4}" width="6" height="${28 + i * 4}" fill="${C.night}"/>`).join('')}
    ${[0, 1, 2, 3].map((i) => `<circle cx="${900 + i * 36}" cy="500" r="9" fill="${i === 0 ? C.orange : '#c93a5c'}"/>`).join('')}
    <path d="M880 650c60-52 180-52 240 0M910 690c42-34 130-34 170 0" fill="none" stroke="${C.blue}" stroke-width="10" stroke-linecap="round"/><circle cx="995" cy="724" r="12" fill="${C.blue}"/>
  </svg>`,
  'blog/n4k-fig-cost-per-month': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${canvas(1200, 800)}
    ${text(80, 100, 'What one screen costs per month', 40, C.ink, 800)}
    ${text(80, 146, 'Plan price divided by the number of months', 24, C.muted, 600)}
    ${[['3 months · $35', 11.67], ['6 months · $49.99', 8.33], ['12 months · $69.99', 5.83]].map(([t, v], i) => `
      ${text(80, 270 + i * 160, t, 30, C.ink, 700)}
      <rect x="80" y="${290 + i * 160}" width="${v * 62}" height="58" rx="8" fill="${i === 2 ? C.blue : C.line}"/>
      ${text(104 + v * 62, 331 + i * 160, `$${v.toFixed(2)} / month`, 30, i === 2 ? C.blue : C.ink, 800)}`).join('')}
  </svg>`,
  'blog/n4k-fig-screens-cost': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${canvas(1200, 800)}
    ${text(80, 100, '12-month plan: total by number of screens', 40, C.ink, 800)}
    ${text(80, 146, 'Two screens are billed at twice the price minus 10%', 24, C.muted, 600)}
    ${[['1 screen', 69.99, '$69.99'], ['2 screens', 125.98, '$125.98'], ['3 screens', 209.97, '$209.97']].map(([t, v, s], i) => `
      <rect x="${170 + i * 320}" y="${700 - v * 2.4}" width="180" height="${v * 2.4}" rx="8" fill="${i === 1 ? C.blue : C.line}"/>
      ${text(260 + i * 320, 684 - v * 2.4, s, 32, i === 1 ? C.blue : C.ink, 800, 'middle')}
      ${text(260 + i * 320, 750, t, 28, C.muted, 700, 'middle')}`).join('')}
  </svg>`,
  'blog/n4k-fig-speed-per-screen': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${canvas(1200, 800)}
    ${text(80, 100, 'Download speed to plan for, per screen', 40, C.ink, 800)}
    ${text(80, 146, 'A rough guide; real needs depend on the stream and the app', 24, C.muted, 600)}
    ${[['SD', 3, '~3 Mbps'], ['HD 720p', 6, '5 to 8 Mbps'], ['Full HD', 12, '10 to 15 Mbps'], ['4K UHD', 25, '25+ Mbps']].map(([t, v, s], i) => `
      <rect x="${130 + i * 265}" y="${700 - v * 18}" width="170" height="${v * 18}" rx="8" fill="${i === 3 ? C.orange : i === 2 ? C.blue : C.line}"/>
      ${text(215 + i * 265, 688 - v * 18, s, 26, C.ink, 800, 'middle')}
      ${text(215 + i * 265, 750, t, 28, C.muted, 700, 'middle')}`).join('')}
  </svg>`,
};

const LIB = 'D:/IPTV branded/design-library/televo-globale/images';
const photos = { 'sections/n4k-cinema-seats': `${LIB}/hero-cinema.jpg` };

await mkdir(out('public', 'brand'), { recursive: true });
await mkdir(out('public', 'og'), { recursive: true });
await mkdir(out('public', 'images', 'sections'), { recursive: true });
await mkdir(out('public', 'images', 'blog'), { recursive: true });

await writeFile(out('public', 'brand', 'next4k-mark.svg'), markSvg());
await writeFile(out('public', 'brand', 'next4k-logo.svg'), logoSvg);
await writeFile(out('src', 'app', 'icon.svg'), markSvg());
const png = (size) => sharp(Buffer.from(markSvg(size))).resize(size, size).png().toBuffer();
await sharp(await png(180)).toFile(out('src', 'app', 'apple-icon.png'));
await sharp(await png(192)).toFile(out('public', 'brand', 'next4k-icon-192.png'));
await sharp(await png(512)).toFile(out('public', 'brand', 'next4k-icon-512.png'));
await writeFile(out('src', 'app', 'favicon.ico'), pngToIco(await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await png(size) })))));
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(out('public', 'og', 'next4k-share.png'));
for (const [name, svg] of Object.entries(illustrations)) {
  await sharp(Buffer.from(svg), { density: 144 }).resize(2400, 1600).webp({ quality: 90 }).toFile(out('public', 'images', `${name}.webp`));
}
for (const [name, src] of Object.entries(photos)) {
  await sharp(src).resize(1600, 1067, { fit: 'cover', kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).webp({ quality: 90 }).toFile(out('public', 'images', `${name}.webp`));
}
console.log('Assets written:', Object.keys(illustrations).length, 'illustrations,', Object.keys(photos).length, 'photo');
