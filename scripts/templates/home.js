// The landing page, one per language.
import { existsSync } from 'node:fs';
import { site } from '../../content/site.js';
import devices from '../../content/devices.json' with { type: 'json' };
import { captureStudio, frameStudio, mirrorDemo } from './demos.js';
import { releases } from '../../content/releases.js';
import { renderDocument, storeBadge } from './layout.js';
import { asset, escapeHtml, fill, languages, preferredLanguagesScript, rel, routes } from './util.js';

/** Languages without their own mockups (public/images/devices/<lang>/) show the English ones. */
const mockupLanguage = (lang) =>
  existsSync(new URL(`../../public/images/devices/${lang}`, import.meta.url)) ? lang : languages[0];

function sources(lang, name, widths) {
  const folder = mockupLanguage(lang);
  return widths.map((w) => `${asset(`/images/devices/${folder}/${name}-${w}.webp`)} ${w}w`).join(', ');
}

/**
 * An image of the app, from public/images/devices/<lang>/. `name` is its manifest entry in
 * content/devices.json; with `schemes`, it has a light and a dark variant that follows the
 * visitor's appearance.
 */
function picture(lang, name, { alt = '', sizes, className = '', eager = false, schemes = false }) {
  const key = schemes ? `${name}-light` : name;
  const { width, height, widths } = devices[key] ?? devices[name] ?? devices[name.split('-')[0]];
  const folder = mockupLanguage(lang);
  const light = schemes ? `${name}-light` : name;
  const loading = eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"';
  const dark = schemes
    ? `<source srcset="${sources(lang, `${name}-dark`, widths)}" sizes="${sizes}" media="(prefers-color-scheme: dark)" data-dark-source />`
    : '';
  return `<picture${className ? ` class="${className}"` : ''}>${dark}<img src="${asset(`/images/devices/${folder}/${light}-${widths[0]}.webp`)}" srcset="${sources(lang, light, widths)}" sizes="${sizes}" width="${width}" height="${height}"${loading} alt="${escapeHtml(alt)}" /></picture>`;
}

const screens = ['player', 'activity', 'inbox'];
/** The hero: an iPhone in front of a MacBook, both showing the same screen, changing together. */
function heroScene(lang, t) {
  const { screen } = devices.mac;
  const windows = screens
    .map((name, i) => picture(lang, `mirror-${name}`, { sizes: '(min-width: 1180px) 260px, 22vw', className: `scene__frame scene__frame--${i + 1}`, eager: i === 0 }))
    .join('');
  const phones = screens
    .map((name, i) => picture(lang, `phone-${name}`, { sizes: '(min-width: 1180px) 230px, 20vw', className: `scene__frame scene__frame--${i + 1}`, eager: i === 0 }))
    .join('');
  return `<div class="scene" role="img" aria-label="${escapeHtml(t.hero.macAlt)}">
            <div class="scene__mac">
              ${picture(lang, 'mac', { sizes: '(min-width: 1180px) 860px, 76vw', schemes: true, eager: true })}
              <div class="scene__screen" style="left: ${screen.left}%; top: ${screen.top}%; width: ${screen.width}%; height: ${screen.height}%">
                <div class="scene__window">${windows}</div>
                <span class="scene__live"><i></i>${t.hero.live}</span>
              </div>
            </div>
            <div class="scene__phone">${phones}</div>
          </div>`;
}

const icons = {
  windows: '<rect x="3" y="6" width="9" height="14" rx="2" /><rect x="12" y="4" width="9" height="14" rx="2" />',
  sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />',
  fullscreen: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />',
  pin: '<rect x="3" y="9" width="11" height="11" rx="2" /><rect x="9" y="4" width="12" height="11" rx="2" />',
  fold: '<rect x="3" y="5" width="8" height="14" rx="2" /><rect x="13" y="5" width="8" height="14" rx="2" /><path d="M12 7v10" />',
  keyboard: '<rect x="2.5" y="6" width="19" height="12" rx="2.5" /><path d="M6.5 10h1M10 10h1M13.5 10h1M17 10h.5M7.5 14h9" />',
  mac: '<rect x="4" y="5" width="16" height="11" rx="1.5" /><path d="M2.5 19h19" />',
  sandbox: '<rect x="4" y="4" width="16" height="16" rx="3" /><path d="M9 12l2 2 4-4" />',
  noAccount: '<circle cx="12" cy="8" r="3.5" /><path d="M5 20c1-4 4-6 7-6s6 2 7 6" /><path d="M4 4l16 16" />',
};
const icon = (name, className) => `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`;

