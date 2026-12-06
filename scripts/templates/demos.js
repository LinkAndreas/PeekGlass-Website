// The landing page's interactive pieces: the live mirroring demo, the frame studio and the capture
// playground. They are drawn in HTML and CSS (no screenshots), so they scale, follow the page's
// language and react instantly; site/src/demos.js brings them to life. Control labels come from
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
  gallery: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.7"/><path d="M4 18l5-5 3 3 3-3 5 5"/>',
  music: '<path d="M9 17.5V6l10-2v11.5"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>',
  charts: '<path d="M5 19v-7M10 19V6M15 19v-9M20 19V9"/>',
  game: '<rect x="2.5" y="7.5" width="19" height="10" rx="5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><path d="M15 11.5h.01M17.5 13.5h.01"/>',
  chat: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  cloud: '<path d="M7 18.5a4.5 4.5 0 0 1-.4-9 6 6 0 0 1 11.6 1.6A3.8 3.8 0 0 1 17.5 18.5z"/>',
  book: '<path d="M5 4.5h10.5a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10.5"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M4 7l8 6 8-6"/>',
  star: '<path d="M12 4l2.4 5 5.4.7-4 3.7 1 5.4L12 16.2 7.2 18.8l1-5.4-4-3.7 5.4-.7z"/>',
  bolt: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
  lock: '<rect x="5.5" y="10.5" width="13" height="10" rx="2.5"/><path class="lock__shackle" d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
  speaker: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="wave wave--1" d="M15.5 9a4 4 0 0 1 0 6"/><path class="wave wave--2" d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  shutter: '<rect x="3" y="6" width="18" height="13" rx="3"/><circle cx="12" cy="12.5" r="3.5"/><path d="M8.5 6l1.5-2h4l1.5 2"/>',
};
const glyph = (name, className = '') =>
  `<svg class="glyph${className ? ` ${className}` : ''}" viewBox="0 0 24 24" aria-hidden="true">${glyphs[name]}</svg>`;

/** The four apps on the demo's Home Screen that open when tapped. */
const apps = [
  { id: 'gallery', tint: ['#ffb36b', '#f0607f'] },
  { id: 'music', tint: ['#ff6f91', '#c4335a'] },
  { id: 'charts', tint: ['#5ad1a3', '#1f8a70'] },
  { id: 'game', tint: ['#8f7bff', '#4a35c9'] },
];
/** Icons that only fill the Home Screen. */
const fillers = [
  ['chat', '#4cd964', '#1fa64a'],
  ['pin', '#7ec8ff', '#2f7de1'],
  ['clock', '#3a3a3c', '#111113'],
  ['cloud', '#8fd3ff', '#3f8de8'],
  ['book', '#ffb347', '#f07b22'],
  ['star', '#ffd66b', '#f2a71b'],
  ['mail', '#6fb7ff', '#2563eb'],
  ['bolt', '#ffe066', '#f59f00'],
];
const dock = [
  ['chat', '#4cd964', '#1fa64a'],
  ['mail', '#6fb7ff', '#2563eb'],
  ['music', '#ff6f91', '#c4335a'],
  ['gallery', '#ffb36b', '#f0607f'],
];

const tile = ([name, from, to]) =>
  `<span class="icon" style="--from: ${from}; --to: ${to}">${glyph(name)}</span>`;

/** Lock screen: date, the time, two notifications. `date` is formatted for the page's language. */
const lockScreen = (date, { lock = false } = {}) => `<div class="scr scr--lock">
                      <p class="scr__date">${date}</p>
                      <p class="scr__time">9:41</p>
                      ${lock ? glyph('lock', 'scr__lock') : ''}
                      <span class="scr__note"></span>
                      <span class="scr__note"></span>
                    </div>`;

/**
 * The demo iPhone's screens. The one in the visitor's hand is `interactive` (its apps are buttons);
 * the copy inside the Mac window is the same markup, inert, so it mirrors every change.
 */
