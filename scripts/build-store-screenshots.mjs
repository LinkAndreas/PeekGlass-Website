// Mac App Store screenshots (2880 × 1800) in every language, each telling one thing PeekGlass does:
//
//   1-mirror    the iPhone in front of a Mac that shows it in PeekGlass
//   2-captures  the Captures settings and the screenshot they make
//   3-connect   plug in, unlock, there it is: the iPhone on a cable, and its window on the Mac
//   4-frames    the window is the device: iPad and iPhones in their finishes
//   5-simple    mirroring made simple: the icon, and what it takes (nothing)
//
// A headline from the site's copy and a line of explanation of its own (store in content/locales) sit beside PeekGlass's
// real windows (content/screenshots/) and the hero's mock-ups (public/images/devices: run
// `npm run images` with BEZELS or PHONE_BEZEL first). Written to store-screenshots/ (not committed);
// upload them in App Store Connect.
//
//   npm run store
//   ART=<folder> npm run store     on artwork instead of the site's light wallpaper: 1-mirror … 5-simple
//                                  (.png, .jpeg or .webp) in that folder, 16:10 and without text (made
//                                  with Nano Banana in Gemini)

import { existsSync } from 'node:fs';
import { mkdir, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { site } from '../content/site.js';
import { menuBar, screenshot, wallpaper } from './scene.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, 'store-screenshots');
const [width, height] = [2880, 1800];

const plain = (html) => html.replace(/<br[^>]*>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').replace(/([、。，]) /g, '$1').trim();
const escape = (s) => s.replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;');
const font = "-apple-system, 'SF Pro Display', 'Hiragino Sans', 'PingFang SC', 'Apple SD Gothic Neo', 'Helvetica Neue', Arial";
const ink = '#1d1d1f';
const muted = '#5b5660';
const accent = '#ef5f7a';

// ---- Text -----------------------------------------------------------------------------------------

const cjk = /[　-鿿가-힯＀-￯]/;
/** Roughly how wide `text` sets at size 1: CJK characters are about square, others about half (bold a bit more). */
const em = (text, bold) => [...text].reduce((sum, c) => sum + (cjk.test(c) ? 1 : c === ' ' ? 0.28 : bold ? 0.6 : 0.53), 0);

/** Pieces to break between: words whole, CJK characters one by one (closing punctuation stays with the one before). */
const tokens = (text) => text.match(/[　-鿿＀-￯][、。，！？」）]?|\s+|[^\s　-鿿＀-￯]+/gu) ?? [];

/** Breaks `text` into lines no wider than `max` at `size`. */
function wrap(text, size, max, bold) {
  const lines = [];
  let line = '';
  for (const token of tokens(text)) {
    const next = line + token;
    if (line.trim() && !/^\s+$/.test(token) && em(next.trimEnd(), bold) * size > max) {
      lines.push(line.trim());
      line = token;
    } else {
      line = next;
    }
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
}

/** The biggest size (up to `largest`) at which `parts` (each starting a line) wrap into at most `most` lines. */
function fit(parts, largest, max, most, bold) {
  for (let size = largest; size > 40; size -= 4) {
    const lines = parts.flatMap((part) => wrap(part, size, max, bold));
    if (lines.length <= most && lines.every((l) => em(l, bold) * size <= max)) return { size, lines };
  }
  return { size: 40, lines: parts.flatMap((part) => wrap(part, 40, max, bold)) };
}

/** The size at which `lines` fill `max` (the widest one), up to `largest`, in steps of 2. */
const sizeFor = (lines, largest, max) => Math.min(largest, Math.floor(max / Math.max(...lines.map((l) => em(l, true))) / 2) * 2);

/** `text` split into two lines between words, as evenly as it goes (none of them a lone short word). */
function balanced(text) {
  const words = text.split(' ');
  let best = null;
  for (let i = 1; i < words.length; i++) {
    const lines = [words.slice(0, i).join(' '), words.slice(i).join(' ')];
    if (lines.some((l) => !l.includes(' ') && [...l].length < 6)) continue;
    // A break after a comma or before a dash reads best: count it as a little narrower.
    const natural = /[,，]$/.test(lines[0]) || /^[—–]/.test(lines[1]) || /[—–]$/.test(lines[0]);
    const widest = Math.max(...lines.map((l) => em(l, true))) * (natural ? 0.85 : 1);
    if (!best || widest < best.widest) best = { lines, widest };
  }
  return best?.lines;
}

/**
 * A headline in one or two lines, as large as fits: its own lines (from the copy), or the whole of it
 * on one line, or split evenly between words. Three lines only if two would set it too small.
 */
function fitHeadline(parts, largest, max) {
  const whole = parts.join(cjk.test(parts.join('')) ? '' : ' ');
  const options = [[whole]];
  if (parts.length === 2) options.push(parts);
  if (whole.includes(' ')) options.push(balanced(whole));
  const best = options
    .filter(Boolean)
    .map((lines) => ({ lines, size: sizeFor(lines, largest, max) }))
    .sort((a, b) => b.size - a.size)[0];
  // The copy's own two lines ("Your iPhone. / Mirrored to your Mac.") unless they cost a lot of size.
  if (parts.length === 2) {
    const own = sizeFor(parts, largest, max);
    if (own >= 84 && own >= best.size * 0.85) return { lines: parts, size: own };
  }
  if (best.size >= 84) return best;
  return fit(parts, largest, max, 3, true);
}

/**
 * A headline's parts: where the copy breaks it (<br>); else in Chinese and Japanese after a comma or at a
 * zero-width space (a break hint), so lines don't split words; else after each sentence ("Plug in. / That’s it.").
 */
function headlineParts(html) {
  if (/<br/.test(html)) return html.split(/<br[^>]*>/).map(plain).filter(Boolean);
  const text = plain(html);
  if (/[　-鿿]/.test(text)) return text.split(/(?<=[、，])|\u200b/).map((p) => p.trim()).filter(Boolean);
  return text.split(/(?<=[.!?])\s+/);
}

/**
 * A headline with a line of explanation under it (and numbered steps, if given), as SVG: left-aligned
 * in a column at `x`, `column` wide, centered on `middle`, or centered on the canvas with `center`.
 */
function copy({ title, lede, meta, steps = [], x = 200, column = 1020, middle = height / 2, center = false, largest = 150 }) {
  const head = fitHeadline(headlineParts(title), largest, column);
  const sub = fit([plain(lede)], 60, column, 4, false);
  const headLead = Math.round(head.size * 1.1);
  const subLead = Math.round(sub.size * 1.38);
  const stepLead = 92;
  const gap = 64;
  const blockHeight = head.size + (head.lines.length - 1) * headLead + gap + sub.lines.length * subLead + (steps.length ? 40 + steps.length * stepLead : 0) + (meta ? 90 : 0);
  let y = Math.round(middle - blockHeight / 2 + head.size * 0.8);
  const anchor = center ? 'text-anchor="middle"' : '';
  const tx = center ? width / 2 : x;
  const parts = [];
  for (const line of head.lines) {
    parts.push(`<text x="${tx}" y="${y}" ${anchor} font-family="${font}" font-weight="700" font-size="${head.size}" letter-spacing="${(-head.size / 45).toFixed(1)}" fill="${ink}">${escape(line)}</text>`);
    y += headLead;
  }
  y += gap + sub.size - headLead;
  for (const line of sub.lines) {
    parts.push(`<text x="${tx}" y="${y}" ${anchor} font-family="${font}" font-size="${sub.size}" fill="${muted}">${escape(line)}</text>`);
    y += subLead;
  }
  if (meta) {
    y += 40 - subLead + 52;
    parts.push(`<text x="${tx}" y="${y}" ${anchor} font-family="${font}" font-weight="600" font-size="52" fill="${accent}">${escape(plain(meta))}</text>`);
  }
  if (steps.length) {
    y += 40;
    for (const [i, step] of steps.entries()) {
      parts.push(
        `<circle cx="${x + 32}" cy="${y - 18}" r="32" fill="${accent}"/>`,
        `<text x="${x + 32}" y="${y}" text-anchor="middle" font-family="${font}" font-weight="700" font-size="46" fill="#ffffff">${i + 1}</text>`,
        `<text x="${x + 96}" y="${y}" font-family="${font}" font-weight="600" font-size="52" fill="${ink}">${escape(plain(step))}</text>`,
      );
      y += stepLead;
    }
  }
  return parts.join('');
}

// ---- Pictures -------------------------------------------------------------------------------------

const svg = (body, w = width, h = height) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(w)}" height="${Math.round(h)}">${body}</svg>`);

/** The artwork for one screenshot from ART, if there is any. */
const art = (name) =>
  process.env.ART && ['png', 'jpeg', 'jpg', 'webp'].map((ext) => path.join(process.env.ART, `${name}.${ext}`)).find(existsSync);

/** The background: the artwork, washed out so the windows stand forward, or the site's light wallpaper. */
async function background(name) {
  const wash = `<rect width="${width}" height="${height}" fill="#ffffff" opacity="0.5"/>`;
  const backdrop = art(name);
  if (!backdrop) return sharp(svg(`${wallpaper('light', width, height)}${wash}`)).png().toBuffer();
  return sharp(backdrop).resize(width, height, { fit: 'cover' }).composite([{ input: svg(wash) }]).png().toBuffer();
}

/** An image scaled to a height or a width, with its size. */
async function scaled(file, { h, w }) {
  const { data, info } = await sharp(file).resize(w ? { width: Math.round(w) } : { height: Math.round(h) }).png().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

/** A soft shadow under a rounded rectangle at (left, top), as a layer. */
function shadow(left, top, w, h, { radius = 60, blur = 40, opacity = 0.28, dy = 30 } = {}) {
  const pad = blur * 3;
  return {
    input: svg(
      `<defs><filter id="s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${blur}"/></filter></defs><rect x="${pad}" y="${pad + dy}" width="${w}" height="${h}" rx="${radius}" fill="rgb(40,10,30)" fill-opacity="${opacity}" filter="url(#s)"/>`,
      w + pad * 2,
      h + pad * 2 + dy,
    ),
    left: Math.round(left - pad),
    top: Math.round(top - pad),
  };
}

/** An image at (left, top), with a shadow under it. */
const placed = (image, left, top, look) => [shadow(left, top, image.width, image.height, look), { input: image.data, left: Math.round(left), top: Math.round(top) }];

/** The layers (on the background), then the copy. Layers that would leave the canvas are drawn on a larger one and cropped. */
async function compose(name, layers, text) {
  const margin = 400;
  const big = await sharp(await background(name))
    .extend({ top: margin, bottom: margin, left: margin, right: margin, background: '#ffffff' })
    .composite(layers.map((layer) => ({ ...layer, left: layer.left + margin, top: layer.top + margin })))
    .png()
    .toBuffer();
  const pictured = await sharp(big).extract({ left: margin, top: margin, width, height }).png().toBuffer();
  return sharp(pictured).composite([{ input: svg(text) }]).png().toBuffer();
}

// ---- The screenshots ------------------------------------------------------------------------------

const devices = JSON.parse(await readFile(path.join(root, 'content/devices.json'), 'utf8'));
const mockups = (lang) => path.join(root, 'public/images/devices', lang);
const phoneMockup = (lang) => path.join(mockups(lang), 'phone-inbox-720.webp');

/** 1 — The iPhone in front of a MacBook that shows the same screen in PeekGlass. */
async function mirroring(lang, t) {
  const mac = await scaled(path.join(mockups(lang), 'mac-dark-2200.webp'), { w: 1560 });
  const macLeft = 1270;
  const macTop = Math.round((height - mac.height) / 2) - 60;
  const box = devices.mac.screen;
  const screen = {
    left: macLeft + (mac.width * box.left) / 100,
    top: macTop + (mac.height * box.top) / 100,
    width: (mac.width * box.width) / 100,
    height: (mac.height * box.height) / 100,
  };
  const window = await scaled(screenshot(lang, 'mirror-inbox'), { h: screen.height * 0.84 });
  const phone = await scaled(phoneMockup(lang), { h: 1080 });
  return compose(
    '1-mirror',
    [
      ...placed(mac, macLeft, macTop, { radius: 40, blur: 50, opacity: 0.22, dy: 40 }),
      { input: window.data, left: Math.round(screen.left + screen.width * 0.38 - window.width / 2), top: Math.round(screen.top + screen.height * 0.1) },
      ...placed(phone, 2330, height - phone.height - 60, { radius: phone.width * 0.17, blur: 36, opacity: 0.4, dy: 34 }),
    ],
    copy({ title: t.hero.title, lede: t.store.mirror }),
  );
}

/** 2 — Plug in, unlock, there it is: the iPhone on its cable, and the same screen in PeekGlass on the Mac. */
async function connecting(lang, t) {
  const phone = await scaled(phoneMockup(lang), { h: 1180 });
  const phoneLeft = 1310;
  const phoneTop = 170;
  // The Mac: a piece of its desktop, with PeekGlass's menu bar and the device window on the wallpaper.
  const mac = { left: 1990, top: 150, width: 800, height: 1430 };
  const window = await scaled(screenshot(lang, 'mirror-inbox'), { h: mac.height * 0.8 });
  const desk = await sharp(
    svg(
      `<defs><clipPath id="c"><rect width="${mac.width}" height="${mac.height}" rx="36"/></clipPath></defs>
       <g clip-path="url(#c)">${wallpaper('sunset', mac.width, mac.height)}${menuBar(lang, t, 'dark', mac.width * 1.25, mac.height)}</g>
       <rect x="2" y="2" width="${mac.width - 4}" height="${mac.height - 4}" rx="35" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="4"/>`,
      mac.width,
      mac.height,
    ),
  )
    .composite([{ input: window.data, left: Math.round((mac.width - window.width) / 2), top: Math.round(mac.height * 0.12) }])
    .png()
    .toBuffer();
  // The cable leaves the phone's port and swings down into the Mac.
  const px = Math.round(phoneLeft + phone.width / 2);
  const py = phoneTop + phone.height;
  // It ends under the Mac's edge, which covers its plug.
  const port = mac.left + 320;
  const route = `M ${px} ${py + 60} C ${px} ${py + 340}, ${port - 260} ${height - 50}, ${port - 70} ${height - 80} S ${port} ${mac.top + mac.height + 60}, ${port} ${mac.top + mac.height - 120}`;
  const cable = `<path d="${route}" fill="none" stroke="#cbc5cf" stroke-width="32" stroke-linecap="round"/>
    <path d="${route}" fill="none" stroke="#fdfcfd" stroke-width="24" stroke-linecap="round"/>
    <rect x="${px - 30}" y="${py - 14}" width="60" height="100" rx="18" fill="#f5f3f6" stroke="#cbc5cf" stroke-width="4"/>`;
  return compose(
    '3-connect',
    [
      { input: svg(cable), left: 0, top: 0 },
      ...placed({ data: desk, ...mac }, mac.left, mac.top, { radius: 36, blur: 46, opacity: 0.3, dy: 36 }),
      ...placed(phone, phoneLeft, phoneTop, { radius: phone.width * 0.17, blur: 36, opacity: 0.34, dy: 30 }),
    ],
    copy({ title: t.how.title, lede: t.store.connect, steps: t.how.steps.map((s) => s.title) }),
  );
}

/** 3 — The Captures settings, and the screenshot they make: the device on a sunset gradient, 4:5. */
async function capturing(lang, t) {
  const settings = await scaled(screenshot(lang, 'settings-captures-light'), { w: 1180 });
  const settingsLeft = 1270;
  const settingsTop = 160;
  const card = { width: 680, height: 850 };
  const device = await scaled(screenshot(lang, 'mirror-inbox'), { h: card.height * 0.76 });
  const result = await sharp(
    svg(
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="#fdb44b"/><stop offset="1" stop-color="#ec5a7c"/></linearGradient>
       <clipPath id="c"><rect width="${card.width}" height="${card.height}" rx="34"/></clipPath><filter id="s"><feGaussianBlur stdDeviation="18"/></filter></defs>
       <g clip-path="url(#c)"><rect width="${card.width}" height="${card.height}" fill="url(#g)"/>
       <rect x="${(card.width - device.width) / 2 + 8}" y="${(card.height - device.height) / 2 + 24}" width="${device.width - 16}" height="${device.height - 16}" rx="${device.width * 0.16}" fill="rgb(80,20,30)" fill-opacity="0.45" filter="url(#s)"/></g>`,
      card.width,
      card.height,
    ),
  )
    .composite([{ input: device.data, left: Math.round((card.width - device.width) / 2), top: Math.round((card.height - device.height) / 2) }])
    .png()
    .toBuffer();
  const resultLeft = 2080;
  const resultTop = height - card.height - 90;
  // A curved arrow from the settings to the screenshot they make.
  const start = { x: settingsLeft + 560, y: settingsTop + settings.height + 40 };
  const end = { x: resultLeft - 50, y: resultTop + card.height / 2 + 40 };
  const arrow = `<path d="M ${start.x} ${start.y} C ${start.x} ${end.y - 40}, ${end.x - 200} ${end.y}, ${end.x} ${end.y}" fill="none" stroke="${accent}" stroke-width="12" stroke-linecap="round"/>
    <path d="M ${end.x - 36} ${end.y - 34} L ${end.x} ${end.y} L ${end.x - 36} ${end.y + 34}" fill="none" stroke="${accent}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
  return compose(
    '2-captures',
    [
      ...placed(settings, settingsLeft, settingsTop, { radius: 24, blur: 40, opacity: 0.22, dy: 28 }),
      { input: svg(arrow), left: 0, top: 0 },
      ...placed({ data: result, ...card }, resultLeft, resultTop, { radius: 34, blur: 44, opacity: 0.32, dy: 34 }),
    ],
    copy({ title: t.captures.title, lede: t.store.captures }),
  );
}

/** 4 — The window is the device: an iPad, and iPhones in two of the eight finishes. */
async function framing(lang, t) {
  const ipad = await scaled(screenshot(lang, 'ipad'), { h: 1420 });
  const orange = await scaled(screenshot(lang, 'finish-orange'), { h: 1040 });
  const lavender = await scaled(screenshot(lang, 'finish-lavender'), { h: 1180 });
  return compose(
    '4-frames',
    [
      ...placed(ipad, 1720, (height - ipad.height) / 2, { radius: 70, blur: 46, opacity: 0.26, dy: 34 }),
      ...placed(orange, 1290, height - orange.height - 130, { radius: orange.width * 0.16, blur: 36, opacity: 0.32, dy: 30 }),
      ...placed(lavender, 1600, height - lavender.height - 70, { radius: lavender.width * 0.16, blur: 40, opacity: 0.34, dy: 34 }),
    ],
    copy({ title: t.frames.title, lede: t.store.frames }),
  );
}

/** 5 — Mirroring made simple: the icon, and what it takes (nothing). */
async function simple(lang, t) {
  const size = 440;
  const icon = await sharp(path.join(root, 'content/brand/icon-rounded.png')).resize(size).png().toBuffer();
  return compose(
    '5-simple',
    placed({ data: icon, width: size, height: size }, (width - size) / 2, 280, { radius: size * 0.22, blur: 40, opacity: 0.3, dy: 30 }),
    copy({ title: t.store.simpleTitle, lede: t.store.simple, meta: t.store.meta, center: true, column: 2100, middle: 1150, largest: 140 }),
  );
}

const shots = [
  ['1-mirror', mirroring],
  ['2-captures', capturing],
  ['3-connect', connecting],
  ['4-frames', framing],
  ['5-simple', simple],
];
for (const { code } of site.languages) {
  const t = (await import(`../content/locales/${code}.js`)).default;
  // Earlier sets had other names: only these belong in the folder.
  await rm(path.join(out, code), { recursive: true, force: true });
  await mkdir(path.join(out, code), { recursive: true });
  for (const [name, make] of shots) {
    // Opaque, as App Store Connect requires.
    await sharp(await make(code, t)).flatten({ background: '#ffffff' }).png().toFile(path.join(out, code, `${name}.png`));
  }
  console.log(`${code}: ${shots.length} screenshots`);
}
