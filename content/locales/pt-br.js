// Brazilian Portuguese copy. Mirrors the keys of en.js exactly (checked at build time).
// Addresses the reader as “você”. Strings may contain inline HTML. Names of menus, settings and controls use the app's own wording.

export default {
  meta: {
    title: 'PeekGlass — Espelhe seu iPhone ou iPad no Mac',
    alternateName: 'PeekGlass: Espelhar tela',
    description:
      'Espelhe um iPhone ou iPad no Mac via USB, dentro de uma moldura realista. Faça capturas de tela e gravações prontas para apresentar, com fundo, margem e sombra. Gratuito, sem conta, e nada sai do seu Mac.',
    ogTitle: 'PeekGlass — Seu iPhone, no seu Mac',
    ogDescription: 'Espelhe um iPhone ou iPad via USB em uma moldura realista e faça capturas de tela e gravações que valem a pena compartilhar.',
    ogImageAlt: 'O ícone do app PeekGlass — dois celulares, um na frente do outro — com o texto: PeekGlass, Your iPhone, on your Mac.',
  },

  common: {
    skip: 'Pular para o conteúdo',
    backToTop: 'PeekGlass, voltar ao topo',
    sections: 'Seções',
    download: 'Baixar',
    appStoreBadge: 'Baixar na App Store',
    directDownload: 'Download direto',
    directDownloadLabel: 'Baixar o PeekGlass como imagem de disco (DMG), sem a App Store',
    downloadForMac: 'Baixar para Mac',
    downloadForMacLabel: 'Baixar o PeekGlass para Mac como imagem de disco (DMG)',
    appStoreSoon: 'Em breve na Mac App Store',
    language: 'Idioma',
    chooseLanguage: 'Escolher idioma',
    home: 'Início',
    themeToDark: 'Mudar para a aparência escura',
    themeToLight: 'Mudar para a aparência clara',
  },

  nav: {
    frames: 'Molduras',
    captures: 'Capturas',
    how: 'Como funciona',
    privacy: 'Privacidade',
    faq: 'Perguntas',
  },

  hero: {
    eyebrow: 'PeekGlass para Mac',
    title: 'Seu iPhone.<br /><span class="hero__title-glow">Espelhado no seu Mac.</span>',
    lede: 'Conecte seu iPhone ou iPad com um cabo e a tela e o som aparecem ao vivo no seu Mac, numa janela com o formato exato do aparelho. Apresente, grave ou tire uma captura que vale a pena compartilhar.',
    secondary: 'Veja como funciona',
    meta: 'Gratuito · Sem conta · Nada para instalar no iPhone',
    macAlt: 'Um iPhone 17 Pro na frente de um MacBook. O Mac mostra a mesma tela numa janela do PeekGlass com o formato do iPhone.',
    live: 'Espelhando ao vivo',
    menus: ['Arquivo', 'Editar', 'Visualizar', 'Janela', 'Ajuda'],
  },

  glance: {
    label: 'O PeekGlass em resumo',
    finishes: 'acabamentos de moldura, além de uma cor só sua',
    backgrounds: 'cores e gradientes para capturas',
    apps: 'apps para instalar no iPhone',
    connections: 'conexões de rede',
  },

  frames: {
    eyebrow: 'Molduras',
    title: 'A janela é o aparelho.',
    lede: 'Sem barra de título, sem barra de ferramentas — só o seu iPhone ou iPad, do jeito que ele fica na sua mesa. Os controles aparecem quando você aponta para ele e somem quando você se afasta.',
    ticks: [
      '<strong>O formato certo para cada modelo:</strong> Dynamic Island, notch ou botão de Início, com o raio dos cantos e as proporções reais — do iPhone SE ao iPad Pro.',
      '<strong>Oito acabamentos</strong> como os dos aparelhos de verdade, uma cor só sua ou nenhuma moldura.',
      '<strong>Quatro tamanhos:</strong> 50%, 75%, pixel por pixel ou tamanho real — tão grande na tela quanto o próprio aparelho.',
    ],
  },

  captures: {
    eyebrow: 'Capturas',
    title: 'Capturas que valem a pena compartilhar.',
    lede: 'Pressione ⌘S para uma captura de tela ou ⌘R para gravar. As capturas ficam idênticas à janela — ou aparecem sobre um fundo à sua escolha, prontas para um slide, uma página de loja ou um post.',
    ticks: [
      '<strong>Fundos:</strong> 16 cores, 16 gradientes, uma cor só sua ou sua própria imagem.',
      '<strong>Margem, sombra e proporção</strong> — quadrado, 4:5, 16:9 ou 9:16 — com pré-visualização ao vivo.',
      '<strong>Gravações em MP4 ou MOV.</strong> O MP4 é reproduzido em quase todo lugar; o MOV mantém o fundo transparente ao redor da moldura.',
    ],
  },

  how: {
    eyebrow: 'Como funciona',
    title: 'Conecte. Só isso.',
    lede: 'Nenhum app no iPhone, sem Wi-Fi, sem conta. Só o cabo que você já tem.',
    steps: [
      {
        title: 'Conecte um cabo',
        body: 'Conecte o iPhone ou iPad ao Mac com um cabo USB que transmita dados.',
      },
      {
        title: 'Desbloqueie',
        body: 'Desbloqueie o aparelho. Na primeira vez, o PeekGlass mostra o caminho e pede a única permissão de que precisa.',
      },
      {
        title: 'Prontinho',
        body: 'A tela e o som aparecem no seu Mac, em uma janela com o formato exato do aparelho.',
      },
    ],
  },

  details: {
    eyebrow: 'Detalhes bem pensados',
    title: 'Um app de Mac, de ponta a ponta.',
    cards: [
      {
        title: 'Vários aparelhos ao mesmo tempo',
        body: 'Cada iPhone ou iPad conectado ganha uma janela própria. Fechou uma sem querer? O menu Janela traz de volta.',
      },
      {
        title: 'Com som',
        body: 'Reproduza o som do aparelho no Mac com ⇧⌘M — prático para demonstrações e gravações.',
      },
      {
        title: 'Tela cheia',
        body: 'Clique duas vezes no aparelho para apresentá-lo em tela cheia, sobre um fundo à sua escolha.',
      },
      {
        title: 'Manter em primeiro plano',
        body: 'Mantenha o aparelho acima das outras janelas enquanto trabalha, com ⌥⌘T.',
      },
      {
        title: 'Pronto para o iPhone Duo',
        body: 'Dobre e você vê a tela externa; desdobre e a janela cresce para a tela interna, na mesma escala.',
      },
      {
        title: 'Tudo pelo teclado',
        body: 'Atalhos para capturas de tela, gravações, tamanhos e mais — e todos eles também a um clique com o botão direito no aparelho.',
      },
    ],
  },

  privacy: {
    eyebrow: 'Privacidade',
    title: 'O que está no seu iPhone fica no seu Mac.',
    lede: 'O PeekGlass não coleta nada e não envia nada. Ele nem sequer se conecta à internet.',
    pillars: [
      { title: 'Só no seu Mac', body: 'A imagem vai pelo cabo, direto para o PeekGlass. Capturas de tela e gravações são salvas só onde você escolher.' },
      { title: 'Na App Sandbox', body: 'O PeekGlass só acessa o aparelho, suas pastas Imagens e Filmes, a Mesa depois que você permitir e as pastas que você mesmo escolher.' },
      { title: 'Sem conta, sem rastreamento', body: 'Sem cadastro, sem análises, sem anúncios. É só conectar e usar.' },
    ],
    link: 'Ler a Política de Privacidade',
  },

  demo: {
    label: 'Demonstração interativa: um iPhone conectado a um Mac por cabo, com a tela espelhada em uma janela do PeekGlass',
    hint: 'Sua vez: toque no iPhone para abrir o próximo app.',
    nextApp: 'Abrir o próximo app',
  },

  studio: {
    device: 'Aparelho',
    desktop: 'Mesa',
  },

  faq: {
    eyebrow: 'Perguntas',
    title: 'Bom saber.',
    items: [
      { q: 'Posso controlar o iPhone pelo Mac?', a: 'Não: o PeekGlass mostra o aparelho, não o controla. Você continua tocando e deslizando no próprio iPhone ou iPad, e o Mac mostra cada movimento. É justamente isso que o torna ideal para demonstrações e aulas.' },
      { q: 'Funciona por Wi-Fi?', a: 'Não, o PeekGlass precisa de um cabo USB. Assim a imagem fica nítida e fluida, e nada passa por uma rede. Se nada aparecer, tente outro cabo: alguns só carregam.' },
      { q: 'Com quais aparelhos ele funciona?', a: 'Com iPhone e iPad, cada um na sua moldura: do iPhone SE ao iPhone 18 Pro, os iPads e o iPhone Duo. O Mac precisa do macOS 27 ou posterior.' },
      { q: 'Por que o PeekGlass pede acesso à câmera e ao microfone?', a: 'O macOS entrega a imagem de um aparelho conectado como a de uma câmera, então o PeekGlass pede acesso à câmera na configuração. O som chega como o de um microfone, e o PeekGlass só pede essa permissão na primeira vez que o som toca. Se você recusar, continua vendo tudo. Ele nunca liga a câmera nem o microfone do seu Mac.' },
      { q: 'Onde ficam minhas capturas e gravações?', a: 'As duas são salvas na Mesa; as capturas de tela também são copiadas para a área de transferência. O PeekGlass pede acesso à Mesa uma única vez. Se você não permitir, as capturas vão para Imagens e as gravações para Filmes. Em Ajustes › Salvamento, você pode escolher qualquer outra pasta.' },
      { q: 'O PeekGlass é gratuito mesmo?', a: 'Sim. Sem preço, sem compras dentro do app, sem anúncios e sem conta. O PeekGlass também é open source: o código está <a href="{source}">no GitHub</a>.' },
      { q: 'Posso obtê-lo sem a App Store?', a: 'Sim: o download direto é o mesmo app, autenticado pela Apple. Só a versão da App Store se atualiza sozinha; com o download direto, você mesmo instala as novas versões.' },
    ],
  },

  cta: {
    iconAlt: 'Ícone do app PeekGlass',
    title: 'Seu iPhone,<br />direto no seu Mac.',
    lede: 'O PeekGlass é gratuito na Mac App Store.',
    ledeSoon: 'O PeekGlass é gratuito. Baixe agora — a versão da App Store está a caminho.',
    meta: 'Requer macOS 27 ou posterior · Disponível em 11 idiomas',
    directNote: 'Prefere não usar a App Store? O download direto é autenticado pela Apple, mas não se atualiza sozinho.',
  },

  footer: {
    label: 'Informações legais e contato',
    versions: 'Histórico de versões',
    privacy: 'Política de Privacidade',
    imprint: 'Aviso legal',
    terms: 'Termos de Uso',
    feedback: 'Enviar feedback',
    source: 'Código aberto',
    disclaimer:
      'Apple, o logotipo da Apple, iPad, iPhone, Mac, MacBook, macOS e App Store são marcas comerciais da Apple Inc., registradas nos EUA e em outros países.',
  },

  versions: {
    title: 'Histórico de versões',
    lede: 'As novidades de cada versão do PeekGlass.',
    description: 'Todas as versões do PeekGlass e o que cada uma trouxe — espelhamento de iPhone e iPad para o Mac.',
    version: 'Versão',
  },

  legal: {
    effective: 'Em vigor desde',
    lastUpdated: 'Data de vigência',
    contents: 'Índice',
    otherLanguages: 'Também disponível em',
    backHome: 'Voltar ao PeekGlass',
    privacyTitle: 'Política de Privacidade',
    privacyDescription: 'Como o PeekGlass trata seus dados: nenhum dado pessoal é coletado, e a tela espelhada fica no seu Mac.',
    termsTitle: 'Termos de Uso',
    termsDescription: 'Os termos de uso do app PeekGlass: o EULA padrão da Apple e alguns breves acréscimos — responsabilidade.',
    imprintTitle: 'Aviso legal (Impressum)',
    imprintDescription: 'Aviso legal (Impressum) do PeekGlass: informações do provedor nos termos do § 5 da DDG.',
    redirecting: 'Redirecionando…',
  },

  // Mac App Store screenshots (scripts/build-store-screenshots.mjs): the line under each headline.
  store: {
    mirror: 'Tela e som, ao vivo pelo cabo, em uma janela com o formato do seu aparelho. Apresente, grave, compartilhe.',
    connect: 'Nada para instalar no iPhone. Sem Wi-Fi, sem configuração: só o cabo que você já tem.',
    captures: 'Pressione ⌘S ou ⌘R: uma captura de tela ou gravação com moldura, no fundo que você escolher, pronta para slides, páginas de loja e posts.',
    frames: 'Sem barra de título, sem distrações. Seu iPhone ou iPad no formato e tamanho reais, em oito acabamentos.',
    simpleTitle: 'Espelhamento, sem complicação.',
    simple: 'Conecte seu iPhone ou iPad e pronto: nada para configurar, e nada sai do seu Mac.',
    meta: 'Gratuito · Sem conta · Sem anúncios',
  },
};
