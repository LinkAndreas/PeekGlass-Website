// Korean copy. Keys mirror en.js exactly (checked at build time).
// Neutral polite style (해요체, terse UI labels) as in Apple's Korean localization and the app; app UI names match the Korean app strings.

export default {
  meta: {
    title: 'PeekGlass — iPhone 또는 iPad를 Mac에서 미러링하세요',
    alternateName: 'PeekGlass: 화면 미러링',
    description:
      'USB로 연결한 iPhone 또는 iPad를 실물 같은 기기 프레임에 담아 Mac에서 미러링하세요. 배경, 여백, 그림자를 더해 프레젠테이션에 바로 쓸 수 있는 스크린샷과 녹화본을 만들 수 있어요. 무료이고 계정이 필요 없으며, 어떤 데이터도 Mac 밖으로 나가지 않아요.',
    ogTitle: 'PeekGlass — 내 iPhone을 Mac에서',
    ogDescription: 'iPhone 또는 iPad를 USB로 연결해 실물 같은 프레임에 담아 미러링하고, 공유하고 싶은 스크린샷과 녹화본을 만드세요.',
    ogImageAlt: 'PeekGlass 앱 아이콘(앞뒤로 겹친 두 대의 휴대폰)과 ‘PeekGlass, Your iPhone, on your Mac.’이라는 문구.',
  },

  common: {
    skip: '본문으로 건너뛰기',
    backToTop: 'PeekGlass, 맨 위로',
    sections: '섹션',
    download: '다운로드',
    appStoreBadge: 'App Store에서 다운로드하기',
    directDownload: '직접 다운로드',
    directDownloadLabel: 'App Store 없이 PeekGlass를 디스크 이미지(DMG)로 다운로드',
    downloadForMac: 'Mac용 다운로드',
    downloadForMacLabel: 'PeekGlass Mac용 디스크 이미지(DMG) 다운로드',
    appStoreSoon: 'Mac App Store 출시 예정',
    language: '언어',
    chooseLanguage: '언어 선택',
    home: '홈',
    themeToDark: '다크 모드로 전환',
    themeToLight: '라이트 모드로 전환',
  },

  nav: {
    frames: '프레임',
    captures: '캡처',
    how: '사용 방법',
    privacy: '개인정보 보호',
    faq: '자주 묻는 질문',
  },

  hero: {
    eyebrow: 'Mac용 PeekGlass',
    title: '당신의 iPhone,<br /><span class="hero__title-glow">Mac에 그대로 미러링.</span>',
    lede: 'iPhone이나 iPad를 케이블로 연결하면 화면과 사운드가 Mac에 실시간으로 나타납니다. 기기와 똑같은 모양의 윈도우에서요. 발표하고, 녹화하고, 공유하고 싶은 스크린샷을 찍어 보세요.',
    secondary: '작동 방식 보기',
    meta: '무료 · 계정 불필요 · iPhone에 설치할 것 없음',
    macAlt: 'MacBook 앞에 놓인 iPhone 17 Pro. Mac에는 iPhone 모양의 PeekGlass 윈도우에 같은 화면이 표시되어 있습니다.',
    live: '실시간 미러링 중',
    menus: ['파일', '편집', '보기', '윈도우', '도움말'],
  },

  glance: {
    label: 'PeekGlass 한눈에 보기',
    finishes: '가지 프레임 마감과 사용자 지정 색상',
    backgrounds: '가지 캡처용 색상 및 그라디언트',
    apps: 'iPhone에 설치할 앱',
    connections: '네트워크 연결',
  },

  frames: {
    eyebrow: '프레임',
    title: '윈도우가 곧 기기예요.',
    lede: '제목 막대도, 도구 막대도 없이 책상 위에 놓인 모습 그대로의 iPhone 또는 iPad만 보여요. 컨트롤은 포인터를 올리면 나타나고, 치우면 사라져요.',
    ticks: [
      '<strong>모든 모델에 맞는 모양:</strong> Dynamic Island, 노치, 홈 버튼까지 실제 모서리 곡률과 비율 그대로 — iPhone SE부터 iPad Pro까지.',
      '실제 기기 같은 <strong>8가지 마감</strong>, 사용자 지정 색상, 또는 프레임 없음.',
      '<strong>4가지 크기:</strong> 50%, 75%, 픽셀 단위, 실제 크기 — 실제 크기에서는 디스플레이에 기기와 똑같은 크기로 표시돼요.',
    ],
  },

  captures: {
    eyebrow: '캡처',
    title: '공유하고 싶은 스크린샷.',
    lede: '⌘S를 누르면 스크린샷, ⌘R을 누르면 녹화가 시작돼요. 캡처는 윈도우와 똑같은 모습 그대로이거나 원하는 배경 위에 놓여, 슬라이드, 스토어 페이지, 게시물에 바로 쓸 수 있어요.',
    ticks: [
      '<strong>배경:</strong> 16가지 색상, 16가지 그라디언트, 사용자 지정 색상 또는 내 사진.',
      '<strong>여백, 그림자, 화면비</strong> — 정사각형, 4:5, 16:9, 9:16 — 실시간 미리보기와 함께.',
      '<strong>MP4 또는 MOV로 녹화해요.</strong> MP4는 거의 모든 곳에서 재생되고, MOV는 프레임 주위의 투명한 배경을 유지해요.',
    ],
  },

  how: {
    eyebrow: '사용 방법',
    title: '연결하면 끝.',
    lede: 'iPhone에 앱도, Wi-Fi도, 계정도 필요 없어요. 이미 가지고 있는 케이블 하나면 충분해요.',
    steps: [
      {
        title: '케이블 연결하기',
        body: '데이터 전송을 지원하는 USB 케이블로 iPhone 또는 iPad를 Mac에 연결하세요.',
      },
      {
        title: '잠금 해제하기',
        body: '기기의 잠금을 해제하세요. 처음에는 PeekGlass가 설정을 안내하고 꼭 필요한 권한 하나만 요청해요.',
      },
      {
        title: '바로 나타나요',
        body: '기기의 화면과 사운드가 기기와 똑같은 모양의 윈도우에 담겨 Mac에 나타나요.',
      },
    ],
  },

  details: {
    eyebrow: '세심한 디테일',
    title: '처음부터 끝까지, Mac다운 앱.',
    cards: [
      {
        title: '여러 기기를 동시에',
        body: '연결된 iPhone과 iPad마다 각자의 윈도우가 열려요. 실수로 닫았다면 윈도우 메뉴에서 다시 열 수 있어요.',
      },
      {
        title: '사운드까지',
        body: '⇧⌘M으로 기기의 사운드를 Mac에서 재생하세요. 데모와 녹화에 유용해요.',
      },
      {
        title: '전체 화면',
        body: '기기를 이중 클릭하면 원하는 배경 위에 전체 화면으로 보여 줄 수 있어요.',
      },
      {
        title: '항상 위에 표시',
        body: '⌥⌘T로 작업하는 동안 기기를 다른 윈도우 위에 띄워 두세요.',
      },
      {
        title: 'iPhone Duo 지원',
        body: '접으면 바깥쪽 디스플레이가, 펼치면 안쪽 디스플레이가 보이고, 윈도우도 같은 비율 그대로 커져요.',
      },
      {
        title: '모든 것을 키보드로',
        body: '스크린샷, 녹화, 크기 등을 위한 단축키를 제공해요. 모두 기기를 오른쪽 클릭해서 바로 사용할 수도 있어요.',
      },
    ],
  },

  privacy: {
    eyebrow: '개인정보 보호',
    title: 'iPhone 속 내용은 Mac에만 머물러요.',
    lede: 'PeekGlass는 아무것도 수집하거나 전송하지 않아요. 인터넷에 연결하지도 않아요.',
    pillars: [
      { title: 'Mac에서만', body: '화면은 케이블을 통해 PeekGlass로 바로 전달돼요. 스크린샷과 녹화본은 사용자가 지정한 곳에만 저장돼요.' },
      { title: 'App Sandbox 안에서', body: 'PeekGlass는 기기, 사진 및 동영상 폴더, 허용한 경우 데스크탑, 그리고 사용자가 직접 선택한 폴더에만 접근할 수 있어요.' },
      { title: '계정도, 추적도 없음', body: '가입, 분석, 광고가 없어요. 연결하고 바로 시작하세요.' },
    ],
    link: '개인정보 처리방침 읽기',
  },

  demo: {
    label: '인터랙티브 데모: 케이블로 Mac에 연결한 iPhone의 화면이 PeekGlass 윈도우에 나타나요',
    hint: '직접 해 보세요: iPhone을 탭하면 다음 앱이 열립니다.',
    nextApp: '다음 앱 열기',
  },

  studio: {
    device: '기기',
    desktop: '데스크탑',
  },

  faq: {
    eyebrow: '자주 묻는 질문',
    title: '알아 두면 좋아요.',
    items: [
      { q: 'Mac에서 iPhone을 조작할 수 있나요?', a: '아니요. PeekGlass는 기기의 화면을 보여 줄 뿐 조작하지는 않아요. 탭과 쓸어넘기기는 iPhone이나 iPad에서 그대로 하고, Mac은 그 모든 움직임을 보여 줘요. 그래서 데모와 수업에 딱 맞아요.' },
      { q: 'Wi-Fi로도 되나요?', a: '아니요. PeekGlass에는 USB 케이블이 필요해요. 덕분에 화면이 선명하고 부드럽고, 네트워크를 거치는 것도 없어요. 아무것도 나타나지 않으면 다른 케이블을 써 보세요. 충전만 되는 케이블도 있어요.' },
      { q: '어떤 기기에서 작동하나요?', a: 'iPhone과 iPad에서 작동하며, 기기마다 맞는 프레임으로 보여 줘요. iPhone SE부터 iPhone 18 Pro, iPad, iPhone Duo까지 지원해요. Mac에는 macOS 27 이상이 필요해요.' },
      { q: 'PeekGlass가 카메라와 마이크 권한을 요청하는 이유는 뭔가요?', a: 'macOS는 연결된 기기의 화면을 카메라처럼 전달해요. 그래서 PeekGlass는 설정할 때 카메라 권한을 요청해요. 소리는 마이크처럼 전달되기 때문에, 마이크 권한은 처음으로 소리가 재생될 때만 요청해요. 허용하지 않아도 화면은 모두 볼 수 있어요. Mac 자체의 카메라와 마이크는 절대 켜지 않아요.' },
      { q: '스크린샷과 녹화본은 어디에 저장되나요?', a: '둘 다 데스크탑에 저장되고, 스크린샷은 클립보드에도 복사돼요. 데스크탑 접근 권한은 한 번만 요청해요. 허용하지 않으면 스크린샷은 사진 폴더에, 녹화본은 동영상 폴더에 저장돼요. 설정 › 저장에서 다른 폴더를 선택할 수도 있어요.' },
      { q: 'PeekGlass는 정말 무료인가요?', a: '네. 가격도, 앱 내 구입도, 광고도, 계정도 없어요. PeekGlass는 오픈 소스이기도 해서 코드가 <a href="{source}">GitHub</a>에 공개되어 있어요.' },
      { q: 'App Store 없이도 받을 수 있나요?', a: '네. 직접 다운로드 버전도 같은 앱이며 Apple의 공증을 받았어요. 자동으로 업데이트되는 건 App Store 버전뿐이고, 직접 다운로드 버전은 새 버전을 직접 설치해야 해요.' },
    ],
  },

  cta: {
    iconAlt: 'PeekGlass 앱 아이콘',
    title: '내 iPhone을,<br />Mac에서 바로.',
    lede: 'PeekGlass는 Mac App Store에서 무료로 제공돼요.',
    ledeSoon: 'PeekGlass는 무료예요. 지금 다운로드하세요. App Store 버전도 곧 출시돼요.',
    meta: 'macOS 27 이상 필요 · 11개 언어 지원',
    directNote: 'App Store를 사용하지 않으려면 직접 다운로드하세요. Apple의 공증을 받았지만 자동으로 업데이트되지는 않아요.',
  },

  footer: {
    label: '법적 고지 및 연락처',
    versions: '버전 기록',
    privacy: '개인정보 처리방침',
    imprint: '법적 고지',
    terms: '이용 약관',
    feedback: '피드백 보내기',
    source: '오픈 소스',
    disclaimer:
      'Apple, Apple 로고, iPad, iPhone, Mac, MacBook, macOS 및 App Store는 미국과 기타 국가에서 등록된 Apple Inc.의 상표예요.',
  },

  versions: {
    title: '버전 기록',
    lede: 'PeekGlass의 각 버전별 새로운 기능.',
    description: '모든 PeekGlass 버전과 그 변경 사항 — Mac을 위한 iPhone 및 iPad 미러링.',
    version: '버전',
  },

  legal: {
    effective: '시행일',
    lastUpdated: '시행일',
    contents: '목차',
    otherLanguages: '다른 언어',
    backHome: 'PeekGlass로 돌아가기',
    privacyTitle: '개인정보 처리방침',
    privacyDescription: 'PeekGlass의 데이터 처리 방식: 개인정보를 수집하지 않으며, 미러링된 화면은 Mac에만 머물러요.',
    termsTitle: '이용 약관',
    termsDescription: 'PeekGlass 앱의 이용 약관: Apple 표준 EULA와 책임에 관한 몇 가지 짧은 추가 조항.',
    imprintTitle: '법적 고지(Impressum)',
    imprintDescription: 'PeekGlass의 법적 고지(Impressum): 독일 디지털 서비스법(DDG) 제5조에 따른 제공자 정보.',
    redirecting: '이동 중…',
  },

  // Mac App Store screenshots (scripts/build-store-screenshots.mjs): the line under each headline.
  store: {
    mirror: '화면과 소리를 케이블로 실시간으로, 기기 모양 그대로의 윈도우에. 발표하고, 녹화하고, 공유하세요.',
    connect: 'iPhone에 설치할 것이 없어요. Wi-Fi도 설정도 필요 없이, 이미 가진 케이블 하나면 돼요.',
    captures: '⌘S나 ⌘R만 누르세요. 원하는 배경 위에 프레임을 씌운 스크린샷이나 녹화본이 슬라이드, 스토어 페이지, 게시물용으로 바로 완성돼요.',
    frames: '제목 막대도, 군더더기도 없어요. iPhone이나 iPad를 실제 모양과 크기 그대로, 8가지 마감으로 보여 줘요.',
    simpleTitle: '미러링을, 더 간단하게.',
    simple: 'iPhone이나 iPad를 연결하면 바로 나타나요. 설정할 것도 없고, Mac 밖으로 나가는 것도 없어요.',
    meta: '무료 · 계정 불필요 · 광고 없음',
  },
};
