// Copies the labels the page's interactive demos share with the app from its String Catalog, so
// the controls on the website use the app's exact wording in every language.
//
//   node scripts/sync-app-strings.mjs ~/Development/Swift/PeekGlass/PeekGlass/Localizable.xcstrings
import { readFileSync, writeFileSync } from 'node:fs';
import { site } from '../content/site.js';

const keys = [
  'settings.appearance.finish',
  'frame.black', 'frame.silver', 'frame.titanium', 'frame.gold', 'frame.blue', 'frame.orange', 'frame.sage', 'frame.lavender', 'frame.none',
  'settings.background', 'background.none',
  'settings.captures.padding', 'settings.captures.dropShadow', 'settings.captures.aspectRatio',
  'aspect.fit', 'aspect.square', 'aspect.portrait', 'aspect.landscape', 'aspect.story',
  'menu.saveScreenshot', 'notice.savedTo',
  'setup.connect.title', 'setup.connect.message', 'status.connecting.titleGeneric', 'status.connecting.detail',
  'color.snow', 'color.peach', 'color.sunset', 'color.berry', 'color.mint', 'color.ocean', 'color.aurora', 'color.midnight',
];

const path = process.argv[2];
if (!path) {
  console.error('Usage: node scripts/sync-app-strings.mjs <path to Localizable.xcstrings>');
  process.exit(1);
}
const catalog = JSON.parse(readFileSync(path, 'utf8')).strings;

const out = {};
for (const { code, tag } of site.languages) {
  out[code] = {};
  for (const key of keys) {
    const entry = catalog[key];
    if (!entry) throw new Error(`${key} is not in the catalog`);
    const value = entry.localizations?.[tag]?.stringUnit?.value ?? (tag === 'en' ? key : undefined);
    if (value === undefined) throw new Error(`${key} has no ${tag} translation`);
    out[code][key] = value;
  }
}
writeFileSync(new URL('../content/app-strings.json', import.meta.url), `${JSON.stringify(out, null, 2)}\n`);
console.log(`content/app-strings.json: ${keys.length} labels in ${site.languages.length} languages`);
