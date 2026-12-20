// Mac App Store screenshots (2880 × 1800) in every language: PeekGlass's real windows (captured from
// the app, content/screenshots/) on the desktop of scene.mjs, under a headline from the site's copy
// (content/locales). The first one shows the iPhone itself too, from the hero's mock-up, so run
// `BEZELS=/Volumes npm run images` first. Written to store-screenshots/ (not committed); upload them
// in App Store Connect.
//
//   npm run store
//   ART=<folder> npm run store     on artwork instead of scene.mjs's wallpapers: 1-mirror, 2-finishes,
//                                  3-captures and 4-models (.png, .jpeg or .webp) in that folder, 16:10
//                                  and without text (made with Nano Banana in Gemini)

import { existsSync } from 'node:fs';
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { site } from '../content/site.js';
import { desktop, screenshot, wallpaper } from './scene.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, 'store-screenshots');
const [width, height] = [2880, 1800];
const top = 330;

const plain = (html) => html.replace(/<br[^>]*>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').replace(/([、。，]) /g, '$1').trim();
const escape = (s) => s.replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;');
const font = "-apple-system, 'SF Pro Display', 'Hiragino Sans', 'PingFang SC', 'Apple SD Gothic Neo', 'Helvetica Neue', Arial";

/** Roughly how wide `text` sets at size 1: CJK characters are about square, Latin ones about half. */
const em = (text) => [...text].reduce((sum, c) => sum + (/[　-鿿가-힯＀-￯]/.test(c) ? 1 : 0.56), 0);

function headline(text, scheme) {
  const color = scheme === 'dark' ? '#ffffff' : '#2a0d1c';
  const size = Math.min(118, Math.floor((width - 320) / em(text)));
  return `<text x="${width / 2}" y="250" text-anchor="middle" font-family="${font}" font-weight="700" font-size="${size}" letter-spacing="-2" fill="${color}">${escape(text)}</text>`;
}

/** The artwork for one screenshot from ART, if there is any. */
const art = (name) =>
  process.env.ART && ['png', 'jpeg', 'jpg', 'webp'].map((ext) => path.join(process.env.ART, `${name}.${ext}`)).find(existsSync);

/** The background (artwork or wallpaper) with the headline. */
async function canvas(name, scheme, text) {
  const backdrop = art(name);
  if (!backdrop) return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${wallpaper(scheme, width, height)}${headline(text, scheme)}</svg>`);
  const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${headline(text, scheme)}</svg>`);
  return sharp(backdrop).resize(width, height, { fit: 'cover' }).composite([{ input: overlay }]).png().toBuffer();
}

/** An image scaled to a height, with its width. */
async function scaled(file, h) {
  const { data, info } = await sharp(file).resize({ height: Math.round(h) }).png().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

/** Lays images side by side, bottom-aligned and centered, `gap` apart, on the canvas. */
async function row(background, images, gap, bottom = height - 80) {
  const total = images.reduce((sum, image) => sum + image.width, 0) + gap * (images.length - 1);
  let left = Math.round((width - total) / 2);
  const layers = images.map((image) => {
    const layer = { input: image.data, left, top: bottom - image.height };
    left += image.width + gap;
    return layer;
  });
  return sharp(background).composite(layers).png().toBuffer();
}

/**
 * The site's hero: an iPhone in front of a MacBook that shows the same screen in PeekGlass, from the
 * mock-ups `BEZELS=/Volumes npm run images` built (public/images/devices).
 */
async function mirroring(lang, text) {
  const devices = JSON.parse(await readFile(path.join(root, 'content/devices.json'), 'utf8'));
  const images = path.join(root, 'public/images/devices', lang);
  const scene = { width: 2300, top: top + 40 };
  const mac = await sharp(path.join(images, 'mac-dark-2200.webp')).resize({ width: Math.round(scene.width * 0.78) }).png().toBuffer({ resolveWithObject: true });
  const macLeft = Math.round((width - scene.width) / 2 + scene.width * 0.11);
  const box = devices.mac.screen;
  const screen = {
    left: macLeft + (mac.info.width * box.left) / 100,
    top: scene.top + (mac.info.height * box.top) / 100,
    width: (mac.info.width * box.width) / 100,
    height: (mac.info.height * box.height) / 100,
  };
  const window = await scaled(screenshot(lang, 'mirror-inbox'), screen.height * 0.8);
  const phone = await sharp(path.join(images, 'phone-inbox-720.webp')).resize({ width: Math.round(scene.width * 0.2) }).png().toBuffer({ resolveWithObject: true });
  const phoneLeft = Math.round((width - scene.width) / 2 + scene.width * 0.73);
  const phoneTop = height - phone.info.height - 40;
  const shadow = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${phone.info.width + 240}" height="${phone.info.height + 240}"><defs><filter id="s"><feGaussianBlur stdDeviation="34"/></filter></defs><rect x="120" y="160" width="${phone.info.width}" height="${phone.info.height}" rx="${phone.info.width * 0.18}" fill="rgba(0,0,0,0.6)" filter="url(#s)"/></svg>`,
  );
  return sharp(await canvas('1-mirror', 'dark', text))
    .composite([
      { input: mac.data, left: macLeft, top: scene.top },
      { input: window.data, left: Math.round(screen.left + (screen.width - window.width) / 2), top: Math.round(screen.top + screen.height * 0.12) },
      { input: shadow, left: phoneLeft - 120, top: phoneTop - 120 },
      { input: phone.data, left: phoneLeft, top: phoneTop },
    ])
    .png()
    .toBuffer();
}

/** Five finishes, side by side. */
async function finishes(lang, text) {
  const area = height - top;
  const images = await Promise.all(['dark', 'titanium', 'orange', 'blue', 'lavender'].map((f) => scaled(screenshot(lang, `finish-${f}`), area * 0.66)));
  return row(await canvas('2-finishes', 'light', text), images, 60, height - Math.round(area * 0.16));
}

/** The iPad and the iPhone windows at the devices' real relative size (249.7 mm and 149.6 mm tall). */
async function models(lang, text) {
  const area = height - top;
  const ipad = await scaled(screenshot(lang, 'ipad'), area * 0.9);
  const iphone = await scaled(screenshot(lang, 'mirror-inbox'), area * 0.9 * (149.6 / 249.7));
  return row(await canvas('4-models', 'dark', text), [iphone, ipad], 140, height - Math.round(area * 0.05));
}

for (const { code } of site.languages) {
  const t = (await import(`../content/locales/${code}.js`)).default;
  const shots = [
    ['1-mirror', () => mirroring(code, plain(t.hero.title))],
    ['2-finishes', () => finishes(code, plain(t.frames.title))],
    ['3-captures', () => desktop(code, 'light', width, height, { settings: 'settings-captures', top, fill: 0.92, overlay: headline(plain(t.captures.title), 'light'), backdrop: art('3-captures') })],
    ['4-models', () => models(code, plain(t.how.title))],
  ];
  await mkdir(path.join(out, code), { recursive: true });
  for (const [name, make] of shots) {
    // Opaque, as App Store Connect requires.
    await sharp(await make()).flatten({ background: '#ffffff' }).png().toFile(path.join(out, code, `${name}.png`));
  }
  console.log(`${code}: ${shots.length} screenshots`);
}
