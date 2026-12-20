# PeekGlass website

Marketing site for [PeekGlass](https://github.com/LinkAndreas/PeekGlass) — iPhone and iPad mirroring for the Mac — in
eleven languages (English, German, French, Spanish, Italian, Portuguese (Brazil), Dutch, Japanese, Korean,
Simplified Chinese and Russian), with its Privacy Policy, Terms of Use, Legal Notice and version history. Static
HTML rendered at build time, built with Vite. Same structure as the
[ImgZen](https://github.com/LinkAndreas/ImgZen-Website) and [Timity](https://github.com/LinkAndreas/Timity-Website)
websites.

```bash
npm install
npm run dev       # local development (re-renders when content or templates change)
npm run build     # production build → dist/
npm run preview   # serve dist/
```

## Pages

| Path | Page |
|---|---|
| `/` · `/<lang>/` | Landing page (English at the root; `de`, `fr`, `es`, `it`, `pt-br`, `nl`, `ja`, `ko`, `zh`, `ru`) |
| `/privacy/<lang>/` | Privacy Policy |
| `/termsofuse/<lang>/` | Terms of Use |
| `/imprint/<lang>/` | Legal Notice (Impressum; the German page is the binding one) |
| `/versions/<lang>/` | Version history, from `content/releases.js` |
| `/privacy/` · `/termsofuse/` · `/imprint/` · `/versions/` | Forward to the visitor's language |

`/privacy/<lang>/` and `/termsofuse/<lang>/` are set in App Store Connect — keep them. On a first visit, the
English root page forwards visitors whose browser prefers one of the other languages; choosing a language in the
switcher is remembered and turns this off.

## Where things live

| Path | What |
|---|---|
| `content/locales/<lang>.js` | All page copy per language — keys must match `en.js` (checked at build) |
| `content/legal/<doc>.<lang>.html` | Privacy Policy, Terms of Use and Legal Notice text |
| `content/site.js` | URLs, App Store ID, developer details, legal effective date, languages (URL code, BCP 47 tag, OG locale) |
| `content/app-strings.json` | The app's own labels used by the interactive demos (finishes, background, aspect ratio, …) in every language, copied from its String Catalog: `node scripts/sync-app-strings.mjs <path>/PeekGlass/Localizable.xcstrings` |
| `content/releases.js` | Mac App Store releases with their notes in every language |
| `content/screenshots/<lang>/` | Captures of the app's windows and DemoPhone's iPhone screens, for the hero and the App Store (see below) |
| `content/brand/` | App icon: `icon.png` (its layers from the app's `PeekGlass.icon`, flat) and `icon-rounded.png` (as macOS renders it) |
| `scripts/templates/` | Page templates (layout, home, legal, versions) and the home page's interactive demos (`demos.js`) |
| `scripts/render.mjs` | Renders all pages into `site/` and writes `public/sitemap.xml` |
| `scripts/build-images.mjs` | Icons, the Mac and Settings mockups and the social preview image |
| `scripts/capture/` | Captures the window screenshots from the app's demo mode |
| `site/src/` | Client code: styles (the hero's MacBook and iPhone in `styles/hero.css`), nav/reveal/theme (`main.js`), and the live mirroring demo, frame studio and capture playground (`demos.js`, `styles/demos.css`) |
| `tools/DemoPhone/` | DemoPhone, an invented iOS app (music player, focus tracker, team chat) in 11 languages, whose screens the device windows show |
| `public/` | Static files: images, icons, OG image |

`site/**/*.html`, `public/sitemap.xml` and `public/robots.txt` are generated — edit `content/` or the templates
instead.

## Screenshots and mockups

The hero is real: PeekGlass's own windows, mirroring real iOS screens (the sections below it draw their frames
in HTML and CSS, so visitors can try finishes and backgrounds). The screens come from
**DemoPhone** (`tools/DemoPhone`), an invented SwiftUI app made only for this site — a music player, a focus tracker
and a team chat, in all eleven languages — so no one's real data or apps appear. Capture it in the iOS Simulator
(needs [XcodeGen](https://github.com/yonaskolb/XcodeGen); boot an iPhone 17 Pro or 18 Pro and an iPad Pro 11″ first):

```bash
tools/DemoPhone/capture.sh <iphone-simulator-id>=iphone <ipad-simulator-id>=ipad
```

It saves the screens to `~/Pictures/PeekGlassSite/<lang>/`, where PeekGlass (sandboxed) can read them. Then build
the app in its repository (`NO_OPEN=1 ./build.sh`) and, with Screen Recording allowed for your terminal:

```bash
scripts/capture/capture.sh ~/Development/Swift/PeekGlass/build/PeekGlass.app
```

It launches PeekGlass's demo mode in every language with DemoPhone's screens and saves to `content/screenshots/<lang>/`:
the iPhone window with each screen (`mirror-*`), in each of the eight finishes (`finish-*`), the iPad window, the
Settings tabs and the welcome window, plus the iPhone screens themselves (`phone-*`).

`npm run images` turns them into the hero's images: an iPhone in front of a MacBook in Apple's own bezels (MacBook
Neo and iPhone 17 Pro in Silver), the device window laid over the Mac's screen. The bezels are Apple Design Resources, licensed for mock-ups only: they must
not be extracted or redistributed on their own, so they are **not** in this repository. Download `Bezel-MacBook-Neo`
and `Bezel-iPhone-17` from [developer.apple.com/design/resources](https://developer.apple.com/design/resources/),
mount them, and run:

```bash
BEZELS=/Volumes npm run images
```

Without `BEZELS`, the existing MacBook and iPhone mock-ups are kept. `npm run store` then writes the Mac App Store
screenshots to `store-screenshots/`.

## Deploying

The site is served at **https://peekglass.linkandreas.de**, the same way as `imgzen.linkandreas.de`: a Docker image
with [Caddy](https://caddyserver.com) on port 32776 (compression, caching and security headers in
`docker/Caddyfile`), on the Hostinger VPS behind the Cloudflare Tunnel. The container publishes no ports; it joins
the shared Docker network `web`, where the `cloudflared` container reaches it at `http://peekglass-website:32776`.

Every merge into `main` (each release) runs `.github/workflows/deploy-vps.yml`: GitHub builds the image and pushes it
to `ghcr.io/linkandreas/peekglass-website`, tagged with the commit SHA. The VPS then only receives `compose.yaml` in
`~/peekglass-website`, pulls that image and restarts the container. It can also be started by hand under
**Actions › Deploy to Hostinger VPS › Run workflow**.

To roll back, run on the VPS: `cd ~/peekglass-website && TAG=<older commit sha> docker compose up -d`.

### First-time setup

1. **Create the repository** on GitHub, `LinkAndreas/PeekGlass-Website` (public, no README or license — this
   repository brings its own), and push both branches:

   ```bash
   git remote add origin git@github.com:LinkAndreas/PeekGlass-Website.git
   git push -u origin main develop
   ```

   Pushing `main` starts the first deployment, which fails until the secrets below exist; re-run it afterwards.
2. **Secrets** — in the repository, under **Settings › Secrets and variables › Actions**, add the same three as for
   the other websites: `HOSTINGER_HOST` (VPS IP address), `HOSTINGER_USERNAME` (SSH user, e.g. `root`) and
   `HOSTINGER_SSH_KEY` (the private deploy key authorized on the VPS).
3. **Environment** — the deploy job runs in the `production` environment, which GitHub creates on the first run.
4. **Package visibility** — after the first successful build, open the `peekglass-website` package under your
   GitHub profile › Packages and connect it to the repository (Package settings › Manage Actions access) if GitHub
   didn't. The VPS logs in with the job's token, so the package can stay private.
5. **Domain** — in Cloudflare **Zero Trust › Networks › Tunnels**, edit the tunnel and add a public hostname:
   subdomain `peekglass`, domain `linkandreas.de`, service **HTTP**, URL `peekglass-website:32776`. Cloudflare
   creates the DNS record and serves HTTPS.

To run it locally:
`docker build -t peekglass-website . && docker run --rm -p 32776:32776 peekglass-website` → <http://localhost:32776>.

### Anywhere else

`npm run build` outputs a static site in `dist/` with relative asset URLs, so it can be served from any host and
path. `SITE_URL` sets the canonical URL used in links, the sitemap and `robots.txt` (default
`https://peekglass.linkandreas.de/`, see `content/site.js`).

## License

The code is available under the [MIT License](LICENSE). The PeekGlass name, icon and screenshots, the Apple device
mockups and the App Store badges are excluded — see [NOTICE.md](NOTICE.md).
