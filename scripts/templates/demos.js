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

/** White symbols for the Home Screen icons, drawn on colour tiles the way iOS draws its apps. */
const iconGlyphs = {
  gallery:
    '<g transform="rotate(0 12 12)"><ellipse cx="12" cy="6.6" rx="2.6" ry="3.9" opacity=".95"/><ellipse cx="12" cy="17.4" rx="2.6" ry="3.9" opacity=".7"/><ellipse cx="6.6" cy="12" rx="3.9" ry="2.6" opacity=".8"/><ellipse cx="17.4" cy="12" rx="3.9" ry="2.6" opacity=".85"/><ellipse cx="8.2" cy="8.2" rx="2.6" ry="3.9" transform="rotate(-45 8.2 8.2)" opacity=".75"/><ellipse cx="15.8" cy="15.8" rx="2.6" ry="3.9" transform="rotate(-45 15.8 15.8)" opacity=".75"/><ellipse cx="15.8" cy="8.2" rx="2.6" ry="3.9" transform="rotate(45 15.8 8.2)" opacity=".9"/><ellipse cx="8.2" cy="15.8" rx="2.6" ry="3.9" transform="rotate(45 8.2 15.8)" opacity=".65"/></g>',
  music:
    '<path d="M9 6.2l9.5-2.2v11.4a2.8 2.8 0 1 1-1.7-2.6V8.2L10.7 9.6v7.7a2.8 2.8 0 1 1-1.7-2.6z"/>',
  charts:
    '<path d="M3.5 17.5l5-5.5 3.5 3 7.5-8.5" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.5 6.5h4.5V11" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>',
  game:
    '<path fill-rule="evenodd" d="M7.5 6.5h9a5.5 5.5 0 0 1 0 11c-1.7 0-2.7-.9-3.5-2h-2c-.8 1.1-1.8 2-3.5 2a5.5 5.5 0 0 1 0-11zM6.6 9.4v1.9H4.7v1.6h1.9v1.9h1.6v-1.9h1.9v-1.6H8.2V9.4zM15.2 10a1.1 1.1 0 1 0 2.2 0 1.1 1.1 0 0 0-2.2 0zm2 2.6a1.1 1.1 0 1 0 2.2 0 1.1 1.1 0 0 0-2.2 0z"/>',
  chat:
    '<path d="M12 4.2c4.8 0 8.6 3.1 8.6 7s-3.8 7-8.6 7c-.9 0-1.8-.1-2.6-.3-1.2.9-2.7 1.5-4.6 1.6.7-.7 1.2-1.6 1.4-2.6C4.5 15.6 3.4 13.5 3.4 11.2c0-3.9 3.8-7 8.6-7z"/>',
  mail:
    '<path d="M3.5 7.8 12 13.4l8.5-5.6V17a1.8 1.8 0 0 1-1.8 1.8H5.3A1.8 1.8 0 0 1 3.5 17z"/><path d="M4.2 6.2A1.8 1.8 0 0 1 5.3 5.2h13.4a1.8 1.8 0 0 1 1.1 1L12 11.4z"/>',
  safari:
    '<circle cx="12" cy="12" r="8.4" fill="none" stroke="#fff" stroke-width="1.3"/><path d="M16.6 7.4l-3.3 5.9-2.6-2.6z" fill="#ff453a"/><path d="M7.4 16.6l3.3-5.9 2.6 2.6z"/>',
  camera:
    '<path fill-rule="evenodd" d="M9.2 5.5h5.6l1.3 2H19a1.8 1.8 0 0 1 1.8 1.8v8.4A1.8 1.8 0 0 1 19 19.5H5a1.8 1.8 0 0 1-1.8-1.8V9.3A1.8 1.8 0 0 1 5 7.5h2.9zM12 17a3.7 3.7 0 1 0 0-7.4 3.7 3.7 0 0 0 0 7.4z"/>',
};
const iconGlyph = (name) =>
  `<svg class="glyph glyph--solid" viewBox="0 0 24 24" aria-hidden="true">${iconGlyphs[name]}</svg>`;

