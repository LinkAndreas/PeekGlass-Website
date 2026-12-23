// PeekGlass's releases, newest first, with their release notes in every language.
// Shown on the version history page (/versions/<lang>/). Add a release at the top.
// `summary` (optional) is the line that introduces the notes; `notes` are the bullet points.
// Keys are the site's language codes (content/site.js).

export const releases = [
  {
    version: '1.3.0',
    date: '2026-12',
    notes: {
      en: [
        'Recordings are now saved as MP4, which plays on current devices and most websites. In Settings › Saving, you can switch to MP4 (H.264) for older computers, or to MOV, which keeps transparent corners.',
        'Screenshots and recordings go to your Desktop by default. PeekGlass asks once for access; you can still choose any other folder.',
        'Fixed: full screen works again from the window’s button and with a double-click, and PeekGlass no longer quits unexpectedly while a device is still connecting.',
      ],
      de: [
        'Aufnahmen werden jetzt als MP4 gesichert, das auf aktuellen Geräten und den meisten Websites läuft. Unter Einstellungen › Sichern kannst du zu MP4 (H.264) für ältere Computer wechseln oder zu MOV, das transparente Ecken behält.',
        'Bildschirmfotos und Aufnahmen landen standardmäßig auf deinem Schreibtisch. PeekGlass fragt einmal nach dem Zugriff; du kannst weiterhin jeden anderen Ordner wählen.',
        'Behoben: Der Vollbildmodus funktioniert wieder über die Taste im Fenster und per Doppelklick, und PeekGlass wird nicht mehr unerwartet beendet, während sich ein Gerät noch verbindet.',
      ],
      fr: [
        'Les enregistrements sont désormais au format MP4, lu par les appareils récents et la plupart des sites web. Dans les réglages d’enregistrement, tu peux passer au MP4 (H.264) pour les ordinateurs anciens, ou au MOV, qui conserve les coins transparents.',
        'Les captures d’écran et les enregistrements vont par défaut sur ton bureau. PeekGlass demande l’accès une seule fois ; tu peux toujours choisir un autre dossier.',
        'Corrigé : le plein écran fonctionne à nouveau avec le bouton de la fenêtre et un double-clic, et PeekGlass ne quitte plus de façon inattendue pendant qu’un appareil se connecte.',
      ],
      es: [
        'Las grabaciones se guardan ahora en MP4, que se reproduce en dispositivos actuales y en la mayoría de los sitios web. En los ajustes de guardado puedes cambiar a MP4 (H.264) para ordenadores antiguos o a MOV, que conserva las esquinas transparentes.',
        'Las capturas de pantalla y las grabaciones se guardan por omisión en el escritorio. PeekGlass pide acceso una sola vez; puedes seguir eligiendo cualquier otra carpeta.',
        'Corregido: la pantalla completa vuelve a funcionar con el botón de la ventana y con doble clic, y PeekGlass ya no se cierra inesperadamente mientras un dispositivo se está conectando.',
      ],
      it: [
        'Le registrazioni ora vengono salvate in MP4, che si riproduce sui dispositivi attuali e sulla maggior parte dei siti web. Nelle impostazioni di salvataggio puoi passare a MP4 (H.264) per i computer meno recenti o a MOV, che mantiene gli angoli trasparenti.',
        'Istantanee e registrazioni vengono salvate di default sulla Scrivania. PeekGlass chiede l’accesso una sola volta; puoi sempre scegliere un’altra cartella.',
        'Risolto: la modalità a tutto schermo funziona di nuovo con il pulsante della finestra e con un doppio clic, e PeekGlass non si chiude più inaspettatamente mentre un dispositivo si sta collegando.',
      ],
      'pt-br': [
        'As gravações agora são salvas em MP4, que reproduz em dispositivos atuais e na maioria dos sites. Nos ajustes de salvamento, você pode mudar para MP4 (H.264), para computadores mais antigos, ou para MOV, que mantém os cantos transparentes.',
        'Capturas de tela e gravações vão por padrão para a Mesa. O PeekGlass pede acesso uma única vez; você ainda pode escolher qualquer outra pasta.',
        'Corrigido: a tela cheia volta a funcionar pelo botão da janela e com um clique duplo, e o PeekGlass não encerra mais inesperadamente enquanto um dispositivo ainda está se conectando.',
      ],
      nl: [
        'Opnames worden nu bewaard als MP4, dat afspeelt op huidige apparaten en de meeste websites. In de instellingen voor bewaren kun je overschakelen op MP4 (H.264) voor oudere computers, of op MOV, dat transparante hoeken behoudt.',
        'Schermafbeeldingen en opnames komen standaard op je bureaublad. PeekGlass vraagt één keer om toegang; je kunt nog steeds elke andere map kiezen.',
        'Opgelost: schermvullende weergave werkt weer via de knop van het venster en met dubbelklikken, en PeekGlass stopt niet meer onverwacht terwijl een apparaat nog verbinding maakt.',
      ],
      ja: [
        '収録がMP4で保存されるようになり、最新のデバイスやほとんどのWebサイトで再生できます。保存の設定で、古いコンピュータ向けのMP4 (H.264)や、透明な角を保持するMOVに切り替えられます。',
        'スクリーンショットと収録は、デフォルトでデスクトップに保存されます。アクセスの許可を求めるのは一度だけです。これまで通り、ほかのフォルダも選べます。',
        '修正：ウインドウのボタンとダブルクリックで、再びフルスクリーンにできるようになりました。また、デバイスの接続中にPeekGlassが予期せず終了することがなくなりました。',
      ],
      ko: [
        '이제 녹화가 최신 기기와 대부분의 웹사이트에서 재생되는 MP4로 저장돼요. 저장 설정에서 오래된 컴퓨터를 위한 MP4 (H.264)나 투명한 모서리를 유지하는 MOV로 바꿀 수 있어요.',
        '스크린샷과 녹화는 기본적으로 데스크탑에 저장돼요. 접근 권한은 한 번만 요청하고, 여전히 다른 폴더를 선택할 수 있어요.',
        '수정됨: 윈도우의 버튼과 이중 클릭으로 다시 전체 화면을 사용할 수 있고, 기기가 아직 연결되는 중에 PeekGlass가 예기치 않게 종료되지 않아요.',
      ],
      zh: [
        '录制内容现在保存为 MP4，可在新款设备和大多数网站上播放。在存储设置中，你可以改用适合较旧电脑的 MP4 (H.264)，或保留透明边角的 MOV。',
        '截屏和录制内容默认保存到桌面。PeekGlass 只会请求一次访问权限；你仍可选择任何其他文件夹。',
        '已修复：通过窗口按钮和连按两下可再次进入全屏幕；设备仍在连接时，PeekGlass 不再意外退出。',
      ],
      ru: [
        'Записи теперь сохраняются в MP4, который воспроизводится на современных устройствах и большинстве сайтов. В настройках сохранения можно выбрать MP4 (H.264) для старых компьютеров или MOV, который сохраняет прозрачные углы.',
        'Снимки экрана и записи по умолчанию сохраняются на рабочий стол. PeekGlass просит доступ один раз; по-прежнему можно выбрать любую другую папку.',
        'Исправлено: полноэкранный режим снова включается кнопкой окна и двойным щелчком, а PeekGlass больше не завершается неожиданно, пока устройство ещё подключается.',
      ],
    },
  },
  {
    version: '1.2.0',
    date: '2026-12',
    notes: {
      en: [
        'A welcome window gets you started: what PeekGlass does, the one permission it needs and how to connect. As soon as your iPhone or iPad is connected, it opens in its own framed window.',
        'The microphone is asked for only the first time your device’s sound plays, so getting started takes a single permission.',
      ],
      de: [
        'Ein Willkommensfenster hilft dir beim Start: was PeekGlass kann, die eine Erlaubnis, die es braucht, und wie du dein Gerät verbindest. Sobald dein iPhone oder iPad verbunden ist, öffnet es sich in seinem eigenen Fenster mit Rahmen.',
        'Nach dem Mikrofon fragt PeekGlass erst, wenn der Ton deines Geräts zum ersten Mal läuft – für den Start reicht eine einzige Erlaubnis.',
      ],
      fr: [
        'Une fenêtre de bienvenue t’aide à démarrer : ce que fait PeekGlass, la seule autorisation nécessaire et comment brancher ton appareil. Dès que ton iPhone ou ton iPad est connecté, il s’ouvre dans sa propre fenêtre, avec son cadre.',
        'Le micro n’est demandé que la première fois que le son de ton appareil est lu : pour démarrer, une seule autorisation suffit.',
      ],
      es: [
        'Una ventana de bienvenida te ayuda a empezar: qué hace PeekGlass, el único permiso que necesita y cómo conectar tu dispositivo. En cuanto conectas tu iPhone o iPad, se abre en su propia ventana con marco.',
        'El micrófono solo se pide la primera vez que suena tu dispositivo, así que para empezar basta con un permiso.',
      ],
      it: [
        'Una finestra di benvenuto ti aiuta a iniziare: cosa fa PeekGlass, l’unica autorizzazione che gli serve e come collegare il dispositivo. Appena il tuo iPhone o iPad è collegato, si apre nella sua finestra con la cornice.',
        'Il microfono viene chiesto solo la prima volta che si sente l’audio del dispositivo: per iniziare basta un’autorizzazione.',
      ],
      'pt-br': [
        'Uma janela de boas-vindas ajuda você a começar: o que o PeekGlass faz, a única permissão de que precisa e como conectar o aparelho. Assim que o iPhone ou iPad é conectado, ele abre na própria janela, com moldura.',
        'O microfone só é pedido na primeira vez que o som do aparelho toca, então para começar basta uma permissão.',
      ],
      nl: [
        'Een welkomstvenster helpt je op weg: wat PeekGlass doet, de enige toestemming die het nodig heeft en hoe je je apparaat aansluit. Zodra je iPhone of iPad verbonden is, opent die in een eigen venster met kader.',
        'PeekGlass vraagt pas om de microfoon als het geluid van je apparaat voor het eerst klinkt, dus voor de start is één toestemming genoeg.',
      ],
      ja: [
        'ようこそウインドウで、すぐに使い始められます。PeekGlassでできること、必要なアクセス許可、デバイスの接続方法を案内し、iPhoneやiPadが接続されると、フレーム付きの専用ウインドウで開きます。',
        'マイクの許可は、デバイスのサウンドが初めて再生されるときにだけ求めます。使い始めに必要な許可はひとつだけです。',
      ],
      ko: [
        '환영 윈도우가 시작을 도와줘요. PeekGlass로 할 수 있는 일, 필요한 권한 하나, 기기 연결 방법을 안내하고, iPhone이나 iPad가 연결되면 프레임이 있는 전용 윈도우에서 바로 열려요.',
        '마이크 권한은 기기의 소리가 처음 재생될 때만 요청해요. 시작할 때는 권한 하나면 충분해요.',
      ],
      zh: [
        '全新的欢迎窗口帮你快速上手：介绍 PeekGlass 的功能、所需的一项权限以及如何连接设备。iPhone 或 iPad 一连接，就会在带边框的独立窗口中打开。',
        '只有在第一次播放设备声音时才会请求麦克风权限，因此开始使用只需一项权限。',
      ],
      ru: [
        'Окно приветствия поможет начать: что умеет PeekGlass, какое единственное разрешение ему нужно и как подключить устройство. Как только iPhone или iPad подключится, он откроется в собственном окне с рамкой.',
        'Доступ к микрофону запрашивается только тогда, когда звук устройства впервые зазвучит, так что для начала хватит одного разрешения.',
      ],
    },
  },
  {
    version: '1.1.1',
    date: '2026-12',
    notes: {
      en: [
        'PeekGlass is now also available as a direct download, notarized by Apple.',
      ],
      de: [
        'PeekGlass gibt es jetzt auch als direkten Download, notarisiert von Apple.',
      ],
      fr: [
        'PeekGlass est désormais aussi disponible en téléchargement direct, notarié par Apple.',
      ],
      es: [
        'PeekGlass ya está disponible también como descarga directa, notarizada por Apple.',
      ],
      it: [
        'PeekGlass ora è disponibile anche come download diretto, autenticato da Apple.',
      ],
      'pt-br': [
        'O PeekGlass agora também está disponível para download direto, autenticado pela Apple.',
      ],
      nl: [
        'PeekGlass is nu ook te downloaden buiten de App Store, genotariseerd door Apple.',
      ],
      ja: [
        'PeekGlassを、Appleの公証済みの直接ダウンロード版でも入手できるようになりました。',
      ],
      ko: [
        '이제 Apple의 공증을 받은 직접 다운로드 버전으로도 PeekGlass를 받을 수 있어요.',
      ],
      zh: [
        'PeekGlass 现在也提供直接下载版本，已经过 Apple 公证。',
      ],
      ru: [
        'PeekGlass теперь можно скачать и напрямую — версия заверена Apple.',
      ],
    },
  },
  {
    version: '1.1.0',
    date: '2026-12',
    notes: {
      en: [
        'Redesigned Settings: a live preview beside every choice, one step at a time, and options that depend on others are dimmed with the reason why.',
      ],
      de: [
        'Neu gestaltete Einstellungen: eine Live-Vorschau neben jeder Auswahl, ein Schritt nach dem anderen, und Optionen, die von anderen abhängen, sind gedimmt – mit dem Grund dafür.',
      ],
      fr: [
        'Réglages repensés : un aperçu en direct à côté de chaque choix, une étape à la fois, et les options qui dépendent d’autres sont estompées, avec la raison.',
      ],
      es: [
        'Ajustes rediseñados: una vista previa en directo junto a cada opción, un paso cada vez, y las opciones que dependen de otras aparecen atenuadas con el motivo.',
      ],
      it: [
        'Impostazioni ridisegnate: un’anteprima dal vivo accanto a ogni scelta, un passo alla volta, e le opzioni che dipendono da altre appaiono attenuate con il motivo.',
      ],
      'pt-br': [
        'Ajustes redesenhados: uma prévia ao vivo ao lado de cada opção, um passo de cada vez, e opções que dependem de outras ficam esmaecidas, com o motivo.',
      ],
      nl: [
        'Vernieuwde instellingen: een live voorvertoning naast elke keuze, één stap tegelijk, en opties die van andere afhangen zijn gedimd, met de reden erbij.',
      ],
      ja: [
        '設定を一新：各項目の横にライブプレビューを表示し、1ステップずつ選べるようにしました。ほかの設定に依存する項目は、その理由とともに淡色で表示されます。',
      ],
      ko: [
        '새롭게 디자인된 설정: 모든 선택 옆에 실시간 미리보기가 있고, 한 단계씩 고를 수 있으며, 다른 설정에 따라 달라지는 옵션은 그 이유와 함께 흐리게 표시돼요.',
      ],
      zh: [
        '重新设计的设置：每个选项旁都有实时预览，一次一步，依赖其他设置的选项会变暗并说明原因。',
      ],
      ru: [
        'Обновлённые настройки: живой предпросмотр рядом с каждым выбором, по одному шагу за раз, а параметры, зависящие от других, приглушены — с объяснением почему.',
      ],
    },
  },
  {
    version: '1.0.0',
    date: '2026-12',
    notes: {
      en: [
        'PeekGlass arrives on the Mac App Store: connect an iPhone or iPad with a cable, and its screen and sound appear on your Mac — no app on the device, no Wi-Fi, no account.',
        'A realistic frame for every model, in eight finishes, a color of your own or none at all, at 50 %, 75 %, pixel for pixel or real-world size.',
        'Screenshots and recordings exactly as the window shows them, or on a color, gradient or picture of your choice, with padding, shadow and aspect ratio.',
        'Several devices at once, full screen, keep on top, and in eleven languages. Everything stays on your Mac.',
      ],
      de: [
        'PeekGlass erscheint im Mac App Store: Verbinde ein iPhone oder iPad per Kabel, und sein Bildschirm und Ton erscheinen auf deinem Mac – ohne App auf dem Gerät, ohne WLAN, ohne Account.',
        'Ein realistischer Rahmen für jedes Modell, in acht Farben, einer eigenen Farbe oder ganz ohne, in 50 %, 75 %, pixelgenau oder in Originalgröße.',
        'Bildschirmfotos und Aufnahmen genau so, wie das Fenster sie zeigt, oder auf einer Farbe, einem Verlauf oder einem Bild deiner Wahl – mit Abstand, Schatten und Seitenverhältnis.',
        'Mehrere Geräte gleichzeitig, Vollbild, „Immer im Vordergrund“ und elf Sprachen. Alles bleibt auf deinem Mac.',
      ],
      fr: [
        'PeekGlass arrive sur le Mac App Store : branche un iPhone ou un iPad avec un câble, et son écran et son son s’affichent sur ton Mac – sans app sur l’appareil, sans Wi-Fi, sans compte.',
        'Un cadre réaliste pour chaque modèle, en huit finitions, dans la couleur de ton choix ou sans cadre, à 50 %, 75 %, pixel pour pixel ou en taille réelle.',
        'Des captures d’écran et des enregistrements exactement comme dans la fenêtre, ou sur une couleur, un dégradé ou une image de ton choix, avec marge, ombre et format.',
        'Plusieurs appareils à la fois, le plein écran, l’option « Toujours au premier plan » et onze langues. Tout reste sur ton Mac.',
      ],
      es: [
        'PeekGlass llega al Mac App Store: conecta un iPhone o iPad con un cable y su pantalla y su sonido aparecerán en tu Mac, sin app en el dispositivo, sin Wi-Fi y sin cuenta.',
        'Un marco realista para cada modelo, en ocho acabados, en el color que quieras o sin marco, al 50 %, al 75 %, píxel a píxel o a tamaño real.',
        'Capturas de pantalla y grabaciones tal como se ven en la ventana, o sobre un color, un degradado o una imagen a tu elección, con margen, sombra y proporción.',
        'Varios dispositivos a la vez, pantalla completa, siempre visible y once idiomas. Todo se queda en tu Mac.',
      ],
      it: [
        'PeekGlass arriva sul Mac App Store: collega un iPhone o un iPad con un cavo e il suo schermo e il suo audio appaiono sul Mac, senza app sul dispositivo, senza Wi-Fi e senza account.',
        'Una cornice realistica per ogni modello, in otto finiture, nel colore che preferisci o senza cornice, al 50%, al 75%, pixel per pixel o a grandezza reale.',
        'Istantanee e registrazioni esattamente come le mostra la finestra, oppure su un colore, una sfumatura o un’immagine a tua scelta, con margine, ombra e proporzioni.',
        'Più dispositivi insieme, modalità a tutto schermo, sempre in primo piano e undici lingue. Tutto resta sul tuo Mac.',
      ],
      'pt-br': [
        'O PeekGlass chega à Mac App Store: conecte um iPhone ou iPad com um cabo, e a tela e o som dele aparecem no seu Mac — sem app no dispositivo, sem Wi-Fi e sem conta.',
        'Uma moldura realista para cada modelo, em oito acabamentos, na cor que você quiser ou sem moldura, em 50%, 75%, pixel por pixel ou em tamanho real.',
        'Capturas de tela e gravações exatamente como a janela mostra, ou sobre uma cor, um degradê ou uma imagem que você escolher, com margem, sombra e proporção.',
        'Vários dispositivos ao mesmo tempo, tela cheia, sempre na frente e onze idiomas. Tudo fica no seu Mac.',
      ],
      nl: [
        'PeekGlass verschijnt in de Mac App Store: sluit een iPhone of iPad aan met een kabel, en het scherm en geluid verschijnen op je Mac – zonder app op het apparaat, zonder wifi, zonder account.',
        'Een realistisch kader voor elk model, in acht afwerkingen, een eigen kleur of helemaal zonder, op 50%, 75%, pixel voor pixel of op ware grootte.',
        'Schermafbeeldingen en opnames precies zoals het venster ze toont, of op een kleur, verloop of afbeelding naar keuze, met marge, schaduw en beeldverhouding.',
        'Meerdere apparaten tegelijk, schermvullende weergave, altijd bovenaan en elf talen. Alles blijft op je Mac.',
      ],
      ja: [
        'PeekGlassがMac App Storeに登場：iPhoneやiPadをケーブルでつなぐだけで、画面とサウンドがMacに表示されます。デバイスへのApp追加、Wi-Fi、アカウントは不要です。',
        'あらゆるモデルにリアルなフレームを。8種類の仕上げ、好きなカラー、フレームなしから選べて、50%、75%、ピクセル等倍、実寸で表示できます。',
        'スクリーンショットと収録は、ウインドウそのままの見た目で。好きなカラー、グラデーション、画像を背景にして、余白、影、縦横比も設定できます。',
        '複数のデバイスを同時に表示、フルスクリーン、常に手前に表示、11の言語に対応。すべてがMacの中で完結します。',
      ],
      ko: [
        'PeekGlass가 Mac App Store에 출시되었어요. iPhone이나 iPad를 케이블로 연결하면 화면과 사운드가 Mac에 나타나요. 기기에 앱을 설치하거나 Wi-Fi, 계정이 필요 없어요.',
        '모든 모델에 맞는 사실적인 프레임을 8가지 마감, 원하는 색상 또는 프레임 없이 선택하고, 50%, 75%, 픽셀 단위 또는 실제 크기로 볼 수 있어요.',
        '스크린샷과 녹화를 윈도우에 보이는 그대로, 또는 원하는 색상, 그라데이션, 이미지 위에 여백, 그림자, 화면비와 함께 만들 수 있어요.',
        '여러 기기를 동시에, 전체 화면, 항상 맨 위에 표시, 11개 언어를 지원해요. 모든 것이 Mac에만 머물러요.',
      ],
      zh: [
        'PeekGlass 登陆 Mac App Store：用数据线连接 iPhone 或 iPad，它的屏幕和声音就会出现在你的 Mac 上——无需在设备上安装 App，无需 Wi-Fi，无需账户。',
        '为每款机型提供逼真的边框，可选八种外观、自定颜色或不使用边框，并以 50%、75%、像素对像素或实际尺寸显示。',
        '截屏和录制与窗口所见完全一致，也可放在你选择的颜色、渐变或图片上，并设置留白、阴影和宽高比。',
        '同时连接多台设备、全屏幕、始终置顶，支持十一种语言。一切都留在你的 Mac 上。',
      ],
      ru: [
        'PeekGlass появляется в Mac App Store: подключи iPhone или iPad кабелем — и его экран и звук появятся на твоём Mac. Без приложения на устройстве, без Wi-Fi и без учётной записи.',
        'Реалистичная рамка для каждой модели: восемь отделок, свой цвет или вовсе без рамки — в масштабе 50 %, 75 %, пиксель в пиксель или в реальную величину.',
        'Снимки экрана и записи — точно такие, как в окне, или на цвете, градиенте или изображении на твой выбор, с полями, тенью и соотношением сторон.',
        'Несколько устройств одновременно, полноэкранный режим, «Поверх всех окон» и одиннадцать языков. Всё остаётся на твоём Mac.',
      ],
    },
  },
];
