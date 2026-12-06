// Mac App Store screenshots (2880 × 1800) in every language: the app's windows on the desktop of
// scene.mjs, under a headline from the site's copy (content/locales). Written to store-screenshots/
// (not committed); upload them in App Store Connect.
//
//   npm run store

import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { site } from '../content/site.js';
import { desktop, screenshot, wallpaper } from './scene.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, 'store-screenshots');
const [width, height] = [2880, 1800];

const plain = (html) => html.replace(/<br[^>]*>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const escape = (s) => s.replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;');
const font = "-apple-system, 'SF Pro Display', 'Hiragino Sans', 'PingFang SC', 'Apple SD Gothic Neo', 'Helvetica Neue', Arial";

/** Roughly how wide `text` sets at size 1: CJK characters are about square, Latin ones about half. */
const em = (text) => [...text].reduce((sum, c) => sum + (/[\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]/.test(c) ? 1 : 0.56), 0);

function headline(text, scheme) {
  const color = scheme === 'dark' ? '#ffffff' : '#2a0d1c';
  const size = Math.min(118, Math.floor((width - 320) / em(text)));
  return `<text x="${width / 2}" y="250" text-anchor="middle" font-family="${font}" font-weight="700" font-size="${size}" letter-spacing="-2" fill="${color}">${escape(text)}</text>`;
}

/** The device window alone, larger, as it floats on the desktop. */
async function device(lang, scheme, text) {
  const top = 330;
  const mirrorFile = screenshot(lang, 'mirror', scheme);
  const meta = await sharp(mirrorFile).metadata();
  const h = Math.round((height - top) * 0.92);
  const mirror = await sharp(mirrorFile).resize({ height: h }).toBuffer({ resolveWithObject: true });
  const background = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${wallpaper(scheme, width, height)}${headline(text, scheme)}</svg>`);
  return sharp(background)
    .composite([{ input: mirror.data, left: Math.round((width - mirror.info.width) / 2), top: top + Math.round((height - top - h) / 2) }])
    .png()
    .toBuffer();
}

for (const { code } of site.languages) {
  const t = (await import(`../content/locales/${code}.js`)).default;
  const scheme = 'light';
  const shots = [
    ['1-mirror', () => desktop(code, scheme, width, height, { top: 330, fill: 0.92, overlay: headline(plain(t.hero.title), scheme) })],
    ['2-frame', () => device(code, 'dark', plain(t.frames.title))],
    ['3-captures', () => desktop(code, scheme, width, height, { settings: 'settings-captures', top: 330, fill: 0.92, overlay: headline(plain(t.captures.title), scheme) })],
    ['4-privacy', () => desktop(code, 'dark', width, height, { settings: 'settings-general', top: 330, fill: 0.92, overlay: headline(plain(t.privacy.title), 'dark') })],
  ];
  await mkdir(path.join(out, code), { recursive: true });
  for (const [name, make] of shots) {
    // Opaque, as App Store Connect requires.
    await sharp(await make()).flatten({ background: '#ffffff' }).png().toFile(path.join(out, code, `${name}.png`));
  }
  console.log(`${code}: ${shots.length} screenshots`);
}
