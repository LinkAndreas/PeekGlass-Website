// Simplified Chinese copy. Keys mirror en.js exactly (checked at build time).
// Uses "你", as the app does (Apple zh-Hans style); Chinese full-width punctuation, a space between Chinese and Latin text or numbers.

export default {
  meta: {
    title: 'PeekGlass — 在 Mac 上镜像你的 iPhone 或 iPad',
    alternateName: 'PeekGlass：投屏与录屏',
    description:
      '通过 USB 将 iPhone 或 iPad 镜像到 Mac，并显示在逼真的设备边框中。为截屏和录制内容加上背景、边距和投影，直接用于演示。免费、无需账户，所有内容都不会离开你的 Mac。',
    ogTitle: 'PeekGlass — 你的 iPhone，就在 Mac 上',
    ogDescription: '通过 USB 将 iPhone 或 iPad 镜像到逼真的边框中，拍出值得分享的截屏和录制内容。',
    ogImageAlt: 'PeekGlass 的 App 图标——两部手机一前一后——以及文字：“PeekGlass, Your iPhone, on your Mac.”',
  },

  common: {
    skip: '跳到内容',
    backToTop: 'PeekGlass，返回顶部',
    sections: '版块',
    download: '下载',
    appStoreBadge: '在 App Store 下载',
    directDownload: '直接下载',
    directDownloadLabel: '不通过 App Store，以磁盘映像（DMG）下载 PeekGlass',
    downloadForMac: '下载 Mac 版',
    downloadForMacLabel: '以磁盘映像（DMG）下载 Mac 版 PeekGlass',
    appStoreSoon: '即将登陆 Mac App Store',
    language: '语言',
    chooseLanguage: '选择语言',
    home: '首页',
    themeToDark: '切换到深色外观',
    themeToLight: '切换到浅色外观',
  },

  nav: {
    frames: '边框',
    captures: '捕捉',
    how: '使用方法',
    privacy: '隐私',
    faq: '常见问题',
  },

  hero: {
    eyebrow: 'PeekGlass，适用于 Mac',
    title: '你的 iPhone，<br /><span class="hero__title-glow">镜像到你的 Mac。</span>',
    lede: '用线缆连接 iPhone 或 iPad，它的屏幕和声音就会实时出现在 Mac 上，窗口的形状与设备完全一致。用它来演示、录制，或拍下值得分享的截屏。',
    secondary: '了解使用方法',
    meta: '免费 · 无需账户 · iPhone 上无需安装任何东西',
    macAlt: 'MacBook 前面的一台 iPhone 17 Pro。Mac 在一个与 iPhone 形状相同的 PeekGlass 窗口中显示同样的屏幕。',
    live: '正在实时镜像',
    menus: ['文件', '编辑', '显示', '窗口', '帮助'],
  },

  glance: {
    label: 'PeekGlass 一览',
    finishes: '种边框外观颜色，另可自定颜色',
    backgrounds: '种用于捕捉的背景颜色和渐变',
    apps: '个需要安装到 iPhone 上的 App',
    connections: '个网络连接',
  },

  frames: {
    eyebrow: '边框',
    title: '窗口，就是设备本身。',
    lede: '没有标题栏，没有工具栏——只有你的 iPhone 或 iPad，就像它放在你桌上的样子。指针移上去时控制项出现，移开后便自动隐去。',
    ticks: [
      '<strong>每款机型都有对应的外形：</strong>Dynamic Island、刘海或主屏幕按钮，还原真实的圆角和比例——从 iPhone SE 到 iPad Pro。',
      '<strong>八种外观颜色</strong>，与真机如出一辙；也可以自定颜色，或者干脆不要边框。',
      '<strong>四种大小：</strong>50%、75%、逐像素和实际尺寸——实际尺寸下，它在显示器上和设备本身一样大。',
    ],
  },

  captures: {
    eyebrow: '捕捉',
    title: '截屏，就该值得分享。',
    lede: '按下 ⌘S 截屏，按下 ⌘R 录制。捕捉内容与窗口外观完全一致，也可以放在你选择的背景上，直接用于幻灯片、商店页面或社交帖子。',
    ticks: [
      '<strong>背景：</strong>16 种颜色、16 种渐变、自定颜色，或你自己的图片。',
      '<strong>边距、投影和宽高比</strong>——正方形、4:5、16:9 或 9:16——均可实时预览。',
      '<strong>以 MP4 或 MOV 格式录制。</strong>MP4 几乎随处可播放，MOV 可保留边框周围的透明背景。',
    ],
  },

  how: {
    eyebrow: '使用方法',
    title: '插上线，就这么简单。',
    lede: 'iPhone 上无需 App，无需 Wi-Fi，无需账户。只要一根你手边就有的线缆。',
    steps: [
      {
        title: '连接线缆',
        body: '使用支持数据传输的 USB 线缆，将 iPhone 或 iPad 连接到 Mac。',
      },
      {
        title: '解锁设备',
        body: '解锁设备。首次使用时，PeekGlass 会引导你完成设置，并只请求它所需的一项权限。',
      },
      {
        title: '即刻呈现',
        body: '设备的画面和声音会出现在 Mac 上，窗口外形与设备一模一样。',
      },
    ],
  },

  details: {
    eyebrow: '贴心细节',
    title: '里里外外，都是地道的 Mac App。',
    cards: [
      {
        title: '多台设备同时连接',
        body: '每台连接的 iPhone 或 iPad 都有独立的窗口。不小心关掉了？通过“窗口”菜单即可找回。',
      },
      {
        title: '声音也一并传来',
        body: '按下 ⇧⌘M，在 Mac 上播放设备的声音——演示和录制时非常实用。',
      },
      {
        title: '全屏幕',
        body: '连按设备即可全屏幕展示，背景由你选择。',
      },
      {
        title: '保持在最前面',
        body: '按下 ⌥⌘T，工作时让设备始终位于其他窗口之上。',
      },
      {
        title: '为 iPhone Duo 做好准备',
        body: '合上时显示外屏；展开后，窗口会随之扩展到内屏，缩放比例保持不变。',
      },
      {
        title: '一切尽在键盘',
        body: '截屏、录制、调整大小等都有快捷键——而且每一项都可以通过右键点按设备找到。',
      },
    ],
  },

  privacy: {
    eyebrow: '隐私',
    title: 'iPhone 上的内容，只留在你的 Mac 上。',
    lede: 'PeekGlass 不收集任何内容，也不发送任何内容。它根本不会连接互联网。',
    pillars: [
      { title: '只在你的 Mac 上', body: '画面通过线缆直接传送到 PeekGlass。截屏和录制内容只存储在你指定的位置。' },
      { title: '在 App Sandbox 中运行', body: 'PeekGlass 只能访问设备、你的“图片”和“影片”文件夹、经你允许后的桌面，以及你自己选择的文件夹。' },
      { title: '无需账户，没有跟踪', body: '无需注册，没有分析，没有广告。插上线即可使用。' },
    ],
    link: '阅读隐私政策',
  },

  demo: {
    label: '互动演示：用线缆连接到 Mac 的 iPhone，其屏幕显示在 PeekGlass 窗口中',
    hint: '轮到你了：轻点 iPhone，打开下一个 App。',
    nextApp: '打开下一个 App',
  },

  studio: {
    device: '设备',
    desktop: '桌面',
  },

  faq: {
    eyebrow: '常见问题',
    title: '值得了解。',
    items: [
      { q: '我能在 Mac 上控制 iPhone 吗？', a: '不能。PeekGlass 只显示你的设备，不控制它。你仍在 iPhone 或 iPad 上轻点和轻扫，Mac 会显示每一个动作。正因如此，它非常适合演示和教学。' },
      { q: '能通过无线局域网使用吗？', a: '不能，PeekGlass 需要 USB 线缆。这样画面清晰流畅，也没有任何内容经过网络传输。如果没有画面，请换一根线缆试试，有些线缆只能充电。' },
      { q: '支持哪些设备？', a: '支持 iPhone 和 iPad，每台设备都有对应的边框：从 iPhone SE 到 iPhone 18 Pro，还有各款 iPad 和 iPhone Duo。Mac 需要 macOS 27 或更高版本。' },
      { q: '为什么 PeekGlass 要请求摄像头和麦克风权限？', a: 'macOS 会像传递摄像头画面一样传递已连接设备的画面，所以 PeekGlass 会在设置时请求摄像头权限。声音则像麦克风一样传递，因此 PeekGlass 只在第一次播放声音时才请求麦克风权限。即使拒绝，你仍能看到全部画面。它从不打开你 Mac 自己的摄像头或麦克风。' },
      { q: '截屏和录制内容存储在哪里？', a: '两者都会存储到桌面，截屏还会拷贝到剪贴板。PeekGlass 只会请求一次桌面访问权限。如果你不允许，截屏会存储到“图片”，录制内容会存储到“影片”。你可以在“设置” › “存储”中选择其他任何文件夹。' },
      { q: 'PeekGlass 真的免费吗？', a: '是的。不收费、没有 App 内购买、没有广告，也不需要账户。PeekGlass 还是开源的：代码在 <a href="{source}">GitHub</a> 上。' },
      { q: '不通过 App Store 也能获取吗？', a: '可以：直接下载版是同一个 App，已经过 Apple 公证。只有 App Store 版会自动更新；使用直接下载版时，需要你自行安装新版本。' },
    ],
  },

  cta: {
    iconAlt: 'PeekGlass App 图标',
    title: '把你的 iPhone，<br />搬到 Mac 上。',
    lede: 'PeekGlass 可在 Mac App Store 免费下载。',
    ledeSoon: 'PeekGlass 免费提供。现在就下载吧——App Store 版本即将推出。',
    meta: '需要 macOS 27 或更高版本 · 支持 11 种语言',
    directNote: '不想使用 App Store？直接下载版已经过 Apple 公证，但不会自动更新。',
  },

  footer: {
    label: '法律信息与联系方式',
    versions: '版本历史',
    privacy: '隐私政策',
    imprint: '法律声明',
    terms: '使用条款',
    feedback: '发送反馈',
    source: '开源',
    disclaimer:
      'Apple、Apple 标志、iPad、iPhone、Mac、MacBook、macOS 和 App Store 是 Apple Inc. 在美国和其他国家和地区注册的商标。',
  },

  versions: {
    title: '版本历史',
    lede: 'PeekGlass 每个版本的新功能。',
    description: 'PeekGlass 的每一个版本及其带来的新功能——在 Mac 上镜像 iPhone 和 iPad。',
    version: '版本',
  },

  legal: {
    effective: '生效日期',
    lastUpdated: '生效日期',
    contents: '目录',
    otherLanguages: '其他语言版本',
    backHome: '返回 PeekGlass',
    privacyTitle: '隐私政策',
    privacyDescription: 'PeekGlass 如何处理你的数据：不收集任何个人数据，镜像的屏幕内容只留在你的 Mac 上。',
    termsTitle: '使用条款',
    termsDescription: 'PeekGlass App 的使用条款：Apple 标准最终用户许可协议，外加几条简短的补充条款——责任。',
    imprintTitle: '法律声明（Impressum）',
    imprintDescription: 'PeekGlass 的法律声明（Impressum）：依据德国《数字服务法》（DDG）第 5 条提供的服务提供者信息。',
    redirecting: '正在跳转…',
  },

  // Mac App Store screenshots (scripts/build-store-screenshots.mjs): the line under each headline.
  store: {
    mirror: '画面和声音，一根线实时呈现，窗口就是设备本来的形状。演示、录制、分享，随心所欲。',
    connect: 'iPhone 上无需安装任何东西。无需 Wi-Fi，无需设置，只要一根你手边就有的线缆。',
    captures: '按下 ⌘S 或 ⌘R，即可得到带边框的截屏或录制，放在你选择的背景上，直接用于幻灯片、商店页面和社交帖子。',
    frames: '没有标题栏，没有多余的东西。iPhone 或 iPad 以真实的形状和尺寸呈现，八种外观颜色任选。',
    simpleTitle: '镜像，从未如此简单。',
    simple: '插上 iPhone 或 iPad，画面立刻呈现：无需设置，任何内容都不会离开你的 Mac。',
    meta: '免费 · 无需账户 · 没有广告',
  },
};