/** The four apps on the demo's Home Screen that open when tapped, each with its tile colour. */
const apps = [
  { id: 'gallery', tint: 'linear-gradient(180deg, #ffc36b, #ff8f3f)' },
  { id: 'music', tint: 'linear-gradient(180deg, #ff6f86, #f72c4a)' },
  { id: 'charts', tint: 'linear-gradient(180deg, #4fd37f, #1fb25a)' },
  { id: 'game', tint: 'linear-gradient(180deg, #9d8cff, #6a4ff0)' },
];
const dock = [
  ['chat', 'linear-gradient(180deg, #67e07c, #2fc454)'],
  ['mail', 'linear-gradient(180deg, #5fb8ff, #1477f2)'],
  ['safari', 'linear-gradient(180deg, #5ac8fa, #1a7cf0)'],
  ['camera', 'linear-gradient(180deg, #a7a9b0, #6b6e76)'],
];

const tile = ([name, tint]) => `<span class="icon" style="--tile: ${tint}">${iconGlyph(name)}</span>`;

/** An analog clock widget at 9:41, the time the demo always shows. */
const clockNumbers = Array.from({ length: 12 }, (_, i) => {
  const a = ((i + 1) * 30 * Math.PI) / 180;
  return `<text x="${(50 + 35 * Math.sin(a)).toFixed(1)}" y="${(50 - 35 * Math.cos(a) + 4).toFixed(1)}">${i + 1}</text>`;
}).join('');
const clockWidget = `<span class="widget widget--clock">
                          <svg viewBox="0 0 100 100" aria-hidden="true">
                            <circle class="clock__face" cx="50" cy="50" r="47"/>
                            <g class="clock__numbers">${clockNumbers}</g>
                            <line class="clock__hour" x1="50" y1="50" x2="50" y2="29" transform="rotate(290.5 50 50)"/>
                            <line class="clock__minute" x1="50" y1="50" x2="50" y2="16" transform="rotate(246 50 50)"/>
                            <circle cx="50" cy="50" r="2.8" class="clock__hub"/>
                            <line class="clock__second" x1="50" y1="58" x2="50" y2="14" transform="rotate(36 50 50)"/>
                            <circle cx="50" cy="50" r="1.4" class="clock__pin"/>
                          </svg>
                        </span>`;
/** A weather widget: numbers and symbols only, so it reads the same in every language. */
const weatherWidget = `<span class="widget widget--weather">
                          <span class="weather__temp">21°</span>
                          <svg class="weather__sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.6"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>
                          <span class="weather__range">↑24° ↓14°</span>
                        </span>`;
/** Signal, Wi-Fi and battery, as in the iOS status bar. */
const statusIcons = `<svg class="scr__bars" viewBox="0 0 68 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="4.5" y="6" width="3" height="6" rx=".8"/><rect x="9" y="3.5" width="3" height="8.5" rx=".8"/><rect x="13.5" y="1" width="3" height="11" rx=".8"/><path d="M30 3.2a10 10 0 0 1 13.4 0l-1.5 1.6a7.8 7.8 0 0 0-10.4 0zM32.4 6a6.4 6.4 0 0 1 8.6 0l-1.5 1.6a4.2 4.2 0 0 0-5.6 0zM34.9 8.8a2.8 2.8 0 0 1 3.6 0L36.7 11z"/><rect x="47.5" y=".8" width="17.5" height="10.4" rx="3" fill="none" stroke="currentColor" stroke-opacity=".4" stroke-width="1"/><rect x="49.3" y="2.6" width="12.6" height="6.8" rx="1.6"/><path d="M66.2 4.4v3.2a1.6 1.6 0 0 0 0-3.2z" opacity=".4"/></svg>`;
const searchGlyph = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M15 15l5 5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>`;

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
    const content = `<span class="icon" style="--tile: ${a.tint}">${iconGlyph(a.id)}</span><span class="app__name">${t.demo.apps[i]}</span>`;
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
                      ${statusIcons}
                      <div class="home__grid">
                        ${clockWidget}
                        ${weatherWidget}
                        ${apps.map(appIcon).join('\n                        ')}
                      </div>
                      <span class="home__search">${searchGlyph}</span>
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
