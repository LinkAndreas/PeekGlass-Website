// The landing page's interactive pieces: the live mirroring demo, the frame studio and the capture
// playground. They are drawn in HTML and CSS, so they scale, follow the page's language and react
// instantly; only the demo iPhone's apps are screenshots, of DemoPhone (tools/DemoPhone); site/src/demos.js brings them to life. Control labels come from
// the app's own String Catalog (content/app-strings.json), so they match the app word for word.
import appStrings from '../../content/app-strings.json' with { type: 'json' };
import { asset, colon, escapeHtml, languageTag } from './util.js';

/** The app's label for `key` in `lang`. */
const app = (lang, key) => appStrings[lang][key];

/** Frame finishes, in the app's order, with its colors (PeekGlassDomain/Entities/FrameStyle.swift). */
export const finishes = [
  { id: 'dark', key: 'frame.black', color: '#2E2E30' },
  { id: 'light', key: 'frame.silver', color: '#E4E2DD' },
  { id: 'titanium', key: 'frame.titanium', color: '#B9B3A8' },
  { id: 'gold', key: 'frame.gold', color: '#E6D3AE' },
  { id: 'blue', key: 'frame.blue', color: '#2F3D5A' },
  { id: 'orange', key: 'frame.orange', color: '#E5733A' },
  { id: 'sage', key: 'frame.sage', color: '#A7B59A' },
  { id: 'lavender', key: 'frame.lavender', color: '#C8BDDF' },
];
const defaultFinish = 'titanium';

/** A selection of the app's capture gradients (PeekGlassDomain/Entities/CaptureStyle.swift). */
const gradients = [
  { id: 'snow', colors: ['#FFFFFF', '#E6E3DE'] },
  { id: 'peach', colors: ['#FFE3D3', '#F7B4A7'] },
  { id: 'sunset', colors: ['#FFC870', '#F2762C', '#E5506F'] },
  { id: 'berry', colors: ['#F0607F', '#8E1F43'] },
  { id: 'mint', colors: ['#A6EBCB', '#2E9E8F'] },
  { id: 'ocean', colors: ['#5FB8FF', '#1F4FC9'] },
  { id: 'aurora', colors: ['#45E3D3', '#6A5ADF'] },
  { id: 'midnight', colors: ['#34427A', '#0B0F24'] },
];
const gradientCss = (colors) => `linear-gradient(135deg, ${colors.join(', ')})`;

const aspects = [
  { id: 'fit', key: 'aspect.fit', ratio: 0 },
  { id: 'square', key: 'aspect.square', ratio: 1 },
  { id: 'portrait', key: 'aspect.portrait', ratio: 4 / 5 },
  { id: 'landscape', key: 'aspect.landscape', ratio: 16 / 9 },
  { id: 'story', key: 'aspect.story', ratio: 9 / 16 },
];

const models = [
  { id: 'pro', name: 'iPhone 17 Pro' },
  { id: 'notch', name: 'iPhone 14' },
  { id: 'se', name: 'iPhone SE' },
  { id: 'ipad', name: 'iPad Pro' },
];

const glyphs = {
  lock: '<rect x="5.5" y="10.5" width="13" height="10" rx="2.5"/><path class="lock__shackle" d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
  speaker: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="wave wave--1" d="M15.5 9a4 4 0 0 1 0 6"/><path class="wave wave--2" d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  shutter: '<rect x="3" y="6" width="18" height="13" rx="3"/><circle cx="12" cy="12.5" r="3.5"/><path d="M8.5 6l1.5-2h4l1.5 2"/>',
};
const glyph = (name, className = '') =>
  `<svg class="glyph${className ? ` ${className}` : ''}" viewBox="0 0 24 24" aria-hidden="true">${glyphs[name]}</svg>`;

/**
 * DemoPhone's screens (tools/DemoPhone, an invented app), as the demo iPhone shows them after it
 * unlocks: the same ones as the hero. Built from content/screenshots by `npm run images`.
 */
export const demoApps = ['player', 'activity', 'inbox'];
const screenImage = (lang, name, eager = false) =>
  `<img src="${asset(`/images/devices/${lang}/screen-${name}-300.webp`)}" srcset="${['300', '600'].map((w) => `${asset(`/images/devices/${lang}/screen-${name}-${w}.webp`)} ${w}w`).join(', ')}" sizes="(min-width: 960px) 240px, 40vw" width="1206" height="2622" alt=""${eager ? '' : ' loading="lazy"'} decoding="async" />`;

