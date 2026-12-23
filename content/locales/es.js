// Spanish copy. Mirrors the keys of en.js exactly (checked at build time). Uses "tú", as on the rest of the site.
// Strings may contain inline HTML. Names of menus, settings and controls use the app's own wording.

export default {
  meta: {
    title: 'PeekGlass — Duplica tu iPhone o iPad en tu Mac',
    alternateName: 'PeekGlass: Duplicar pantalla',
    description:
      'Duplica un iPhone o iPad en tu Mac por USB, dentro de un marco realista. Haz capturas de pantalla y grabaciones listas para presentar, con fondo, margen y sombra. Gratis, sin cuenta y sin que nada salga de tu Mac.',
    ogTitle: 'PeekGlass — Tu iPhone, en tu Mac',
    ogDescription: 'Duplica un iPhone o iPad por USB en un marco realista y haz capturas y grabaciones que da gusto compartir.',
    ogImageAlt: 'El icono de la app PeekGlass (dos teléfonos, uno delante del otro) con el texto: PeekGlass, Your iPhone, on your Mac.',
  },

  common: {
    skip: 'Saltar al contenido',
    backToTop: 'PeekGlass, volver arriba',
    sections: 'Secciones',
    download: 'Descargar',
    appStoreBadge: 'Descárgalo en el App Store',
    directDownload: 'Descarga directa',
    directDownloadLabel: 'Descargar PeekGlass como imagen de disco (DMG), sin el App Store',
    downloadForMac: 'Descargar para Mac',
    downloadForMacLabel: 'Descargar PeekGlass para Mac como imagen de disco (DMG)',
    appStoreSoon: 'Muy pronto en el Mac App Store',
    language: 'Idioma',
    chooseLanguage: 'Elegir idioma',
    home: 'Inicio',
    themeToDark: 'Cambiar a apariencia oscura',
    themeToLight: 'Cambiar a apariencia clara',
  },

  nav: {
    frames: 'Marcos',
    captures: 'Capturas',
    how: 'Cómo funciona',
    privacy: 'Privacidad',
    faq: 'Preguntas',
  },

  hero: {
    eyebrow: 'PeekGlass para Mac',
    title: 'Tu iPhone.<br /><span class="hero__title-glow">Duplicado en tu Mac.</span>',
    lede: 'Conecta tu iPhone o iPad con un cable y su pantalla y su sonido aparecen en directo en tu Mac, en una ventana con la forma exacta del dispositivo. Preséntalo, grábalo o haz una captura que merezca la pena compartir.',
    secondary: 'Mira cómo funciona',
    meta: 'Gratis · Sin cuenta · Nada que instalar en el iPhone',
    macAlt: 'Un iPhone 17 Pro delante de un MacBook. El Mac muestra la misma pantalla en una ventana de PeekGlass con la forma del iPhone.',
    live: 'Duplicando en directo',
    menus: ['Archivo', 'Edición', 'Visualización', 'Ventana', 'Ayuda'],
  },

  glance: {
    label: 'PeekGlass de un vistazo',
    finishes: 'acabados de marco, más un color a tu elección',
    backgrounds: 'colores y degradados para tus capturas',
    apps: 'apps que instalar en el iPhone',
    connections: 'conexiones de red',
  },

  frames: {
    eyebrow: 'Marcos',
    title: 'La ventana es el dispositivo.',
    lede: 'Sin barra de título ni barra de herramientas: solo tu iPhone o iPad, tal como se ve sobre tu mesa. Los controles aparecen al pasar el puntero por encima y se desvanecen cuando lo apartas.',
    ticks: [
      '<strong>La forma exacta de cada modelo:</strong> Dynamic Island, muesca o botón de inicio, con el radio de las esquinas y las proporciones reales, del iPhone SE al iPad Pro.',
      '<strong>Ocho acabados</strong> como los de los dispositivos reales, un color a tu elección o ningún marco.',
      '<strong>Cuatro tamaños:</strong> 50 %, 75 %, píxel a píxel o tamaño real, tan grande en tu pantalla como el propio dispositivo.',
    ],
  },

  captures: {
    eyebrow: 'Capturas',
    title: 'Capturas que da gusto compartir.',
    lede: 'Pulsa ⌘S para hacer una captura de pantalla o ⌘R para grabar. Las capturas son idénticas a la ventana, o aparecen sobre el fondo que elijas, listas para una presentación, una ficha de tienda o una publicación.',
    ticks: [
      '<strong>Fondos:</strong> 16 colores, 16 degradados, un color a tu elección o tu propia imagen.',
      '<strong>Margen, sombra y relación de aspecto</strong> (cuadrado, 4:5, 16:9 o 9:16) con previsualización en directo.',
      '<strong>Grabaciones en MP4 o MOV.</strong> MP4 se reproduce casi en cualquier parte; MOV conserva el fondo transparente alrededor del marco.',
    ],
  },

  how: {
    eyebrow: 'Cómo funciona',
    title: 'Conéctalo. Y listo.',
    lede: 'Sin app en el iPhone, sin Wi-Fi, sin cuenta. Solo el cable que ya tienes.',
    steps: [
      {
        title: 'Conecta un cable',
        body: 'Conecta tu iPhone o iPad al Mac con un cable USB que transmita datos.',
      },
      {
        title: 'Desbloquéalo',
        body: 'Desbloquea el dispositivo. La primera vez, PeekGlass te guía y te pide el único permiso que necesita.',
      },
      {
        title: 'Ahí está',
        body: 'Su pantalla y su sonido aparecen en tu Mac, en una ventana con la forma exacta del dispositivo.',
      },
    ],
  },

  details: {
    eyebrow: 'Detalles cuidados',
    title: 'Una app de Mac de principio a fin.',
    cards: [
      {
        title: 'Varios dispositivos a la vez',
        body: 'Cada iPhone o iPad conectado tiene su propia ventana. ¿Has cerrado una sin querer? El menú Ventana la recupera.',
      },
      {
        title: 'Con sonido',
        body: 'Reproduce el sonido del dispositivo en tu Mac con ⇧⌘M. Ideal para demos y grabaciones.',
      },
      {
        title: 'Pantalla completa',
        body: 'Haz doble clic en el dispositivo para presentarlo a pantalla completa, sobre el fondo que elijas.',
      },
      {
        title: 'Mantener en primer plano',
        body: 'Mantén el dispositivo por encima de las demás ventanas mientras trabajas, con ⌥⌘T.',
      },
      {
        title: 'Listo para el iPhone Duo',
        body: 'Pliégalo y verás la pantalla exterior; despliégalo y la ventana crece hasta la interior, a la misma escala.',
      },
      {
        title: 'Todo desde el teclado',
        body: 'Atajos para capturas de pantalla, grabaciones, tamaños y mucho más, y todos ellos a un clic derecho sobre el dispositivo.',
      },
    ],
  },

  privacy: {
    eyebrow: 'Privacidad',
    title: 'Lo que hay en tu iPhone se queda en tu Mac.',
    lede: 'PeekGlass no recopila ni envía nada. Ni siquiera se conecta a internet.',
    pillars: [
      { title: 'Solo en tu Mac', body: 'La imagen viaja por el cable, directa a PeekGlass. Las capturas de pantalla y las grabaciones se guardan solo donde tú digas.' },
      { title: 'En el App Sandbox', body: 'PeekGlass solo puede acceder al dispositivo, a tus carpetas Imágenes y Películas, al escritorio cuando lo permitas y a las carpetas que elijas tú.' },
      { title: 'Sin cuenta ni seguimiento', body: 'Sin registros, sin análisis, sin anuncios. Conecta y empieza.' },
    ],
    link: 'Leer la política de privacidad',
  },

  demo: {
    label: 'Demo interactiva: un iPhone conectado a un Mac con un cable, con su pantalla en una ventana de PeekGlass',
    hint: 'Te toca: toca el iPhone para abrir la siguiente app.',
    nextApp: 'Abrir la siguiente app',
  },

  studio: {
    device: 'Dispositivo',
    desktop: 'Escritorio',
  },

  faq: {
    eyebrow: 'Preguntas',
    title: 'Bueno saberlo.',
    items: [
      { q: '¿Puedo controlar mi iPhone desde el Mac?', a: 'No: PeekGlass muestra tu dispositivo, no lo controla. Sigues tocando y deslizando en el propio iPhone o iPad, y tu Mac muestra cada movimiento. Justo por eso es ideal para demos y clases.' },
      { q: '¿Funciona por Wi-Fi?', a: 'No, PeekGlass necesita un cable USB. Así la imagen se ve nítida y fluida, y nada pasa por una red. Si no aparece nada, prueba otro cable: algunos solo cargan.' },
      { q: '¿Con qué dispositivos funciona?', a: 'Con iPhone y iPad, cada uno en su propio marco: desde el iPhone SE hasta el iPhone 18 Pro, los iPad y el iPhone Duo. Tu Mac necesita macOS 27 o posterior.' },
      { q: '¿Por qué PeekGlass pide acceso a la cámara y al micrófono?', a: 'macOS entrega la imagen de un dispositivo conectado igual que la de una cámara, así que PeekGlass te pide acceso a la cámara al configurarlo. El sonido llega como el de un micrófono, y PeekGlass solo lo pide la primera vez que suena. Si dices que no, lo sigues viendo todo. Nunca enciende la cámara ni el micrófono de tu Mac.' },
      { q: '¿Dónde se guardan mis capturas y grabaciones?', a: 'Ambas se guardan en el escritorio; las capturas de pantalla también se copian al portapapeles. PeekGlass pide acceso al escritorio una sola vez. Si no lo permites, las capturas van a Imágenes y las grabaciones a Películas. En Ajustes › Guardado puedes elegir cualquier otra carpeta.' },
      { q: '¿PeekGlass es gratis de verdad?', a: 'Sí. Sin precio, sin compras dentro de la app, sin anuncios y sin cuenta. Además, PeekGlass es de código abierto: su código está <a href="{source}">en GitHub</a>.' },
      { q: '¿Puedo conseguirlo sin el App Store?', a: 'Sí: la descarga directa es la misma app, notarizada por Apple. Solo la versión del App Store se actualiza sola; con la descarga directa, instalas tú las nuevas versiones.' },
    ],
  },

  cta: {
    iconAlt: 'Icono de la app PeekGlass',
    title: 'Tu iPhone,<br />directamente en tu Mac.',
    lede: 'PeekGlass es gratis en el Mac App Store.',
    ledeSoon: 'PeekGlass es gratis. Descárgalo ya: la versión del App Store está en camino.',
    meta: 'Requiere macOS 27 o posterior · Disponible en 11 idiomas',
    directNote: '¿Prefieres no usar el App Store? La descarga directa está notarizada por Apple, pero no se actualiza sola.',
  },

  footer: {
    label: 'Información legal y contacto',
    versions: 'Historial de versiones',
    privacy: 'Política de privacidad',
    imprint: 'Aviso legal',
    terms: 'Condiciones de uso',
    feedback: 'Enviar comentarios',
    source: 'Código abierto',
    disclaimer:
      'Apple, el logotipo de Apple, iPad, iPhone, Mac, MacBook, macOS y App Store son marcas de Apple Inc., registradas en EE. UU. y en otros países.',
  },

  versions: {
    title: 'Historial de versiones',
    lede: 'Las novedades de cada versión de PeekGlass.',
    description: 'Todas las versiones de PeekGlass y sus novedades: duplicación de iPhone y iPad para Mac.',
    version: 'Versión',
  },

  legal: {
    effective: 'En vigor desde el',
    lastUpdated: 'Fecha de entrada en vigor',
    contents: 'Contenido',
    otherLanguages: 'También disponible en',
    backHome: 'Volver a PeekGlass',
    privacyTitle: 'Política de privacidad',
    privacyDescription: 'Cómo trata PeekGlass tus datos: no se recopilan datos personales y la pantalla duplicada se queda en tu Mac.',
    termsTitle: 'Condiciones de uso',
    termsDescription: 'Las condiciones de uso de la app PeekGlass: el EULA estándar de Apple más unas breves condiciones adicionales sobre responsabilidad.',
    imprintTitle: 'Aviso legal (Impressum)',
    imprintDescription: 'Aviso legal (Impressum) de PeekGlass: información del prestador según el § 5 DDG.',
    redirecting: 'Redirigiendo…',
  },

  // Mac App Store screenshots (scripts/build-store-screenshots.mjs): the line under each headline.
  store: {
    mirror: 'Pantalla y sonido, en directo por cable, en una ventana con la forma de tu dispositivo. Preséntalo, grábalo, compártelo.',
    connect: 'Nada que instalar en el iPhone. Sin Wi-Fi, sin configuración: solo el cable que ya tienes.',
    captures: 'Pulsa ⌘S o ⌘R: una captura o una grabación con marco, sobre el fondo que elijas, lista para presentaciones, fichas de tienda y publicaciones.',
    frames: 'Sin barra de título, sin distracciones. Tu iPhone o iPad con su forma y tamaño reales, en ocho acabados.',
    simpleTitle: 'Duplicar, así de fácil.',
    simple: 'Conecta tu iPhone o iPad y ahí está: nada que configurar y nada sale de tu Mac.',
    meta: 'Gratis · Sin cuenta · Sin anuncios',
  },
};
