// German copy. Mirrors the keys of en.js exactly (checked at build time). Uses "du", as on the rest of the site.
// Strings may contain inline HTML. Names of menus, settings and controls use the app's own wording.

export default {
  meta: {
    title: 'PeekGlass — iPhone oder iPad auf dem Mac spiegeln',
    alternateName: 'PeekGlass: Bildschirm spiegeln',
    description:
      'Spiegle dein iPhone oder iPad per USB auf den Mac, in einem realistischen Geräterahmen. Erstelle präsentationsreife Bildschirmfotos und Aufnahmen mit Hintergrund, Rand und Schatten. Kostenlos, ohne Konto, und nichts verlässt deinen Mac.',
    ogTitle: 'PeekGlass — Dein iPhone auf deinem Mac',
    ogDescription: 'Spiegle dein iPhone oder iPad per USB in einem realistischen Rahmen und erstelle Bildschirmfotos und Aufnahmen, die sich sehen lassen können.',
    ogImageAlt: 'Das PeekGlass-App-Icon — zwei Telefone, eines vor dem anderen — mit dem Schriftzug: PeekGlass, Your iPhone, on your Mac.',
  },

  common: {
    skip: 'Zum Inhalt springen',
    backToTop: 'PeekGlass, nach oben',
    sections: 'Bereiche',
    download: 'Laden',
    appStoreBadge: 'Laden im App Store',
    directDownload: 'Direkter Download',
    directDownloadLabel: 'PeekGlass als Disk-Image (DMG) laden, ohne App Store',
    downloadForMac: 'Für Mac laden',
    downloadForMacLabel: 'PeekGlass für Mac als Disk-Image (DMG) laden',
    appStoreSoon: 'Bald im Mac App Store',
    language: 'Sprache',
    chooseLanguage: 'Sprache wählen',
    home: 'Startseite',
    themeToDark: 'Zur dunklen Darstellung wechseln',
    themeToLight: 'Zur hellen Darstellung wechseln',
  },

  nav: {
    frames: 'Rahmen',
    captures: 'Aufnahmen',
    how: 'So geht’s',
    privacy: 'Datenschutz',
    faq: 'FAQ',
  },

  hero: {
    eyebrow: 'PeekGlass für den Mac',
    title: 'Dein iPhone.<br /><span class="hero__title-glow">Gespiegelt auf deinen Mac.</span>',
    lede: 'Schließ dein iPhone oder iPad mit einem Kabel an, und Bildschirm und Ton erscheinen live auf deinem Mac — in einem Fenster, das genau die Form des Geräts hat. Präsentiere es, nimm es auf oder mach ein Bildschirmfoto, das sich sehen lassen kann.',
    secondary: 'So funktioniert’s',
    meta: 'Kostenlos · Ohne Konto · Nichts auf dem iPhone installieren',
    macAlt: 'Ein iPhone 17 Pro vor einem MacBook. Der Mac zeigt denselben Bildschirm in einem PeekGlass-Fenster in der Form des iPhone.',
    live: 'Live gespiegelt',
    menus: ['Ablage', 'Bearbeiten', 'Darstellung', 'Fenster', 'Hilfe'],
  },

  glance: {
    label: 'PeekGlass auf einen Blick',
    finishes: 'Rahmenausführungen, dazu eine eigene Farbe',
    backgrounds: 'Farben und Verläufe für Aufnahmen',
    apps: 'Apps, die du auf dem iPhone installieren musst',
    connections: 'Netzwerkverbindungen',
  },

  frames: {
    eyebrow: 'Rahmen',
    title: 'Das Fenster ist das Gerät.',
    lede: 'Keine Titelleiste, keine Symbolleiste — nur dein iPhone oder iPad, so wie es auf deinem Schreibtisch aussieht. Die Steuerelemente erscheinen, wenn du darauf zeigst, und verschwinden wieder, sobald du weiterziehst.',
    ticks: [
      '<strong>Die richtige Form für jedes Modell:</strong> Dynamic Island, Notch oder Home-Taste, mit echtem Eckenradius und echten Proportionen — vom iPhone SE bis zum iPad Pro.',
      '<strong>Acht Ausführungen</strong> wie bei den echten Geräten, eine eigene Farbe oder ganz ohne Rahmen.',
      '<strong>Vier Größen:</strong> 50 %, 75 %, Pixel für Pixel oder Originalgröße — auf deinem Bildschirm so groß wie das Gerät selbst.',
    ],
  },

  captures: {
    eyebrow: 'Aufnahmen',
    title: 'Bildschirmfotos zum Vorzeigen.',
    lede: 'Drück ⌘S für ein Bildschirmfoto oder ⌘R für eine Bildschirmaufnahme. Aufnahmen sehen genau so aus wie das Fenster — oder liegen auf einem Hintergrund deiner Wahl, bereit für eine Folie, eine Store-Seite oder einen Post.',
    ticks: [
      '<strong>Hintergründe:</strong> 16 Farben, 16 Verläufe, eine eigene Farbe oder dein eigenes Bild.',
      '<strong>Rand, Schatten und Seitenverhältnis</strong> — Quadrat, 4:5, 16:9 oder 9:16 — mit Live-Vorschau.',
      '<strong>Bildschirmaufnahmen in MP4 oder MOV.</strong> MP4 läuft fast überall, MOV behält den transparenten Hintergrund um den Rahmen.',
    ],
  },

  how: {
    eyebrow: 'So geht’s',
    title: 'Anschließen. Fertig.',
    lede: 'Keine App auf dem iPhone, kein WLAN, kein Konto. Nur das Kabel, das du schon hast.',
    steps: [
      {
        title: 'Kabel anschließen',
        body: 'Verbinde dein iPhone oder iPad über ein USB-Kabel, das Daten überträgt, mit deinem Mac.',
      },
      {
        title: 'Entsperren',
        body: 'Entsperre das Gerät. Beim ersten Mal führt dich PeekGlass durch die Einrichtung und fragt nach der einen Erlaubnis, die es braucht.',
      },
      {
        title: 'Schon da',
        body: 'Bildschirm und Ton erscheinen auf deinem Mac, in einem Fenster, das genau die Form des Geräts hat.',
      },
    ],
  },

  details: {
    eyebrow: 'Durchdachte Details',
    title: 'Durch und durch eine Mac-App.',
    cards: [
      {
        title: 'Mehrere Geräte gleichzeitig',
        body: 'Jedes angeschlossene iPhone oder iPad bekommt sein eigenes Fenster. Versehentlich eins geschlossen? Das Menü „Fenster“ holt es zurück.',
      },
      {
        title: 'Mit Ton',
        body: 'Gib den Ton des Geräts mit ⇧⌘M auf deinem Mac wieder — praktisch für Demos und Aufnahmen.',
      },
      {
        title: 'Vollbildmodus',
        body: 'Doppelklicke auf das Gerät, um es im Vollbildmodus zu präsentieren, auf einem Hintergrund deiner Wahl.',
      },
      {
        title: 'Immer im Vordergrund',
        body: 'Halte das Gerät mit ⌥⌘T über deinen anderen Fenstern, während du arbeitest.',
      },
      {
        title: 'Bereit für iPhone Duo',
        body: 'Zugeklappt siehst du das äußere Display, aufgeklappt wächst das Fenster auf das innere — im selben Maßstab.',
      },
      {
        title: 'Alles per Tastatur',
        body: 'Tastaturkurzbefehle für Bildschirmfotos, Aufnahmen, Größen und mehr — und jeder davon auch per Rechtsklick auf das Gerät.',
      },
    ],
  },

  privacy: {
    eyebrow: 'Datenschutz',
    title: 'Was auf deinem iPhone ist, bleibt auf deinem Mac.',
    lede: 'PeekGlass erfasst nichts und sendet nichts. Die App verbindet sich überhaupt nicht mit dem Internet.',
    pillars: [
      { title: 'Nur auf deinem Mac', body: 'Das Bild kommt über das Kabel direkt zu PeekGlass. Bildschirmfotos und Aufnahmen werden nur dort gesichert, wo du es festlegst.' },
      { title: 'In der App Sandbox', body: 'PeekGlass kann nur auf das Gerät, deine Ordner „Bilder“ und „Filme“, nach deiner Erlaubnis auf den Schreibtisch und auf Ordner zugreifen, die du selbst auswählst.' },
      { title: 'Kein Konto, kein Tracking', body: 'Keine Anmeldung, keine Analyse, keine Werbung. Anschließen und loslegen.' },
    ],
    link: 'Datenschutzerklärung lesen',
  },

  demo: {
    label: 'Interaktive Demo: ein iPhone, per Kabel an einen Mac angeschlossen, dessen Bildschirm in einem PeekGlass-Fenster erscheint',
    hint: 'Jetzt du: Tippe auf das iPhone, um die nächste App zu öffnen.',
    nextApp: 'Nächste App öffnen',
  },

  studio: {
    device: 'Gerät',
    desktop: 'Schreibtisch',
  },

  faq: {
    eyebrow: 'Fragen',
    title: 'Gut zu wissen.',
    items: [
      { q: 'Kann ich mein iPhone vom Mac aus steuern?', a: 'Nein – PeekGlass zeigt dein Gerät, es steuert es nicht. Du tippst und wischst weiter auf dem iPhone oder iPad selbst, und dein Mac zeigt jede Bewegung. Genau das macht es ideal für Demos und Unterricht.' },
      { q: 'Funktioniert es über WLAN?', a: 'Nein, PeekGlass braucht ein USB-Kabel. So bleibt das Bild scharf und flüssig, und nichts geht über ein Netzwerk. Erscheint nichts, probier ein anderes Kabel – manche laden nur.' },
      { q: 'Mit welchen Geräten funktioniert es?', a: 'Mit iPhone und iPad, jeweils im passenden Rahmen – vom iPhone SE bis zum iPhone 18 Pro, den iPads und dem iPhone Duo. Dein Mac braucht macOS 27 oder neuer.' },
      { q: 'Warum fragt PeekGlass nach Kamera und Mikrofon?', a: 'macOS liefert das Bild eines angeschlossenen Geräts so wie eine Kamera – deshalb fragt PeekGlass bei der Einrichtung nach der Kamera. Der Ton kommt wie von einem Mikrofon; danach fragt PeekGlass erst, wenn zum ersten Mal Ton läuft. Sagst du Nein, siehst du trotzdem alles. Die Kamera und das Mikrofon deines Macs schaltet es nie ein.' },
      { q: 'Wo landen meine Bildschirmfotos und Aufnahmen?', a: 'Beides wird auf deinem Schreibtisch gesichert, Bildschirmfotos werden außerdem in die Zwischenablage kopiert. PeekGlass fragt einmal nach dem Zugriff auf den Schreibtisch. Lehnst du ab, landen Bildschirmfotos in „Bilder“ und Aufnahmen in „Filme“. Unter Einstellungen › Sichern kannst du jeden anderen Ordner wählen.' },
      { q: 'Ist PeekGlass wirklich kostenlos?', a: 'Ja. Kein Preis, keine In-App-Käufe, keine Werbung und kein Account. PeekGlass ist außerdem Open Source: Der Code liegt <a href="{source}">auf GitHub</a>.' },
      { q: 'Bekomme ich es auch ohne App Store?', a: 'Ja: Der direkte Download ist dieselbe App, von Apple notarisiert. Nur die App-Store-Version aktualisiert sich selbst – beim direkten Download installierst du neue Versionen selbst.' },
    ],
  },

  cta: {
    iconAlt: 'PeekGlass-App-Icon',
    title: 'Dein iPhone,<br />direkt auf deinem Mac.',
    lede: 'PeekGlass gibt es kostenlos im Mac App Store.',
    ledeSoon: 'PeekGlass ist kostenlos. Lade es jetzt – die App-Store-Version ist unterwegs.',
    meta: 'Erfordert macOS 27 oder neuer · Verfügbar in 11 Sprachen',
    directNote: 'Lieber ohne App Store? Der direkte Download ist von Apple notarisiert, aktualisiert sich aber nicht selbst.',
  },

  footer: {
    label: 'Rechtliches und Kontakt',
    versions: 'Versionshistorie',
    privacy: 'Datenschutzerklärung',
    imprint: 'Impressum',
    terms: 'Nutzungsbedingungen',
    feedback: 'Feedback senden',
    source: 'Open Source',
    disclaimer:
      'Apple, das Apple Logo, iPad, iPhone, Mac, MacBook, macOS und App Store sind Marken der Apple Inc., die in den USA und weiteren Ländern eingetragen sind.',
  },

  versions: {
    title: 'Versionshistorie',
    lede: 'Was jede Version von PeekGlass gebracht hat.',
    description: 'Alle Versionen von PeekGlass und was sie gebracht haben – iPhone- und iPad-Spiegelung für den Mac.',
    version: 'Version',
  },

  legal: {
    effective: 'Gültig ab',
    lastUpdated: 'Gültig ab',
    contents: 'Inhalt',
    otherLanguages: 'Auch verfügbar auf',
    backHome: 'Zurück zu PeekGlass',
    privacyTitle: 'Datenschutzerklärung',
    privacyDescription: 'Wie PeekGlass mit deinen Daten umgeht: Es werden keine personenbezogenen Daten erhoben, und der gespiegelte Bildschirm bleibt auf deinem Mac.',
    termsTitle: 'Nutzungsbedingungen',
    termsDescription: 'Die Nutzungsbedingungen der App PeekGlass: Apples Standard-EULA und einige kurze Ergänzungen — Haftung.',
    imprintTitle: 'Impressum',
    imprintDescription: 'Impressum von PeekGlass: Anbieterkennzeichnung gemäß § 5 DDG.',
    redirecting: 'Weiterleitung …',
  },

  // Mac App Store screenshots (scripts/build-store-screenshots.mjs): the line under each headline.
  store: {
    mirror: 'Bild und Ton, live über ein Kabel, in einem Fenster in der Form deines Geräts. Präsentiere es, nimm es auf, teile es.',
    connect: 'Nichts auf dem iPhone installieren. Kein WLAN, keine Einrichtung: nur das Kabel, das du schon hast.',
    captures: 'Drück ⌘S oder ⌘R: ein Bildschirmfoto oder eine Aufnahme im Rahmen, auf dem Hintergrund deiner Wahl, bereit für Folien, Store-Seiten und Posts.',
    frames: 'Keine Titelleiste, kein Ballast. Dein iPhone oder iPad in echter Form und Größe, in acht Ausführungen.',
    simpleTitle: 'Spiegeln, ganz einfach.',
    simple: 'iPhone oder iPad anschließen, und schon ist es da: nichts einzurichten, und nichts verlässt deinen Mac.',
    meta: 'Kostenlos · Ohne Konto · Ohne Werbung',
  },
};