function demoScreens(lang, t, date, interactive) {
  const appIcon = (a, i) => {
    const content = `<span class="icon" style="--from: ${a.tint[0]}; --to: ${a.tint[1]}">${glyph(a.id)}</span><span class="app__name">${t.demo.apps[i]}</span>`;
    return interactive
      ? `<button type="button" class="app" data-app="${a.id}">${content}</button>`
      : `<span class="app">${content}</span>`;
  };
  const gallery = gradients
    .concat(gradients.slice(0, 4))
    .map((g, i) => `<span style="background: ${gradientCss(g.colors)}; --i: ${i}"></span>`)
    .join('');
  const home = interactive
    ? `<button type="button" class="scr__home" data-home aria-label="${escapeHtml(t.demo.homeScreen)}"></button>`
    : '<span class="scr__home"></span>';

  return `<div class="scr scr--off"></div>
                    ${lockScreen(date, { lock: true })}
                    <div class="scr scr--home">
                      <span class="scr__status">9:41</span>
                      <div class="home__grid">
                        ${apps.map(appIcon).join('\n                        ')}
                        ${fillers.map(tile).join('')}
                      </div>
                      <div class="home__dock">${dock.map(tile).join('')}</div>
                    </div>
                    <div class="scr scr--app scr--gallery">
                      <span class="scr__status">9:41</span>
                      <p class="scr__title">${t.demo.apps[0]}</p>
                      <div class="gallery">${gallery}</div>
                      ${home}
                    </div>
                    <div class="scr scr--app scr--music">
                      <span class="scr__status">9:41</span>
                      <div class="music__cover">${glyph('music')}</div>
                      <span class="music__line"></span>
                      <span class="music__line music__line--short"></span>
                      <span class="music__progress"><span></span></span>
                      <span class="music__eq"><span></span><span></span><span></span><span></span><span></span></span>
                      ${home}
                    </div>
                    <div class="scr scr--app scr--charts">
                      <span class="scr__status">9:41</span>
                      <p class="scr__title">${t.demo.apps[2]}</p>
                      <div class="charts">${[46, 72, 58, 88, 64, 96].map((h, i) => `<span style="--h: ${h}%; --i: ${i}"></span>`).join('')}</div>
                      <span class="music__line"></span>
                      <span class="music__line music__line--short"></span>
                      ${home}
                    </div>
                    <div class="scr scr--app scr--game">
                      <span class="scr__status">9:41</span>
                      <div class="game"><span class="game__ball"></span><span class="game__paddle"></span><span class="game__bricks">${'<span></span>'.repeat(12)}</span></div>
                      ${home}
                    </div>`;
}

const demoDate = (lang) =>
  new Intl.DateTimeFormat(languageTag(lang), { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(
    Date.UTC(2026, 8, 14),
  );

/** The live demo: plug an iPhone into a Mac, unlock it, and its screen appears in PeekGlass. */
export function mirrorDemo(lang, t) {
  const date = demoDate(lang);
  const steps = ['connect', 'unlock', 'mirror'];
  return `<div class="demo" data-demo data-step="mirror" data-screen="home">
            <div class="demo__stage" role="group" aria-label="${escapeHtml(t.demo.label)}">
              <svg class="demo__cable" aria-hidden="true">
                <path class="cable" pathLength="1" />
                <path class="cable__flow" pathLength="1" />
              </svg>

              <div class="demo__mac" aria-hidden="true">
                <div class="demo__display">
                  <div class="demo__desktop">
                    <div class="demo__menubar"><strong>PeekGlass</strong><span></span><span></span><span></span><em>9:41</em></div>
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
                <p class="demo__hint">${t.demo.hint}</p>
              </div>
            </div>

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

const tryIt = (t) => `<p class="try"><span aria-hidden="true">✦</span> ${t.studio.tryIt}</p>`;

/** Frames: switch the device model and the finish, and watch the frame change shape and color. */
export function frameStudio(lang, t) {
  const date = demoDate(lang);
  const current = finishes.find((f) => f.id === defaultFinish);
  return `<div class="studio" data-studio>
            ${tryIt(t)}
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
            ${tryIt(t)}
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
