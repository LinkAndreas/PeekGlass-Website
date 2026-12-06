// A Mac desktop in the app icon's colors with PeekGlass's windows on it, composed from the captures in
// content/screenshots/. Used for the hero's MacBook (build-images.mjs) and the App Store screenshots
// (build-store-screenshots.mjs).

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
export const screenshot = (lang, name, scheme) => path.join(root, 'content/screenshots', lang, `${name}-${scheme}.webp`);

/** The wallpaper, as SVG. */
export function wallpaper(scheme, width, height) {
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

/**
 * The device window and a Settings window side by side on the wallpaper, both at one scale so they
 * keep their real proportions to each other. `top` reserves space above them (e.g. for a headline);
 * `overlay` is extra SVG drawn over the wallpaper.
 */
export async function desktop(lang, scheme, width, height, { settings = 'settings-appearance', top = 0, fill = 0.84, overlay = '' } = {}) {
  const background = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${wallpaper(scheme, width, height)}${overlay}</svg>`,
  );
  const area = height - top;
  const mirrorFile = screenshot(lang, 'mirror', scheme);
  const settingsFile = screenshot(lang, settings, scheme);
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
