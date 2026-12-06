// Spanish copy. Mirrors the keys of en.js exactly (checked at build time). Uses "tú", as on the rest of the site.
// Strings may contain inline HTML. Names of menus, settings and controls use the app's own wording.

export default {
  meta: {
    title: 'PeekGlass — Duplica tu iPhone o iPad en tu Mac',
    alternateName: 'PeekGlass: iPhone Mirror',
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
  },

  hero: {
    eyebrow: 'PeekGlass para Mac',
    title: 'Tu iPhone.<br /><span class="hero__title-glow">En tu Mac.</span>',
    lede: 'Conecta tu iPhone o iPad y su pantalla y su sonido aparecerán en tu Mac, en un marco idéntico al del dispositivo real. Preséntalo, grábalo o haz una captura de pantalla que da gusto compartir.',
    secondary: 'Mira cómo funciona',
    meta: 'Gratis · Sin cuenta · Nada que instalar en el iPhone',
    macAlt: 'Un MacBook con PeekGlass: un iPhone 17 Pro con marco de titanio en su propia ventana, junto a los ajustes de Aspecto.',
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
    alt: 'Ajustes de PeekGlass, pestaña Aspecto: una previsualización de un iPhone con su marco, los acabados del marco y el fondo de pantalla completa.',
  },

  captures: {
    eyebrow: 'Capturas',
    title: 'Capturas que da gusto compartir.',
    lede: 'Pulsa ⌘S para hacer una captura de pantalla o ⌘R para grabar. Las capturas son idénticas a la ventana, o aparecen sobre el fondo que elijas, listas para una presentación, una ficha de tienda o una publicación.',
    ticks: [
      '<strong>Fondos:</strong> 16 colores, 16 degradados, un color a tu elección o tu propia imagen.',
      '<strong>Margen, sombra y relación de aspecto</strong> (cuadrado, 4:5, 16:9 o 9:16) con previsualización en directo.',
      '<strong>Grabaciones en HEVC,</strong> con fondo transparente si mantienes el marco.',
    ],
    alt: 'Ajustes de PeekGlass, pestaña Capturas: una previsualización de un iPhone con marco sobre un degradado de atardecer, los colores y degradados de fondo, y las opciones de margen, sombra y relación de aspecto.',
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
        body: 'Desbloquea el dispositivo. La primera vez, permite que PeekGlass lo use cuando tu Mac te lo pida.',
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
      { title: 'En el App Sandbox', body: 'PeekGlass solo puede acceder al dispositivo, a tus carpetas Imágenes y Películas, y a las carpetas que elijas tú.' },
      { title: 'Sin cuenta ni seguimiento', body: 'Sin registros, sin análisis, sin anuncios. Conecta y empieza.' },
    ],
    link: 'Leer la política de privacidad',
  },

  cta: {
    iconAlt: 'Icono de la app PeekGlass',
    title: 'Tu iPhone,<br />directamente en tu Mac.',
    lede: 'PeekGlass es gratis en el Mac App Store.',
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
    lede: 'Las novedades de cada versión de PeekGlass en el Mac App Store.',
    description: 'Todas las versiones de PeekGlass en el Mac App Store y sus novedades: duplicación de iPhone y iPad para Mac.',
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
};