/** Lock screen: date, the time, two notifications. `date` is formatted for the page's language. */
const lockScreen = (date, { lock = false } = {}) => `<div class="scr scr--lock">
                      <p class="scr__date">${date}</p>
                      <p class="scr__time">9:41</p>
                      ${lock ? glyph('lock', 'scr__lock') : ''}
                      <span class="scr__note"></span>
                      <span class="scr__note"></span>
                    </div>`;

/**
 * The demo iPhone's screens: off, locked, then DemoPhone's apps. In the visitor's hand (`interactive`)
 * each app is a button that opens the next one; the copy inside the Mac window is the same markup,
 * inert, so it mirrors every change.
 */
function demoScreens(lang, t, date, interactive) {
  const screens = demoApps
    .map((name) => {
      const next = interactive
        ? `<button type="button" class="scr__next" data-next aria-label="${escapeHtml(t.demo.nextApp)}"></button>`
        : '';
      return `<div class="scr scr--app scr--${name}">${screenImage(lang, name)}${next}</div>`;
    })
    .join('\n                    ');
  return `<div class="scr scr--off"></div>
                    ${lockScreen(date, { lock: true })}
                    ${screens}`;
}

const demoDate = (lang) =>
  new Intl.DateTimeFormat(languageTag(lang), { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(
    Date.UTC(2026, 8, 14),
  );

/** The live demo: plug an iPhone into a Mac, unlock it, and its screen appears in PeekGlass. */
export function mirrorDemo(lang, t) {
  const date = demoDate(lang);
  const steps = ['connect', 'unlock', 'mirror'];
  return `<div class="demo" data-demo data-step="mirror" data-screen="${demoApps[0]}">
            <div class="demo__stage" role="group" aria-label="${escapeHtml(t.demo.label)}">
              <svg class="demo__cable" aria-hidden="true">
                <path class="cable" pathLength="1" />
                <path class="cable__flow" pathLength="1" />
              </svg>

              <div class="demo__mac" aria-hidden="true">
                <div class="demo__display">
                  <div class="demo__desktop">
                    <div class="demo__menubar"><strong>PeekGlass</strong><em>9:41</em></div>
                    <div class="demo__setup">
                      <img src="${asset('/images/icon-256.webp')}" width="64" height="64" alt="" loading="lazy" />
                      <p class="demo__setup-title demo__setup--connect">${app(lang, 'setup.connect.title')}</p>
                      <p class="demo__setup-text demo__setup--connect">${app(lang, 'setup.connect.message')}</p>
                      <p class="demo__setup-title demo__setup--unlock">${app(lang, 'status.connecting.titleGeneric')}</p>
                      <p class="demo__setup-text demo__setup--unlock">${app(lang, 'status.connecting.detail')}</p>
                    </div>
                    <div class="demo__window">
                      <div class="phone" data-model="pro" inert>
                        <div class="phone__screen">
                    ${demoScreens(lang, t, date, false)}
                        </div>
                        <span class="phone__island"></span>
                      </div>
                      <span class="demo__sound">${glyph('speaker')}</span>
                    </div>
                  </div>
                </div>
                <div class="demo__stand"></div>
              </div>

              <div class="demo__hand">
                <div class="phone" data-model="pro">
                  <div class="phone__screen">
                    ${demoScreens(lang, t, date, true)}
                  </div>
                  <span class="phone__island"></span>
                </div>
              </div>
            </div>
            <p class="demo__hint"><span>${t.demo.hint}</span></p>

            <ol class="demo__steps" role="list">
              ${t.how.steps
                .map(
                  (step, i) => `<li>
                <button type="button" class="demo__step" data-go="${steps[i]}" aria-pressed="${i === 2}">
                  <span class="demo__num" aria-hidden="true">${i + 1}</span>
                  <span class="demo__step-copy"><strong>${step.title}</strong><span>${step.body}</span></span>
                  <span class="demo__progress" aria-hidden="true"></span>
                </button>
              </li>`,
                )
                .join('\n              ')}
            </ol>
          </div>`;
}

/** A frame around a lock screen, for the studio and the playground. */
const framedPhone = (date, model = 'pro') => `<div class="phone" data-model="${model}">
                  <div class="phone__screen">
                    ${lockScreen(date)}
                  </div>
                  <span class="phone__island"></span>
                  <span class="phone__notch"></span>
                  <span class="phone__button"></span>
                </div>`;

/** Frames: switch the device model and the finish, and watch the frame change shape and color. */
export function frameStudio(lang, t) {
  const date = demoDate(lang);
  const current = finishes.find((f) => f.id === defaultFinish);
  return `<div class="studio" data-studio>
            <div class="studio__stage" aria-hidden="true">
              ${framedPhone(date)}
            </div>
            <div class="studio__controls">
              <fieldset class="seg">
                <legend class="visually-hidden">${t.studio.device}</legend>
                ${models
                  .map(
                    (m, i) => `<label><input type="radio" name="model" value="${m.id}"${i === 0 ? ' checked' : ''} /><span>${m.name}</span></label>`,
                  )
                  .join('\n                ')}
              </fieldset>
              <fieldset class="swatches">
                <legend>${app(lang, 'settings.appearance.finish')}${colon(lang)}<output data-finish-name>${app(lang, current.key)}</output></legend>
                ${finishes
                  .map(
                    (f) =>
                      `<label class="swatch" style="--swatch: ${f.color}" title="${escapeHtml(app(lang, f.key))}"><input type="radio" name="finish" value="${f.id}" data-color="${f.color}"${f.id === defaultFinish ? ' checked' : ''} /><span class="visually-hidden">${app(lang, f.key)}</span></label>`,
                  )
                  .join('\n                ')}
                <label class="swatch swatch--none" title="${escapeHtml(app(lang, 'frame.none'))}"><input type="radio" name="finish" value="none" /><span class="visually-hidden">${app(lang, 'frame.none')}</span></label>
              </fieldset>
            </div>
          </div>`;
}

/** Captures: pick a background, padding, shadow and aspect ratio, then take the screenshot. */
export function captureStudio(lang, t) {
  const date = demoDate(lang);
  const saved = app(lang, 'notice.savedTo').replace('%@', t.studio.pictures);
  return `<div class="shot" data-shot data-bg="sunset" data-aspect="fit">
            <div class="shot__view">
              <div class="shot__stage" aria-hidden="true">
                <div class="shot__canvas">
                  ${framedPhone(date)}
                  <span class="shot__flash"></span>
                </div>
              </div>
              <p class="shot__toast" role="status" data-saved="${escapeHtml(saved)}"></p>
            </div>
            <div class="shot__controls">
              <fieldset class="swatches swatches--bg">
                <legend>${app(lang, 'settings.background')}</legend>
                <label class="swatch swatch--clear" title="${escapeHtml(app(lang, 'background.none'))}"><input type="radio" name="bg" value="none" /><span class="visually-hidden">${app(lang, 'background.none')}</span></label>
                ${gradients
                  .map(
                    (g) =>
                      `<label class="swatch" style="--swatch: ${gradientCss(g.colors)}" title="${escapeHtml(app(lang, `color.${g.id}`))}"><input type="radio" name="bg" value="${g.id}" data-css="${gradientCss(g.colors)}"${g.id === 'sunset' ? ' checked' : ''} /><span class="visually-hidden">${app(lang, `color.${g.id}`)}</span></label>`,
                  )
                  .join('\n                ')}
              </fieldset>
              <div class="shot__row">
                <label class="shot__slider">
                  <span>${app(lang, 'settings.captures.padding')}</span>
                  <input type="range" name="padding" min="0" max="24" value="12" />
                </label>
                <label class="toggle">
                  <span>${app(lang, 'settings.captures.dropShadow')}</span>
                  <input type="checkbox" name="shadow" role="switch" checked />
                </label>
              </div>
              <fieldset class="chips">
                <legend>${app(lang, 'settings.captures.aspectRatio')}</legend>
                ${aspects
                  .map(
                    (a) => `<label><input type="radio" name="aspect" value="${a.id}" data-ratio="${a.ratio}"${a.id === 'fit' ? ' checked' : ''} /><span>${app(lang, a.key)}</span></label>`,
                  )
                  .join('\n                ')}
              </fieldset>
              <button type="button" class="shot__save" data-save>
                ${glyph('shutter')}<span>${app(lang, 'menu.saveScreenshot')}</span><kbd>⌘S</kbd>
              </button>
            </div>
          </div>`;
}
