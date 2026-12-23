// Japanese copy. Keys mirror en.js exactly (checked at build time).
// Neutral polite です/ます register in prose, terse UI labels as in the app; Japanese punctuation (、。「」).

export default {
  meta: {
    title: 'PeekGlass — iPhoneやiPadをMacにミラーリング',
    alternateName: 'PeekGlass：画面ミラーリング',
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
    downloadForMac: 'Mac版をダウンロード',
    downloadForMacLabel: 'PeekGlassのMac版をディスクイメージ（DMG）でダウンロード',
    appStoreSoon: 'Mac App Storeに近日登場',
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
    faq: 'よくある質問',
  },

  hero: {
    eyebrow: 'Mac用PeekGlass',
    title: 'あなたのiPhoneを、<br /><span class="hero__title-glow">そのままMacに。</span>',
    lede: 'iPhoneやiPadをケーブルでつなぐだけで、その画面とサウンドがMacにライブで映し出されます。ウインドウの形はデバイスそのもの。プレゼンに使うのも、録画するのも、共有したくなるスクリーンショットを撮るのも自由です。',
    secondary: '使い方を見る',
    meta: '無料 · アカウント不要 · iPhoneへのインストール不要',
    macAlt: 'MacBookの手前に置かれたiPhone 17 Pro。Macには、iPhoneと同じ形のPeekGlassのウインドウに同じ画面が表示されています。',
    live: 'ライブでミラーリング中',
    menus: ['ファイル', '編集', '表示', 'ウインドウ', 'ヘルプ'],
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
  },

  captures: {
    eyebrow: 'キャプチャ',
    title: '共有したくなる\u200bスクリーンショットを。',
    lede: '⌘Sでスクリーンショット、⌘Rで録画。キャプチャはウインドウの見た目そのまま。好きな背景の上に置くこともでき、スライドにもストアページにもSNSの投稿にもすぐに使えます。',
    ticks: [
      '<strong>背景：</strong>16種類のカラー、16種類のグラデーション、カスタムカラー、または自分のピクチャ。',
      '<strong>余白、ドロップシャドウ、縦横比</strong>（正方形、4:5、16:9、9:16）を、ライブプレビューで確認しながら調整できます。',
      '<strong>録画はMP4またはMOV形式。</strong>MP4はほぼどこでも再生でき、MOVならフレームの周りの背景を透明のまま保てます。',
    ],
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
        body: 'デバイスのロックを解除します。初回は、PeekGlassが設定を案内し、必要なアクセス許可をひとつだけ求めます。',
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
      { title: 'App Sandboxの中で', body: 'PeekGlassがアクセスできるのは、デバイス、「ピクチャ」フォルダと「ムービー」フォルダ、許可した場合のデスクトップ、そして自分で選んだフォルダだけです。' },
      { title: 'アカウントもトラッキングもなし', body: '登録も、分析も、広告もありません。つなげばすぐに使えます。' },
    ],
    link: 'プライバシーポリシーを読む',
  },

  demo: {
    label: 'インタラクティブなデモ：ケーブルでMacにつないだiPhoneの画面が、PeekGlassのウインドウに表示されます',
    hint: '試してみましょう：iPhoneをタップすると、次のAppが開きます。',
    nextApp: '次のAppを開く',
  },

  studio: {
    device: 'デバイス',
    desktop: 'デスクトップ',
  },

  faq: {
    eyebrow: 'よくある質問',
    title: '知っておきたいこと。',
    items: [
      { q: 'MacからiPhoneを操作できますか？', a: 'いいえ。PeekGlassはデバイスの画面を表示するアプリで、操作はしません。タップやスワイプはiPhoneやiPadの上で行い、その動きがすべてMacに映ります。だからこそ、デモや授業にぴったりです。' },
      { q: 'Wi-Fiで使えますか？', a: 'いいえ。PeekGlassにはUSBケーブルが必要です。そのため映像は鮮明でなめらかで、ネットワークを通るものは何もありません。何も表示されない場合は、別のケーブルを試してください。充電専用のケーブルもあります。' },
      { q: 'どのデバイスで使えますか？', a: 'iPhoneとiPadで使え、それぞれに合ったフレームで表示されます。iPhone SEからiPhone 18 Pro、iPad、iPhone Duoまで対応しています。MacにはmacOS 27以降が必要です。' },
      { q: 'PeekGlassがカメラとマイクへのアクセスを求めるのはなぜですか？', a: 'macOSは、接続されたデバイスの画面をカメラと同じ方法で受け渡します。そのため、PeekGlassは設定時にカメラへのアクセスを求めます。サウンドはマイクと同じ方法で届くため、マイクの許可は初めてサウンドが再生されるときにだけ求めます。許可しなくても画面はすべて表示されます。Mac本体のカメラやマイクをオンにすることはありません。' },
      { q: 'スクリーンショットや録画はどこに保存されますか？', a: 'どちらもデスクトップに保存され、スクリーンショットはクリップボードにもコピーされます。デスクトップへのアクセス許可を求めるのは一度だけです。許可しない場合、スクリーンショットは「ピクチャ」に、録画は「ムービー」に保存されます。「設定」›「保存」で、ほかのフォルダを選ぶこともできます。' },
      { q: 'PeekGlassは本当に無料ですか？', a: 'はい。料金、App内課金、広告、アカウントは一切ありません。PeekGlassはオープンソースで、コードは<a href="{source}">GitHub</a>で公開されています。' },
      { q: 'App Storeを使わずに入手できますか？', a: 'はい。直接ダウンロード版は同じAppで、Appleによる公証を受けています。自動でアップデートされるのはApp Store版だけで、直接ダウンロード版では新しいバージョンをご自身でインストールします。' },
    ],
  },

  cta: {
    iconAlt: 'PeekGlassのAppアイコン',
    title: 'あなたのiPhoneを、<br />そのままMacに。',
    lede: 'PeekGlassはMac App Storeで無料配信中です。',
    ledeSoon: 'PeekGlassは無料です。今すぐダウンロードできます。App Store版も近日公開予定です。',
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
    lede: 'PeekGlassの各バージョンの新機能。',
    description: 'PeekGlassのすべてのリリースと、その内容。iPhoneとiPadをMacにミラーリングするAppです。',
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

  // Mac App Store screenshots (scripts/build-store-screenshots.mjs): the line under each headline.
  store: {
    mirror: '画面も音も、ケーブル1本でライブに。デバイスそのままの形のウインドウで、見せる、録る、共有する。',
    connect: 'iPhoneへのインストールは不要。Wi-Fiも設定もいりません。手元にあるケーブルだけで始められます。',
    captures: '⌘Sか⌘Rを押すだけ。好きな背景の上に、フレーム付きのスクリーンショットや録画を。スライドにもストアページにも投稿にもすぐ使えます。',
    frames: 'タイトルバーも余計なものもなし。iPhoneやiPadを本物の形とサイズで、8種類の仕上げで表示します。',
    simpleTitle: 'ミラーリングを、もっとシンプルに。',
    simple: 'iPhoneやiPadをつなぐだけで、すぐに表示。設定は不要で、データがMacの外に出ることもありません。',
    meta: '無料 · アカウント不要 · 広告なし',
  },
};
