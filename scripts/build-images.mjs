// Builds the site's images from content/: icons, the Mac and Settings mockups, and the social preview.
//
//   npm run images                     icons, windows and social preview (keeps the MacBook and iPhone mock-ups)
//   BEZELS=/Volumes npm run images     also the hero's MacBook and iPhone, with Apple's Bezel-MacBook-Neo and
//                                      Bezel-iPhone-17 disk images mounted there
//   PHONE_BEZEL=<png> npm run images   also the hero's iPhone, in that bezel
//
// Captures live in content/screenshots/<language>/, taken from the app in that language (its demo
// mode, see README.md and scripts/capture/capture.sh), with DemoPhone's screens (tools/DemoPhone).

import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { site } from '../content/site.js';
import { menuBar, wallpaper } from './scene.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const brand = path.join(root, 'content/brand');
const screensIn = path.join(root, 'content/screenshots');
const publicDir = path.join(root, 'public');
const devicesOut = path.join(publicDir, 'images/devices');
const languages = site.languages.map((l) => l.code);
const schemes = ['light', 'dark'];
const capture = (lang, name) => path.join(screensIn, lang, `${name}.webp`);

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

/** Writes `name` (a capture in content/screenshots) at each width, and records its size once. */
async function windowSizes(name, out, widths) {
  for (const lang of languages) {
    await mkdir(path.join(devicesOut, lang), { recursive: true });
    await writeSizes(capture(lang, name), path.join(devicesOut, lang, out ?? name), widths);
  }
  const { width, height } = await sharp(capture('en', name)).metadata();
  manifest[out ?? name] = { width, height, widths };
}

// The hero's device windows exactly as captured (no shadow; the page adds its own). The rest of the
// page draws its frames in HTML and CSS (scripts/templates/demos.js).
for (const screen of ['player', 'activity', 'inbox']) await windowSizes(`mirror-${screen}`, null, [320, 640, 960]);
console.log('windows: mirrors');

// DemoPhone's screens on their own, for the live demo's iPhone, which draws its own frame.
for (const screen of ['player', 'activity', 'inbox']) await windowSizes(`phone-${screen}`, `screen-${screen}`, [300, 600]);
console.log('screens: demo iPhone');

// Apple's official bezels, from Apple Design Resources (developer.apple.com/design/resources). They
// are licensed for mock-ups only and must not be extracted or redistributed on their own, so the
// bare bezels are never copied into this repository; only finished, flattened mock-ups are.
const bezels = {
  mac: 'Bezel-MacBook-Neo/PNG/MacBook Neo - Silver.png',
  phone: 'Bezel-iPhone-17/PNG/iPhone 17 Pro/iPhone 17 Pro - Silver - Portrait.png',
};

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
  const fitted = await sharp(screen).resize(area.screenWidth, area.screenHeight, { fit: 'fill' }).toBuffer();
  const layer = await sharp({ create: { width, height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: fitted, left, top }])
    .raw()
    .toBuffer();
  for (let i = 0; i < width * height; i++) layer[i * 4 + 3] = mask[i] ? layer[i * 4 + 3] : 0;
  const composited = await sharp(layer, { raw: { width, height, channels: 4 } }).composite([{ input: bezelFile }]).png().toBuffer();
  return sharp(composited).extract(area.bounds).png().toBuffer();
}

/** The screen's place in the cropped mock-up, in percent, for the page to lay windows over it. */
const screenBox = (area) => {
  const pct = (v) => Math.round(v * 10000) / 100;
  return {
    left: pct((area.left - area.bounds.left) / area.bounds.width),
    top: pct((area.top - area.bounds.top) / area.bounds.height),
    width: pct(area.screenWidth / area.bounds.width),
    height: pct(area.screenHeight / area.bounds.height),
  };
};

const bezel = (name) => process.env.BEZELS && path.join(process.env.BEZELS, bezels[name]);
// PHONE_BEZEL, a bezel PNG, rebuilds the iPhone alone (without the MacBook's disk image).
const phoneBezel = process.env.PHONE_BEZEL || bezel('phone');
if (bezel('mac') && existsSync(bezel('mac'))) {
  // The hero's MacBook: an empty desktop (sunset or dawn wallpaper) with PeekGlass's menu bar. The page lays
  // the device window over it, so the window can change with the iPhone in front.
  const macArea = await screenArea(bezel('mac'));
  const widths = [900, 1600, 2200];
  for (const lang of languages) {
    const t = (await import(`../content/locales/${lang}.js`)).default;
    // Dark: a sunset; light: a dawn in the icon's pastels. The page swaps them with the appearance.
    for (const [scheme, paper] of [['dark', 'sunset'], ['light', 'light']]) {
      const screen = Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${macArea.screenWidth}" height="${macArea.screenHeight}">${wallpaper(paper, macArea.screenWidth, macArea.screenHeight)}${menuBar(lang, t, scheme, macArea.screenWidth, macArea.screenHeight)}</svg>`,
      );
      await writeSizes(await inBezel(bezel('mac'), macArea, screen), path.join(devicesOut, lang, `mac-${scheme}`), widths);
    }
  }
  manifest.mac = { width: macArea.bounds.width, height: macArea.bounds.height, widths, screen: screenBox(macArea) };
  console.log(`mac: screen ${macArea.screenWidth}×${macArea.screenHeight}`);
} else {
  console.log('Bezels: the MacBook\'s bezel not found (BEZELS) — kept the existing MacBook mockups.');
}

if (phoneBezel && existsSync(phoneBezel)) {
  // The iPhone in front, showing the same screens as the window.
  const phoneArea = await screenArea(phoneBezel);
  for (const lang of languages) {
    for (const screen of ['player', 'activity', 'inbox']) {
      await writeSizes(await inBezel(phoneBezel, phoneArea, capture(lang, `phone-${screen}`)), path.join(devicesOut, lang, `phone-${screen}`), [360, 720]);
    }
  }
  manifest.phone = { width: phoneArea.bounds.width, height: phoneArea.bounds.height, widths: [360, 720] };
  console.log(`phone: screen ${phoneArea.screenWidth}×${phoneArea.screenHeight}`);
} else {
  console.log('Bezels: the iPhone\'s bezel not found (BEZELS or PHONE_BEZEL) — kept the existing iPhone mockups.');
}

await writeFile(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);

// ---- Social preview (1200×630) ---------------------------------------------------------------
// The app icon's colors, with the device window beside the name.
const iconData = `data:image/png;base64,${(await sharp(iconRounded).resize(224).png().toBuffer()).toString('base64')}`;
const mirror = await sharp(capture('en', 'finish-orange')).resize({ height: 560 }).png().toBuffer({ resolveWithObject: true });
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
