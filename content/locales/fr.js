// French copy. Mirrors the keys of en.js exactly (checked at build time). Uses "tu" (tutoiement).
// Normal spaces before : ; ? ! and inside « » become narrow no-break spaces at render time.
// Strings may contain inline HTML. Names of menus, settings and controls use the app's own wording.

export default {
  meta: {
    title: 'PeekGlass — Recopie ton iPhone ou ton iPad sur ton Mac',
    alternateName: 'PeekGlass : Recopie d’écran',
    description:
      'Recopie un iPhone ou un iPad sur ton Mac via USB, dans un cadre fidèle à l’appareil. Réalise des captures d’écran et des enregistrements prêts à présenter, avec arrière-plan, marge et ombre. Gratuit, sans compte, et rien ne quitte ton Mac.',
    ogTitle: 'PeekGlass — Ton iPhone, sur ton Mac',
    ogDescription: 'Recopie un iPhone ou un iPad via USB dans un cadre réaliste, et réalise des captures d’écran et des enregistrements qui méritent d’être partagés.',
    ogImageAlt: 'L’icône de l’app PeekGlass — deux téléphones, l’un devant l’autre — avec le texte : PeekGlass, Your iPhone, on your Mac.',
  },

  common: {
    skip: 'Aller au contenu',
    backToTop: 'PeekGlass, retour en haut',
    sections: 'Sections',
    download: 'Télécharger',
    appStoreBadge: 'Télécharger dans l’App Store',
    directDownload: 'Téléchargement direct',
    directDownloadLabel: 'Télécharger PeekGlass en image disque (DMG), sans l’App Store',
    downloadForMac: 'Télécharger pour Mac',
    downloadForMacLabel: 'Télécharger PeekGlass pour Mac en image disque (DMG)',
    appStoreSoon: 'Bientôt sur le Mac App Store',
    language: 'Langue',
    chooseLanguage: 'Choisir la langue',
    home: 'Accueil',
    themeToDark: 'Passer à l’apparence sombre',
    themeToLight: 'Passer à l’apparence claire',
  },

  nav: {
    frames: 'Cadres',
    captures: 'Captures',
    how: 'Fonctionnement',
    privacy: 'Confidentialité',
    faq: 'FAQ',
  },

  hero: {
    eyebrow: 'PeekGlass pour Mac',
    title: 'Votre iPhone.<br /><span class="hero__title-glow">Recopié sur votre Mac.</span>',
    lede: 'Branchez votre iPhone ou iPad avec un câble : son écran et son son apparaissent en direct sur votre Mac, dans une fenêtre qui a exactement la forme de l’appareil. Présentez-le, enregistrez-le ou prenez une capture qui mérite d’être partagée.',
    secondary: 'Voir comment ça marche',
    meta: 'Gratuit · Sans compte · Rien à installer sur ton iPhone',
    macAlt: 'Un iPhone 17 Pro devant un MacBook. Le Mac affiche le même écran dans une fenêtre PeekGlass qui a la forme de l’iPhone.',
    live: 'Recopie en direct',
    menus: ['Fichier', 'Édition', 'Présentation', 'Fenêtre', 'Aide'],
  },

  glance: {
    label: 'PeekGlass en bref',
    finishes: 'finitions de cadre, plus une couleur à toi',
    backgrounds: 'couleurs et dégradés pour les captures',
    apps: 'app à installer sur ton iPhone',
    connections: 'connexion réseau',
  },

  frames: {
    eyebrow: 'Cadres',
    title: 'La fenêtre, c’est l’appareil.',
    lede: 'Pas de barre de titre, pas de barre d’outils — juste ton iPhone ou ton iPad, tel qu’il apparaît sur ton bureau. Les commandes s’affichent quand tu le survoles et s’effacent quand tu t’en éloignes.',
    ticks: [
      '<strong>La bonne forme pour chaque modèle :</strong> Dynamic Island, encoche ou bouton principal, avec le vrai rayon des coins et les vraies proportions — de l’iPhone SE à l’iPad Pro.',
      '<strong>Huit finitions</strong> comme celles des vrais appareils, une couleur à toi, ou pas de cadre du tout.',
      '<strong>Quatre tailles :</strong> 50 %, 75 %, pixel pour pixel ou taille réelle — aussi grand à l’écran que l’appareil lui-même.',
    ],
  },

  captures: {
    eyebrow: 'Captures',
    title: 'Des captures dignes d’être partagées.',
    lede: 'Appuie sur ⌘S pour une capture d’écran ou sur ⌘R pour enregistrer. Tes captures sont identiques à la fenêtre — ou se posent sur l’arrière-plan de ton choix, prêtes pour une présentation, une page de boutique ou une publication.',
    ticks: [
      '<strong>Arrière-plans :</strong> 16 couleurs, 16 dégradés, une couleur à toi ou ta propre image.',
      '<strong>Marge, ombre et format</strong> — carré, 4:5, 16:9 ou 9:16 — avec aperçu en direct.',
      '<strong>Enregistrements en MP4 ou MOV.</strong> Le MP4 est lu presque partout ; le MOV conserve l’arrière-plan transparent autour du cadre.',
    ],
  },

  how: {
    eyebrow: 'Fonctionnement',
    title: 'Tu branches. C’est tout.',
    lede: 'Aucune app sur ton iPhone, pas de Wi-Fi, pas de compte. Juste le câble que tu as déjà.',
    steps: [
      {
        title: 'Branche un câble',
        body: 'Relie ton iPhone ou ton iPad à ton Mac avec un câble USB qui transmet les données.',
      },
      {
        title: 'Déverrouille-le',
        body: 'Déverrouille l’appareil. La première fois, PeekGlass te guide et te demande la seule autorisation dont il a besoin.',
      },
      {
        title: 'Et voilà',
        body: 'L’écran et le son de l’appareil apparaissent sur ton Mac, dans une fenêtre qui en épouse exactement la forme.',
      },
    ],
  },

  details: {
    eyebrow: 'Des détails soignés',
    title: 'Une vraie app Mac, jusqu’au bout.',
    cards: [
      {
        title: 'Plusieurs appareils à la fois',
        body: 'Chaque iPhone ou iPad branché a sa propre fenêtre. Tu en as fermé une par erreur ? Le menu Fenêtre la fait revenir.',
      },
      {
        title: 'Le son aussi',
        body: 'Écoute le son de l’appareil sur ton Mac avec ⇧⌘M — pratique pour les démos et les enregistrements.',
      },
      {
        title: 'Plein écran',
        body: 'Double-clique sur l’appareil pour le présenter en plein écran, sur l’arrière-plan de ton choix.',
      },
      {
        title: 'Garder au premier plan',
        body: 'Garde l’appareil au-dessus de tes autres fenêtres pendant que tu travailles, avec ⌥⌘T.',
      },
      {
        title: 'Prêt pour l’iPhone Duo',
        body: 'Replié, tu vois l’écran extérieur ; déplié, la fenêtre s’agrandit à la taille de l’écran intérieur, à la même échelle.',
      },
      {
        title: 'Tout au clavier',
        body: 'Des raccourcis pour les captures d’écran, les enregistrements, les tailles et plus encore — et chacun d’eux à portée de clic droit sur l’appareil.',
      },
    ],
  },

  privacy: {
    eyebrow: 'Confidentialité',
    title: 'Ce qui est sur ton iPhone reste sur ton Mac.',
    lede: 'PeekGlass ne collecte rien et n’envoie rien. L’app ne se connecte jamais à Internet.',
    pillars: [
      { title: 'Uniquement sur ton Mac', body: 'L’image passe par le câble, directement vers PeekGlass. Les captures d’écran et les enregistrements sont sauvegardés uniquement là où tu le décides.' },
      { title: 'Dans l’App Sandbox', body: 'PeekGlass n’a accès qu’à l’appareil, à tes dossiers Images et Vidéos, à ton bureau une fois que tu l’as autorisé, et aux dossiers que tu choisis toi-même.' },
      { title: 'Sans compte, sans pistage', body: 'Pas d’inscription, pas d’analyse, pas de publicité. Tu branches et c’est parti.' },
    ],
    link: 'Lire la politique de confidentialité',
  },

  demo: {
    label: 'Démo interactive : un iPhone branché à un Mac par un câble, son écran affiché dans une fenêtre PeekGlass',
    hint: 'À toi : touche l’iPhone pour ouvrir l’app suivante.',
    nextApp: 'Ouvrir l’app suivante',
  },

  studio: {
    device: 'Appareil',
    desktop: 'Bureau',
  },

  faq: {
    eyebrow: 'Questions',
    title: 'Bon à savoir.',
    items: [
      { q: 'Puis-je contrôler mon iPhone depuis le Mac ?', a: 'Non : PeekGlass affiche ton appareil, il ne le contrôle pas. Tu continues de toucher et de balayer sur l’iPhone ou l’iPad lui-même, et ton Mac montre chaque geste. C’est justement ce qui le rend idéal pour les démos et les cours.' },
      { q: 'Est-ce que ça marche en Wi-Fi ?', a: 'Non, PeekGlass a besoin d’un câble USB. L’image reste ainsi nette et fluide, et rien ne passe par un réseau. Si rien ne s’affiche, essaie un autre câble : certains ne font que charger.' },
      { q: 'Avec quels appareils fonctionne-t-il ?', a: 'Avec l’iPhone et l’iPad, chacun dans son propre cadre : de l’iPhone SE à l’iPhone 18 Pro, les iPad et l’iPhone Duo. Ton Mac doit avoir macOS 27 ou une version ultérieure.' },
      { q: 'Pourquoi PeekGlass demande-t-il l’accès à la caméra et au micro ?', a: 'macOS transmet l’image d’un appareil branché comme celle d’une caméra : PeekGlass te demande donc l’accès à la caméra lors de la configuration. Le son arrive comme celui d’un micro : PeekGlass ne le demande que la première fois que le son est lu. Si tu refuses, tu vois quand même tout. Il n’allume jamais la caméra ni le micro de ton Mac.' },
      { q: 'Où vont mes captures d’écran et mes enregistrements ?', a: 'Les deux sont enregistrés sur ton bureau ; les captures d’écran sont aussi copiées dans le presse-papiers. PeekGlass demande une seule fois l’accès au bureau. Si tu refuses, les captures vont dans Images et les enregistrements dans Vidéos. Dans Réglages › Enregistrement, tu peux choisir n’importe quel autre dossier.' },
      { q: 'PeekGlass est-il vraiment gratuit ?', a: 'Oui. Pas de prix, pas d’achats intégrés, pas de pub et pas de compte. PeekGlass est aussi open source : son code est <a href="{source}">sur GitHub</a>.' },
      { q: 'Puis-je l’obtenir sans l’App Store ?', a: 'Oui : le téléchargement direct est la même app, notariée par Apple. Seule la version de l’App Store se met à jour toute seule ; avec le téléchargement direct, tu installes toi-même les nouvelles versions.' },
    ],
  },

  cta: {
    iconAlt: 'Icône de l’app PeekGlass',
    title: 'Ton iPhone,<br />directement sur ton Mac.',
    lede: 'PeekGlass est gratuit sur le Mac App Store.',
    ledeSoon: 'PeekGlass est gratuit. Télécharge-le dès maintenant – la version App Store arrive bientôt.',
    meta: 'Nécessite macOS 27 ou version ultérieure · Disponible en 11 langues',
    directNote: 'Tu préfères te passer de l’App Store ? Le téléchargement direct est notarié par Apple, mais ne se met pas à jour tout seul.',
  },

  footer: {
    label: 'Informations légales et contact',
    versions: 'Historique des versions',
    privacy: 'Politique de confidentialité',
    imprint: 'Mentions légales',
    terms: 'Conditions d’utilisation',
    feedback: 'Envoyer un commentaire',
    source: 'Open source',
    disclaimer:
      'Apple, le logo Apple, iPad, iPhone, Mac, MacBook, macOS et App Store sont des marques d’Apple Inc., déposées aux États-Unis et dans d’autres pays.',
  },

  versions: {
    title: 'Historique des versions',
    lede: 'Les nouveautés de chaque version de PeekGlass.',
    description: 'Toutes les versions de PeekGlass et leurs nouveautés — la recopie d’iPhone et d’iPad pour Mac.',
    version: 'Version',
  },

  legal: {
    effective: 'En vigueur depuis le',
    lastUpdated: 'Date d’entrée en vigueur',
    contents: 'Sommaire',
    otherLanguages: 'Également disponible en',
    backHome: 'Retour à PeekGlass',
    privacyTitle: 'Politique de confidentialité',
    privacyDescription: 'Comment PeekGlass traite tes données : aucune donnée personnelle n’est collectée, et l’écran recopié reste sur ton Mac.',
    termsTitle: 'Conditions d’utilisation',
    termsDescription: 'Les conditions d’utilisation de l’app PeekGlass : le contrat de licence standard d’Apple (EULA), complété de quelques points courts : responsabilité.',
    imprintTitle: 'Mentions légales (Impressum)',
    imprintDescription: 'Mentions légales (Impressum) de PeekGlass : informations sur le prestataire conformément au § 5 DDG.',
    redirecting: 'Redirection…',
  },

  // Mac App Store screenshots (scripts/build-store-screenshots.mjs): the line under each headline.
  store: {
    mirror: 'L’écran et le son, en direct par un câble, dans une fenêtre à la forme de ton appareil. Présente-le, enregistre-le, partage-le.',
    connect: 'Rien à installer sur ton iPhone. Pas de Wi-Fi, pas de réglages : juste le câble que tu as déjà.',
    captures: 'Appuie sur ⌘S ou ⌘R : une capture d’écran ou un enregistrement encadré, sur l’arrière-plan de ton choix, prêt pour tes présentations, pages de boutique et publications.',
    frames: 'Pas de barre de titre, rien de superflu. Ton iPhone ou ton iPad avec sa vraie forme et sa vraie taille, en huit finitions.',
    simpleTitle: 'La recopie, tout simplement.',
    simple: 'Branche ton iPhone ou ton iPad et le voilà : rien à configurer, et rien ne quitte ton Mac.',
    meta: 'Gratuit · Sans compte · Sans publicité',
  },
};
