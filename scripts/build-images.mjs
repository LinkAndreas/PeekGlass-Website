// Builds the site's images from content/: icons, the Mac and Settings mockups, and the social preview.
//
//   npm run images                     icons, Settings windows and social preview (keeps the Mac mockups)
//   BEZELS=/Volumes npm run images     also the Mac mockups, with Bezel-MacBook-Neo mounted there
//
// Screenshots live in content/screenshots/<language>/<window>-<light|dark>.webp, taken from the app
// in that language and appearance (its demo mode, see README.md): the device window (mirror) and the
// Settings tabs (settings-<tab>), each captured with its own window shadow on a transparent background.

import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { site } from '../content/site.js';
import { desktop } from './scene.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const brand = path.join(root, 'content/brand');
const screensIn = path.join(root, 'content/screenshots');
const publicDir = path.join(root, 'public');
const devicesOut = path.join(publicDir, 'images/devices');
const languages = site.languages.map((l) => l.code);
const schemes = ['light', 'dark'];
const screenshot = (lang, name, scheme) => path.join(screensIn, lang, `${name}-${scheme}.webp`);

await mkdir(path.join(publicDir, 'images'), { recursive: true });

// ---- Icons -----------------------------------------------------------------------------------
// The square icon (its layers, flat) for iOS, which rounds it itself; the rounded one, as macOS
// renders it, wherever the page shows it.
const iconSquare = path.join(brand, 'icon.png');
const iconRounded = path.join(brand, 'icon-rounded.png');
await sharp(iconSquare).resize(180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));
await sharp(iconRounded).resize(64).png().toFile(path.join(publicDir, 'favicon.png'));
await sharp(iconRounded).resize(256).webp({ quality: 90 }).toFile(path.join(publicDir, 'images/icon-256.webp'));
console.log('Icons written to public/.');

// ---- Mockups ---------------------------------------------------------------------------------
const manifestFile = path.join(root, 'content/devices.json');
const manifest = existsSync(manifestFile) ? JSON.parse(await readFile(manifestFile, 'utf8')) : {};

async function writeSizes(image, outBase, widths) {
  for (const w of widths) {
    await sharp(image).resize({ width: w }).webp({ quality: 86, alphaQuality: 90, effort: 6 }).toFile(`${outBase}-${w}.webp`);
  }
}

// Settings windows: the screenshots as they are, shadow included.
const settings = { screens: ['settings-appearance', 'settings-captures'], widths: [520, 1040] };
for (const lang of languages) {
  await mkdir(path.join(devicesOut, lang), { recursive: true });
  for (const name of settings.screens) {
    for (const scheme of schemes) {
      await writeSizes(screenshot(lang, name, scheme), path.join(devicesOut, lang, `${name}-${scheme}`), settings.widths);
    }
  }
}
{
  const { width, height } = await sharp(screenshot('en', settings.screens[0], 'light')).metadata();
  manifest.settings = { width, height, widths: settings.widths };
}
console.log(`settings: ${settings.screens.length} windows per language`);

// The Mac: the desktop composited into Apple's official bezel. The bezels come from Apple Design
// Resources (developer.apple.com/design/resources) and are licensed for mock-ups only — they must
// not be extracted or redistributed on their own. So the bare bezel is never copied into this
// repository; only the finished, flattened mockups are.
const mac = { bezel: 'Bezel-MacBook-Neo/PNG/MacBook Neo - Silver.png', screens: ['mac-desktop'], widths: [900, 1600, 2200] };

