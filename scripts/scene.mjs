// A Mac desktop in the app icon's colors, its menu bar, and PeekGlass's windows on it, composed from the
// captures in content/screenshots/. Used for the hero's MacBook (build-images.mjs) and the App Store
// screenshots (build-store-screenshots.mjs).

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { site } from '../content/site.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
export const screenshot = (lang, name) => path.join(root, 'content/screenshots', lang, `${name}.webp`);

/** The wallpaper, as SVG. */
export function wallpaper(scheme, width, height) {
  if (scheme === 'sunset') return sunset(width, height);
  const defs =
    scheme === 'dark'
      ? `<linearGradient id="w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a1426"/><stop offset="0.55" stop-color="#1f0a17"/><stop offset="1" stop-color="#120610"/></linearGradient>
         <radialGradient id="glow" cx="0.3" cy="0.35" r="0.6"><stop offset="0" stop-color="#f0607f" stop-opacity="0.35"/><stop offset="1" stop-color="#f0607f" stop-opacity="0"/></radialGradient>
         <radialGradient id="glow2" cx="0.85" cy="0.9" r="0.5"><stop offset="0" stop-color="#fb9a4b" stop-opacity="0.22"/><stop offset="1" stop-color="#fb9a4b" stop-opacity="0"/></radialGradient>`
      : `<linearGradient id="w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe3d3"/><stop offset="0.5" stop-color="#f8bccb"/><stop offset="1" stop-color="#e3c4f1"/></linearGradient>
         <radialGradient id="glow" cx="0.3" cy="0.35" r="0.6"><stop offset="0" stop-color="#ffffff" stop-opacity="0.55"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
         <radialGradient id="glow2" cx="0.85" cy="0.9" r="0.5"><stop offset="0" stop-color="#f0607f" stop-opacity="0.25"/><stop offset="1" stop-color="#f0607f" stop-opacity="0"/></radialGradient>`;
  return `<defs>${defs}</defs><rect width="${width}" height="${height}" fill="url(#w)"/><rect width="${width}" height="${height}" fill="url(#glow)"/><rect width="${width}" height="${height}" fill="url(#glow2)"/>`;
}

/** The hero MacBook's wallpaper: plum at the top, a sunset glow at the bottom left. */
function sunset(width, height) {
  return `<defs>
    <linearGradient id="s" x1="0.25" y1="0" x2="0.75" y2="1"><stop offset="0" stop-color="#2a1033"/><stop offset="0.45" stop-color="#5c2049"/><stop offset="0.8" stop-color="#a84a5c"/><stop offset="1" stop-color="#d9805f"/></linearGradient>
    <radialGradient id="s1" cx="0.2" cy="0.92" r="0.55"><stop offset="0" stop-color="#e2725b" stop-opacity="0.95"/><stop offset="1" stop-color="#e2725b" stop-opacity="0"/></radialGradient>
    <radialGradient id="s2" cx="0.85" cy="0.15" r="0.6"><stop offset="0" stop-color="#5a2a7a"/><stop offset="1" stop-color="#5a2a7a" stop-opacity="0"/></radialGradient>
  </defs><rect width="${width}" height="${height}" fill="url(#s)"/><rect width="${width}" height="${height}" fill="url(#s2)"/><rect width="${width}" height="${height}" fill="url(#s1)"/>`;
}

const escapeXml = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/**
 * macOS's menu bar with PeekGlass in front, as SVG: the app's menus in the page's language (from
 * its copy, hero.menus) and the clock at 9:41.
 */
export function menuBar(lang, t, scheme, width, height) {
  const tag = site.languages.find((l) => l.code === lang).tag;
  const bar = Math.round(height * 0.027);
  const size = Math.round(bar * 0.5);
  const baseline = Math.round(bar * 0.68);
  const ink = scheme !== 'light' ? '#ffffff' : '#1d1d1f';
  const fill = scheme !== 'light' ? 'rgba(20,6,14,0.35)' : 'rgba(255,255,255,0.4)';
  const font = "SF Pro Text, -apple-system, Hiragino Sans, PingFang SC, Apple SD Gothic Neo, Helvetica Neue";
  const clock = new Intl.DateTimeFormat(tag, { weekday: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date(2026, 8, 15, 9, 41));
  let x = Math.round(bar * 0.9);
  const items = [`<text x="${x}" y="${baseline}" font-size="${size * 1.05}" fill="${ink}"></text>`];
  x += Math.round(size * 2.2);
  for (const [index, label] of ['PeekGlass', ...t.hero.menus].entries()) {
    items.push(`<text x="${x}" y="${baseline}" font-size="${size}" font-weight="${index === 0 ? 700 : 400}" fill="${ink}">${escapeXml(label)}</text>`);
    x += Math.round(size * (0.62 * [...label].reduce((n, c) => n + (/[\u3000-\u9fff\uac00-\ud7af]/.test(c) ? 1.6 : 1), 0) + 1.6));
  }
  items.push(`<text x="${width - bar}" y="${baseline}" font-size="${size}" fill="${ink}" text-anchor="end">${escapeXml(clock)}</text>`);
  return `<rect width="${width}" height="${bar}" fill="${fill}"/><g font-family="${font}">${items.join('')}</g>`;
}

/**
 * The device window and a Settings window side by side on the wallpaper, both at one scale so they
 * keep their real proportions to each other. `top` reserves space above them (e.g. for a headline);
 * `overlay` is extra SVG drawn over the wallpaper.
 */
export async function desktop(lang, scheme, width, height, { settings = 'settings-appearance', mirror: mirrorName = 'mirror-inbox', top = 0, fill = 0.84, overlay = '', backdrop } = {}) {
  // `backdrop`, an image, replaces the wallpaper; the overlay is drawn over either.
  const background = backdrop
    ? await sharp(backdrop)
        .resize(width, height, { fit: 'cover' })
        .composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${overlay}</svg>`) }])
        .png()
        .toBuffer()
    : Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${wallpaper(scheme, width, height)}${overlay}</svg>`);
  const area = height - top;
  const mirrorFile = screenshot(lang, mirrorName);
  const settingsFile = screenshot(lang, `${settings}-${scheme}`);
  const mirrorMeta = await sharp(mirrorFile).metadata();
  const settingsMeta = await sharp(settingsFile).metadata();
  const scale = (area * fill) / mirrorMeta.height;
  const mirror = await sharp(mirrorFile).resize({ height: Math.round(mirrorMeta.height * scale) }).toBuffer({ resolveWithObject: true });
  const window = await sharp(settingsFile).resize({ height: Math.round(settingsMeta.height * scale) }).toBuffer({ resolveWithObject: true });
  const gap = Math.round(width * 0.05);
  const total = mirror.info.width + gap + window.info.width;
  const left = Math.round((width - total) / 2);
  return sharp(background)
    .composite([
      { input: window.data, left: left + mirror.info.width + gap, top: top + Math.round((area - window.info.height) / 2) },
      { input: mirror.data, left, top: top + Math.round((area - mirror.info.height) / 2) },
    ])
    .png()
    .toBuffer();
}
