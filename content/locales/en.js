// English copy. Other locales mirror these keys exactly (checked at build time).
// Strings may contain inline HTML. Names of menus, settings and controls use the app's own wording.

export default {
  meta: {
    title: 'PeekGlass — Mirror Your iPhone or iPad on Your Mac',
    alternateName: 'PeekGlass: Phone Mirror',
    description:
      'Mirror an iPhone or iPad on your Mac over USB, inside a realistic device frame. Take presentation-ready screenshots and recordings with backgrounds, padding and shadow. Free, no account, nothing leaves your Mac.',
    ogTitle: 'PeekGlass — Your iPhone, on your Mac',
    ogDescription: 'Mirror an iPhone or iPad over USB in a realistic frame, and take screenshots and recordings worth sharing.',
    ogImageAlt: 'The PeekGlass app icon — two phones, one in front of the other — with the words: PeekGlass, Your iPhone, on your Mac.',
  },

  common: {
    skip: 'Skip to content',
    backToTop: 'PeekGlass, back to top',
    sections: 'Sections',
    download: 'Download',
    appStoreBadge: 'Download on the App Store',
    directDownload: 'Direct download',
    directDownloadLabel: 'Download PeekGlass as a disk image (DMG), without the App Store',
    downloadForMac: 'Download for Mac',
    downloadForMacLabel: 'Download PeekGlass for Mac as a disk image (DMG)',
    appStoreSoon: 'Coming soon to the Mac App Store',
    language: 'Language',
    chooseLanguage: 'Choose language',
    home: 'Home',
    themeToDark: 'Switch to dark appearance',
    themeToLight: 'Switch to light appearance',
  },

  nav: {
    frames: 'Frames',
    captures: 'Captures',
    how: 'How it works',
    privacy: 'Privacy',
    faq: 'FAQ',
  },

  hero: {
    eyebrow: 'PeekGlass for Mac',
    title: 'Your iPhone.<br /><span class="hero__title-glow">Mirrored to your Mac.</span>',
    lede: 'Connect your iPhone or iPad with a cable, and its screen and sound appear live on your Mac — in a window shaped exactly like the device. Present it, record it, or take a screenshot worth sharing.',
    secondary: 'See how it works',
    meta: 'Free · No account · Nothing to install on your iPhone',
    macAlt: 'An iPhone 17 Pro in front of a MacBook. The Mac shows the same screen in a PeekGlass window shaped like the iPhone.',
    live: 'Mirroring live',
    menus: ['File', 'Edit', 'View', 'Window', 'Help'],
  },

  glance: {
    label: 'PeekGlass at a glance',
    finishes: 'frame finishes, plus a color of your own',
    backgrounds: 'colors and gradients for captures',
    apps: 'apps to install on your iPhone',
    connections: 'network connections',
  },

  frames: {
    eyebrow: 'Frames',
    title: 'The window is the device.',
    lede: 'No title bar, no toolbar — just your iPhone or iPad, the way it looks on your desk. Controls appear when you point at it and fade away when you don’t.',
    ticks: [
      '<strong>The right shape for every model:</strong> Dynamic Island, notch or Home button, with the real corner radius and proportions — from iPhone SE to iPad Pro.',
      '<strong>Eight finishes</strong> like the real devices’, a color of your own, or no frame at all.',
      '<strong>Four sizes:</strong> 50 %, 75 %, pixel for pixel, or real-world size — as big on your display as the device itself.',
    ],
  },

  captures: {
    eyebrow: 'Captures',
    title: 'Screenshots worth sharing.',
    lede: 'Press ⌘S for a screenshot or ⌘R to record. Captures look exactly like the window — or sit on a background of your choice, ready for a slide, a store page or a post.',
    ticks: [
      '<strong>Backgrounds:</strong> 16 colors, 16 gradients, a color of your own, or your own picture.',
      '<strong>Padding, shadow and aspect ratio</strong> — square, 4:5, 16:9 or 9:16 — with a live preview.',
      '<strong>Recordings in MP4 or MOV.</strong> MP4 plays almost anywhere; MOV keeps the background transparent around the frame.',
    ],
  },

  how: {
    eyebrow: 'How it works',
    title: 'Plug in. That’s it.',
    lede: 'No app on your iPhone, no Wi-Fi, no account. Just the cable you already have.',
    steps: [
      {
        title: 'Connect a cable',
        body: 'Plug your iPhone or iPad into your Mac with a USB cable that carries data.',
      },
      {
        title: 'Unlock it',
        body: 'Unlock the device. The first time, PeekGlass shows you around and asks for the one permission it needs.',
      },
      {
        title: 'There it is',
        body: 'Its screen and sound appear on your Mac, in a window shaped just like the device.',
      },
    ],
  },

  details: {
    eyebrow: 'Thoughtful details',
    title: 'A Mac app, through and through.',
    cards: [
      {
        title: 'Several devices at once',
        body: 'Each connected iPhone or iPad gets its own window. Closed one by mistake? The Window menu brings it back.',
      },
      {
        title: 'Sound included',
        body: 'Play the device’s sound on your Mac with ⇧⌘M — handy for demos and recordings.',
      },
      {
        title: 'Full screen',
        body: 'Double-click the device to present it full screen, on a background of your choice.',
      },
      {
        title: 'Keep on top',
        body: 'Keep the device above your other windows while you work, with ⌥⌘T.',
      },
      {
        title: 'Ready for iPhone Duo',
        body: 'Fold it and you see the outer display; unfold it and the window grows to the inner one, at the same scale.',
      },
      {
        title: 'Everything from the keyboard',
        body: 'Shortcuts for screenshots, recordings, sizes and more — and every one of them a right-click away on the device.',
      },
    ],
  },

  privacy: {
    eyebrow: 'Privacy',
    title: 'What’s on your iPhone stays on your Mac.',
    lede: 'PeekGlass collects nothing and sends nothing. It doesn’t connect to the internet at all.',
    pillars: [
      { title: 'Only on your Mac', body: 'The picture travels over the cable, straight to PeekGlass. Screenshots and recordings are saved only where you say.' },
      { title: 'In the App Sandbox', body: 'PeekGlass can only reach the device, your Pictures and Movies folders, your Desktop once you allow it, and folders you choose yourself.' },
      { title: 'No account, no tracking', body: 'No sign-up, no analytics, no ads. Plug in and go.' },
    ],
    link: 'Read the Privacy Policy',
  },

  demo: {
    label: 'Interactive demo: an iPhone connected to a Mac with a cable, its screen mirrored in a PeekGlass window',
    hint: 'Your turn: tap the iPhone to open the next app.',
    nextApp: 'Open the next app',
  },

  studio: {
    device: 'Device',
    desktop: 'Desktop',
  },

  faq: {
    eyebrow: 'Questions',
    title: 'Good to know.',
    items: [
      { q: 'Can I control my iPhone from the Mac?', a: 'No — PeekGlass shows your device, it doesn’t control it. You keep tapping and swiping on the iPhone or iPad itself, and your Mac shows every move. That’s exactly what makes it right for demos and lessons.' },
      { q: 'Does it work over Wi-Fi?', a: 'No, PeekGlass needs a USB cable. That keeps the picture sharp and smooth, and nothing travels over a network. If nothing shows up, try another cable — some only charge.' },
      { q: 'Which devices does it work with?', a: 'iPhone and iPad, each in its own frame — from iPhone SE to iPhone 18 Pro, the iPads and iPhone Duo. Your Mac needs macOS 27 or later.' },
      { q: 'Why does PeekGlass ask for the camera and microphone?', a: 'macOS hands over a connected device’s screen the way it hands over a camera, so PeekGlass asks for the camera when you set it up. The sound comes in like a microphone’s, so PeekGlass asks for that only the first time sound plays — say no, and you still see everything. It never turns on your Mac’s own camera or microphone.' },
      { q: 'Where do my screenshots and recordings go?', a: 'Both are saved to your Desktop; screenshots are also copied to the clipboard. PeekGlass asks once for access to the Desktop. If you decline, screenshots go to Pictures and recordings to Movies. In Settings › Saving, you can choose any other folder.' },
      { q: 'Is PeekGlass really free?', a: 'Yes. No price, no in-app purchases, no ads and no account. PeekGlass is open source, too: its code is <a href="{source}">on GitHub</a>.' },
      { q: 'Can I get it without the App Store?', a: 'Yes: the direct download is the same app, notarized by Apple. Only the App Store version updates itself — with the direct download, you install new versions yourself.' },
    ],
  },

  cta: {
    iconAlt: 'PeekGlass app icon',
    title: 'Your iPhone,<br />right on your Mac.',
    lede: 'PeekGlass is free on the Mac App Store.',
    ledeSoon: 'PeekGlass is free. Download it now — the App Store version is on its way.',
    meta: 'Requires macOS 27 or later · Available in 11 languages',
    directNote: 'Prefer not to use the App Store? The direct download is notarized by Apple, but doesn’t update itself.',
  },

  footer: {
    label: 'Legal and contact',
    versions: 'Version History',
    privacy: 'Privacy Policy',
    imprint: 'Legal Notice',
    terms: 'Terms of Use',
    feedback: 'Send Feedback',
    source: 'Open Source',
    disclaimer:
      'Apple, the Apple logo, iPad, iPhone, Mac, MacBook, macOS and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.',
  },

  versions: {
    title: 'Version history',
    lede: 'What’s new in each version of PeekGlass.',
    description: 'Every PeekGlass release and what it brought — iPhone and iPad mirroring for the Mac.',
    version: 'Version',
  },

  legal: {
    effective: 'Effective',
    lastUpdated: 'Effective date',
    contents: 'Contents',
    otherLanguages: 'Also available in',
    backHome: 'Back to PeekGlass',
    privacyTitle: 'Privacy Policy',
    privacyDescription: 'How PeekGlass handles your data: no personal data is collected, and the mirrored screen stays on your Mac.',
    termsTitle: 'Terms of Use',
    termsDescription: 'The terms of use for the PeekGlass app: Apple’s Standard EULA plus a few short additions — liability.',
    imprintTitle: 'Legal Notice (Impressum)',
    imprintDescription: 'Legal notice (Impressum) for PeekGlass: provider information pursuant to § 5 DDG.',
    redirecting: 'Redirecting…',
  },

  // Mac App Store screenshots (scripts/build-store-screenshots.mjs): the line under each headline.
  store: {
    mirror: 'Screen and sound, live over a cable, in a window shaped like your device. Present it, record it, share it.',
    connect: 'Nothing to install on your iPhone. No Wi‑Fi, no setup: just the cable you already have.',
    captures: 'Press ⌘S or ⌘R: a framed screenshot or recording on the background you choose, ready for slides, store pages and posts.',
    frames: 'No title bar, no clutter. Your iPhone or iPad in its real shape and size, in eight finishes.',
    simpleTitle: 'Mirroring, made simple.',
    simple: 'Plug in your iPhone or iPad and there it is: nothing to set up, and nothing leaves your Mac.',
    meta: 'Free · No account · No ads',
  },
};