/** The bezel's transparent screen area: the region connected to the image center. */
async function screenArea(file) {
  const { data, info } = await sharp(file).ensureAlpha().extractChannel(3).raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const inside = new Uint8Array(w * h);
  const start = (h >> 1) * w + (w >> 1);
  const stack = [start];
  inside[start] = 1;
  let x0 = w, x1 = 0, y0 = h, y1 = 0;
  while (stack.length) {
    const i = stack.pop();
    const x = i % w, y = (i / w) | 0;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    for (const [j, ok] of [[i - 1, x > 0], [i + 1, x < w - 1], [i - w, y > 0], [i + w, y < h - 1]]) {
      if (ok && !inside[j] && data[j] < 128) { inside[j] = 1; stack.push(j); }
    }
  }
  // Grow the area a few pixels under the bezel's anti-aliased inner edge, so no seam shows.
  const grown = new Uint8Array(inside);
  for (let pass = 0; pass < 3; pass++) {
    const source = new Uint8Array(grown);
    for (let i = 0; i < w * h; i++) {
      if (source[i]) continue;
      const x = i % w;
      if ((x > 0 && source[i - 1]) || (x < w - 1 && source[i + 1]) || source[i - w] || source[i + w]) grown[i] = 1;
    }
  }
  // The device's own outline (opaque pixels), so mockups are cropped to the product itself.
  let bx0 = w, bx1 = 0, by0 = h, by1 = 0;
  for (let i = 0; i < w * h; i++) {
    if (data[i] < 128) continue;
    const x = i % w, y = (i / w) | 0;
    bx0 = Math.min(bx0, x); bx1 = Math.max(bx1, x); by0 = Math.min(by0, y); by1 = Math.max(by1, y);
  }
  const bounds = { left: bx0, top: by0, width: bx1 - bx0 + 1, height: by1 - by0 + 1 };
  return { width: w, height: h, left: x0, top: y0, screenWidth: x1 - x0 + 1, screenHeight: y1 - y0 + 1, mask: grown, bounds };
}

async function inBezel(bezelFile, area, screen) {
  const { width, height, left, top, mask } = area;
  const layer = await sharp({ create: { width, height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: screen, left, top }])
    .raw()
    .toBuffer();
  for (let i = 0; i < width * height; i++) layer[i * 4 + 3] = mask[i] ? layer[i * 4 + 3] : 0;
  const composited = await sharp(layer, { raw: { width, height, channels: 4 } }).composite([{ input: bezelFile }]).png().toBuffer();
  return sharp(composited).extract(area.bounds).png().toBuffer();
}

const bezelFile = process.env.BEZELS && path.join(process.env.BEZELS, mac.bezel);
if (bezelFile && existsSync(bezelFile)) {
  const area = await screenArea(bezelFile);
  for (const lang of languages) {
    for (const scheme of schemes) {
      const screen = await desktop(lang, scheme, area.screenWidth, area.screenHeight);
      const mockup = await inBezel(bezelFile, area, screen);
      await writeSizes(mockup, path.join(devicesOut, lang, `mac-desktop-${scheme}`), mac.widths);
    }
  }
  manifest.mac = { width: area.bounds.width, height: area.bounds.height, widths: mac.widths };
  console.log(`mac: screen ${area.screenWidth}×${area.screenHeight} at ${area.left},${area.top}`);
} else {
  console.log('mac: BEZELS not set or bezel not found — kept the existing Mac mockups.');
}

await writeFile(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);

// ---- Social preview (1200×630) ---------------------------------------------------------------
// The app icon's colors, with the device window beside the name.
const iconData = `data:image/png;base64,${(await sharp(iconRounded).resize(224).png().toBuffer()).toString('base64')}`;
const mirror = await sharp(screenshot('en', 'mirror', 'dark')).resize({ height: 560 }).png().toBuffer({ resolveWithObject: true });
const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#3a1426"/><stop offset="1" stop-color="#14060c"/></linearGradient>
    <radialGradient id="glow" cx="930" cy="330" r="420" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#f0607f" stop-opacity="0.45"/><stop offset="1" stop-color="#f0607f" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <image href="${iconData}" x="80" y="92" width="112" height="112"/>
  <text x="80" y="300" font-family="SF Pro Display, Helvetica Neue, Arial" font-weight="700" font-size="84" fill="#ffffff" letter-spacing="-2">PeekGlass</text>
  <text x="82" y="362" font-family="SF Pro Display, Helvetica Neue, Arial" font-weight="500" font-size="34" fill="#ffffff" fill-opacity="0.85">Your iPhone, on your Mac.</text>
  <text x="82" y="430" font-family="SF Pro Display, Helvetica Neue, Arial" font-weight="600" font-size="24" fill="#ffb07a" letter-spacing="1">MIRROR · SCREENSHOTS · RECORDINGS</text>
</svg>`;
await sharp(Buffer.from(og))
  .composite([{ input: mirror.data, left: 930 - Math.round(mirror.info.width / 2), top: 35 }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(publicDir, 'og-image.png'));
console.log('Social preview written to public/og-image.png.');