/** Redirects first-time visitors of the default-language home page to their browser's language. */
const languageRedirect = (dir) => `<script>
      (function () {
        try {
          if (localStorage.getItem('peekglass.lang')) return;
          var supported = ${JSON.stringify(site.languages.map((l) => l.code).slice(1))};
          var preferred = ${preferredLanguagesScript()};
          for (var i = 0; i < preferred.length; i++) {
            if (preferred[i] === '${site.languages[0].code}') return;
            if (supported.indexOf(preferred[i]) !== -1) { location.replace('${dir}' + preferred[i] + '/' + location.hash); return; }
          }
        } catch (e) {}
      })();
    </script>`;

export function renderHome(lang, t) {
  const dir = routes.home(lang);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'PeekGlass',
    alternateName: t.meta.alternateName,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'macOS 27',
    description: t.meta.description,
    url: site.url + dir,
    downloadUrl: site.appStoreLive ? site.appStoreUrl : site.directDownloadUrl,
    softwareVersion: releases[0].version,
    image: `${site.url}${asset('og-image.png')}`,
    inLanguage: site.languages.map((l) => l.tag),
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: { '@type': 'Person', name: site.developer.name },
  };

  const head = `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>${
    dir === '' ? `\n    ${languageRedirect(rel(dir, ''))}` : ''
  }`;

  const content = `
      <!-- Hero -->
      <section class="hero" id="top" aria-labelledby="hero-title">
        <div class="hero__inner container">
          <div class="hero__copy">
            <p class="hero__eyebrow intro">
              <img src="${asset('/images/icon-256.webp')}" width="56" height="56" alt="" class="hero__icon" />
              <span>${t.hero.eyebrow}</span>
            </p>
            <h1 class="hero__title intro" id="hero-title">${t.hero.title}</h1>
            <p class="hero__lede intro">${t.hero.lede}</p>
            <div class="hero__actions intro">
              ${storeBadge(t, lang)}
              <a class="link-arrow link-arrow--light" href="#how">${t.hero.secondary}</a>
            </div>
            <p class="hero__meta intro">${t.hero.meta}</p>${
              site.appStoreLive ? '' : `
            <p class="hero__soon intro">${t.common.appStoreSoon}</p>`
            }
          </div>

          <div class="hero__stage intro">
            ${heroScene(lang, t)}
          </div>
        </div>
      </section>

      <!-- At a glance -->
      <section class="glance" aria-label="${t.glance.label}">
        <ul class="glance__list container" role="list">
          <li><strong data-count="8">8</strong><span>${t.glance.finishes}</span></li>
          <li><strong data-count="32">32</strong><span>${t.glance.backgrounds}</span></li>
          <li><strong>0</strong><span>${t.glance.apps}</span></li>
          <li><strong>0</strong><span>${t.glance.connections}</span></li>
        </ul>
      </section>

      <!-- How it works: the live demo -->
      <section class="section" id="how" aria-labelledby="how-title">
        <div class="container">
          <header class="section__header section__header--center">
            <p class="eyebrow reveal" style="--accent: var(--blue)">${t.how.eyebrow}</p>
            <h2 class="section__title reveal" id="how-title">${t.how.title}</h2>
            <p class="section__lede reveal">${t.how.lede}</p>
          </header>
          ${mirrorDemo(lang, t)}
        </div>
      </section>

      <!-- Frames -->
      <section class="section section--alt" id="frames" aria-labelledby="frames-title">
        <div class="container split">
          <div class="split__copy">
            <p class="eyebrow reveal" style="--accent: var(--violet)">${t.frames.eyebrow}</p>
            <h2 class="section__title reveal" id="frames-title">${t.frames.title}</h2>
            <p class="section__lede reveal">${t.frames.lede}</p>
            <ul class="ticks reveal" role="list">
              ${t.frames.ticks.map((tick) => `<li>${tick}</li>`).join('\n              ')}
            </ul>
          </div>
          <div class="split__visual reveal">
            ${frameStudio(lang, t)}
          </div>
        </div>
      </section>

      <!-- Captures -->
      <section class="section" id="captures" aria-labelledby="captures-title">
        <div class="container split split--reverse">
          <div class="split__copy">
            <p class="eyebrow reveal" style="--accent: var(--orange)">${t.captures.eyebrow}</p>
            <h2 class="section__title reveal" id="captures-title">${t.captures.title}</h2>
            <p class="section__lede reveal">${t.captures.lede}</p>
            <ul class="ticks reveal" role="list" style="--accent: var(--orange)">
              ${t.captures.ticks.map((tick) => `<li>${tick}</li>`).join('\n              ')}
            </ul>
          </div>
          <div class="split__visual reveal">
            ${captureStudio(lang, t)}
          </div>
        </div>
      </section>

      <!-- Details -->
      <section class="section section--alt" id="details" aria-labelledby="details-title">
        <div class="container">
          <header class="section__header">
            <p class="eyebrow reveal" style="--accent: var(--violet)">${t.details.eyebrow}</p>
            <h2 class="section__title reveal" id="details-title">${t.details.title}</h2>
          </header>
          <ul class="cards" role="list">
            ${t.details.cards
              .map(
                (card, i) => `<li class="card reveal">
              ${icon(['windows', 'sound', 'fullscreen', 'pin', 'fold', 'keyboard'][i], 'card__icon')}
              <h3>${card.title}</h3>
              <p>${card.body}</p>
            </li>`,
              )
              .join('\n            ')}
          </ul>
        </div>
      </section>

      <!-- Privacy -->
      <section class="section section--dark" id="privacy" aria-labelledby="privacy-title">
        <div class="container">
          <header class="section__header section__header--center">
            <p class="eyebrow reveal" style="--accent: var(--green)">${t.privacy.eyebrow}</p>
            <h2 class="section__title reveal" id="privacy-title">${t.privacy.title}</h2>
            <p class="section__lede reveal">${t.privacy.lede}</p>
            <p class="section__link reveal"><a class="link-arrow" href="${rel(dir, routes.privacy(lang))}">${t.privacy.link}</a></p>
          </header>

          <ul class="pillars" role="list">
            ${t.privacy.pillars
              .map(
                (pillar, i) => `<li class="pillar reveal">
              <svg viewBox="0 0 24 24" aria-hidden="true">${icons[['mac', 'sandbox', 'noAccount'][i]]}</svg>
              <h3>${pillar.title}</h3>
              <p>${pillar.body}</p>
            </li>`,
              )
              .join('\n            ')}
          </ul>
        </div>
      </section>

      <!-- FAQ -->
      <section class="section" id="faq" aria-labelledby="faq-title">
        <div class="container faq">
          <header class="section__header section__header--center">
            <p class="eyebrow reveal" style="--accent: var(--violet)">${t.faq.eyebrow}</p>
            <h2 class="section__title reveal" id="faq-title">${t.faq.title}</h2>
          </header>
          <div class="faq__list">
            ${t.faq.items
              .map(
                (item) => `<details class="faq__item reveal">
              <summary><span>${item.q}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></summary>
              <div class="faq__answer"><p>${fill(item.a, { source: site.sourceUrl })}</p></div>
            </details>`,
              )
              .join('\n            ')}
          </div>
        </div>
      </section>

      <!-- Download CTA -->
      <section class="cta" id="download" aria-labelledby="cta-title">
        <div class="container">
          <div class="cta__drop">
            <img class="cta__icon reveal" src="${asset('/images/icon-256.webp')}" width="112" height="112" alt="${escapeHtml(t.cta.iconAlt)}" loading="lazy" />
            <h2 class="cta__title reveal" id="cta-title">${t.cta.title}</h2>
            <p class="cta__lede reveal">${site.appStoreLive ? t.cta.lede : t.cta.ledeSoon}</p>
            ${storeBadge(t, lang, { height: 56 })}
            <p class="cta__meta reveal">${t.cta.meta}</p>
            <p class="cta__note reveal">${site.appStoreLive ? t.cta.directNote : t.common.appStoreSoon}</p>
          </div>
        </div>
      </section>`;

  return renderDocument({
    lang,
    t,
    page: 'home',
    title: t.meta.title,
    description: t.meta.description,
    ogTitle: t.meta.ogTitle,
    ogDescription: t.meta.ogDescription,
    head,
    content,
  });
}
