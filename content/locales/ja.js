// Japanese copy. Keys mirror en.js exactly (checked at build time).
// Neutral polite です/ます register in prose, terse UI labels as in the app; Japanese punctuation (、。「」).

export default {
  meta: {
    title: 'PeekGlass — iPhoneやiPadをMacにミラーリング',
    alternateName: 'PeekGlass：iPhoneミラーリング',
    description:
      'iPhoneやiPadの画面をUSBでMacにミラーリングし、本物そっくりのデバイスフレームに収めて表示します。背景、余白、影を付けて、プレゼンにそのまま使えるスクリーンショットや録画を作成。無料で、アカウントは不要。データがMacの外に出ることはありません。',
    ogTitle: 'PeekGlass — あなたのiPhoneを、Macに',
    ogDescription: 'iPhoneやiPadをUSBでミラーリングして、リアルなフレームに表示。共有したくなるスクリーンショットや録画も撮れます。',
    ogImageAlt: 'PeekGlassのAppアイコン（前後に重なった2台のスマートフォン）と、「PeekGlass, Your iPhone, on your Mac.」という文字。',
  },

  common: {
    skip: 'コンテンツへスキップ',
    backToTop: 'PeekGlass、ページの先頭へ戻る',
    sections: 'セクション',
    download: 'ダウンロード',
    appStoreBadge: 'App Storeからダウンロード',
    directDownload: '直接ダウンロード',
    directDownloadLabel: 'App Storeを使わずにPeekGlassをディスクイメージ（DMG）でダウンロード',
    language: '言語',
    chooseLanguage: '言語を選択',
    home: 'ホーム',
    themeToDark: 'ダークモードに切り替える',
    themeToLight: 'ライトモードに切り替える',
  },

  nav: {
    frames: 'フレーム',
    captures: 'キャプチャ',
    how: '使い方',
    privacy: 'プライバシー',
  },

  hero: {
    eyebrow: 'Mac用PeekGlass',
    title: 'あなたのiPhoneを、<br /><span class="hero__title-glow">Macの画面に。</span>',
    lede: 'iPhoneやiPadをつなぐだけで、その画面とサウンドがMacに。しかも本物のデバイスそっくりのフレームに収まって表示されます。プレゼンに使うのも、録画するのも、共有したくなるスクリーンショットを撮るのも自由です。',
    secondary: '使い方を見る',
    meta: '無料 · アカウント不要 · iPhoneへのインストール不要',
    macAlt: 'PeekGlassを表示したMacBook：チタニウムのフレームに収まったiPhone 17 Proが専用のウインドウに表示され、その横に「外観」設定が開いています。',
  },

  glance: {
    label: 'PeekGlassの概要',
    finishes: '種類のフレームの仕上げと、カスタムカラー',
    backgrounds: '種類のキャプチャ用背景カラーとグラデーション',
    apps: 'iPhoneにインストールするApp',
    connections: 'ネットワーク接続',
  },

  frames: {
    eyebrow: 'フレーム',
    title: 'ウインドウが、そのままデバイスに。',
    lede: 'タイトルバーもツールバーもなく、机の上に置いたときと同じ姿のiPhoneやiPadだけが表示されます。コントロールはポインタを合わせると現れ、離すと消えます。',
    ticks: [
      '<strong>どのモデルも正しい形で：</strong>Dynamic Island、ノッチ、ホームボタンを、実物どおりの角の丸みと比率で再現。iPhone SEからiPad Proまで対応します。',
      '実際のデバイスと同じ<strong>8種類の仕上げ</strong>に加え、カスタムカラーやフレームなしも選べます。',
      '<strong>4つのサイズ：</strong>50%、75%、ピクセル等倍、実寸。実寸なら、デバイスそのものと同じ大きさでディスプレイに表示されます。',
    ],
    alt: 'PeekGlassの設定の「外観」タブ：フレームに収まったiPhoneのプレビュー、フレームの仕上げ、フルスクリーン時の背景。',
  },

  captures: {
    eyebrow: 'キャプチャ',
    title: '共有したくなるスクリーンショットを。',
    lede: '⌘Sでスクリーンショット、⌘Rで録画。キャプチャはウインドウの見た目そのまま。好きな背景の上に置くこともでき、スライドにもストアページにもSNSの投稿にもすぐに使えます。',
    ticks: [
      '<strong>背景：</strong>16種類のカラー、16種類のグラデーション、カスタムカラー、または自分のピクチャ。',
      '<strong>余白、ドロップシャドウ、縦横比</strong>（正方形、4:5、16:9、9:16）を、ライブプレビューで確認しながら調整できます。',
      '<strong>録画はHEVC形式。</strong>フレームを残せば、背景を透明にできます。',
    ],
    alt: 'PeekGlassの設定の「キャプチャ」タブ：夕焼けのグラデーションに置かれたフレーム付きiPhoneのプレビュー、背景のカラーとグラデーション、余白、ドロップシャドウ、縦横比のオプション。',
  },

  how: {
    eyebrow: '使い方',
    title: 'つなぐだけ。',
    lede: 'iPhoneにAppは不要。Wi-Fiもアカウントもいりません。手元にあるケーブル1本で始められます。',
    steps: [
      {
        title: 'ケーブルでつなぐ',
        body: 'データ通信に対応したUSBケーブルで、iPhoneやiPadをMacに接続します。',
      },
      {
        title: 'ロックを解除',
        body: 'デバイスのロックを解除します。初回は、Macに確認されたらPeekGlassによる使用を許可してください。',
      },
      {
        title: 'すぐに表示',
        body: 'デバイスの画面とサウンドがMacに。ウインドウはデバイスそのものの形をしています。',
      },
    ],
  },

  details: {
    eyebrow: '細やかな工夫',
    title: '隅々まで、Macらしく。',
    cards: [
      {
        title: '複数のデバイスを同時に',
        body: '接続したiPhoneやiPadには、それぞれ専用のウインドウが開きます。うっかり閉じても、「ウインドウ」メニューからすぐに戻せます。',
      },
      {
        title: 'サウンドも一緒に',
        body: '⇧⌘Mで、デバイスのサウンドをMacで再生。デモや録画に便利です。',
      },
      {
        title: 'フルスクリーン',
        body: 'デバイスをダブルクリックすれば、好きな背景の上でフルスクリーン表示。プレゼンにぴったりです。',
      },
      {
        title: '常に手前に表示',
        body: '⌥⌘Tで、作業中もデバイスをほかのウインドウより手前に表示しておけます。',
      },
      {
        title: 'iPhone Duoにも対応',
        body: '折りたたむと外側のディスプレイを、開くと内側のディスプレイを表示。ウインドウも同じ縮尺のまま大きくなります。',
      },
      {
        title: 'すべてキーボードで',
        body: 'スクリーンショット、録画、サイズの変更などにショートカットを用意。どれもデバイスを右クリックすれば呼び出せます。',
      },
    ],
  },

  privacy: {
    eyebrow: 'プライバシー',
    title: 'iPhoneの中身は、Macの外に出ません。',
    lede: 'PeekGlassは何も収集せず、何も送信しません。インターネットに接続することも一切ありません。',
    pillars: [
      { title: 'Macの中だけで', body: '映像はケーブルを通って、PeekGlassに直接届きます。スクリーンショットと録画は、指定した場所にだけ保存されます。' },
      { title: 'App Sandboxの中で', body: 'PeekGlassがアクセスできるのは、デバイス、「ピクチャ」フォルダと「ムービー」フォルダ、そして自分で選んだフォルダだけです。' },
      { title: 'アカウントもトラッキングもなし', body: '登録も、分析も、広告もありません。つなげばすぐに使えます。' },
    ],
    link: 'プライバシーポリシーを読む',
  },

  cta: {
    iconAlt: 'PeekGlassのAppアイコン',
    title: 'あなたのiPhoneを、<br />そのままMacに。',
    lede: 'PeekGlassはMac App Storeで無料配信中です。',
    meta: 'macOS 27以降が必要 · 11言語に対応',
    directNote: 'App Storeを使わない場合は直接ダウンロードもご利用いただけます。Appleの公証済みですが、自動ではアップデートされません。',
  },

  footer: {
    label: '法的情報とお問い合わせ',
    versions: 'バージョン履歴',
    privacy: 'プライバシーポリシー',
    imprint: '法的表示',
    terms: '利用規約',
    feedback: 'フィードバックを送信',
    source: 'オープンソース',
    disclaimer:
      'Apple、Appleのロゴ、iPad、iPhone、Mac、MacBook、macOS、App Storeは、米国およびその他の国や地域で登録されたApple Inc.の商標です。',
  },

  versions: {
    title: 'バージョン履歴',
    lede: 'Mac App StoreのPeekGlassの各バージョンの新機能。',
    description: 'Mac App Storeで公開されたPeekGlassのすべてのリリースと、その内容。iPhoneとiPadをMacにミラーリングするAppです。',
    version: 'バージョン',
  },

  legal: {
    effective: '施行日',
    lastUpdated: '施行日',
    contents: '目次',
    otherLanguages: 'ほかの言語',
    backHome: 'PeekGlassに戻る',
    privacyTitle: 'プライバシーポリシー',
    privacyDescription: 'PeekGlassにおけるデータの取り扱いについて：個人データは収集されず、ミラーリングした画面はMacの中にとどまります。',
    termsTitle: '利用規約',
    termsDescription: 'PeekGlass Appの利用規約：Appleの標準使用許諾契約（EULA）に、責任についての簡単な追加条項を加えたものです。',
    imprintTitle: '法的表示（Impressum）',
    imprintDescription: 'PeekGlassの法的表示（Impressum）：ドイツデジタルサービス法（DDG）第5条に基づく提供者情報。',
    redirecting: 'リダイレクトしています…',
  },
};
