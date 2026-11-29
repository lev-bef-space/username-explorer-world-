'use strict';

const MAPILLARY_API = 'https://graph.mapillary.com';
const ROUNDS_TOTAL = 5;
const MAX_ROUND_SCORE = 5000;
const SCORE_KM_SCALE = 14916;

const LS = {
  token: 'ew_token',
  lang: 'ew_lang',
  device: 'ew_device',
  onboarded: 'ew_onboarded_v3',
};

const LANGS = [
  { code: 'en', name: 'English', flag: '<svg viewBox="0 0 24 16"><rect width="24" height="16" fill="#012169"/><path d="M0 0L24 16M24 0L0 16" stroke="#fff" stroke-width="3.4"/><path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" stroke-width="1.6"/><rect x="10" width="4" height="16" fill="#fff"/><rect y="6" width="24" height="4" fill="#fff"/><rect x="10.9" width="2.2" height="16" fill="#C8102E"/><rect y="6.9" width="24" height="2.2" fill="#C8102E"/></svg>' },
  { code: 'ru', name: 'Русский', flag: '<svg viewBox="0 0 24 16"><rect width="24" height="16" fill="#fff"/><rect y="5.33" width="24" height="5.34" fill="#0039A6"/><rect y="10.67" width="24" height="5.33" fill="#D52B1E"/></svg>' },
  { code: 'uk', name: 'Українська', flag: '<svg viewBox="0 0 24 16"><rect width="24" height="8" fill="#005BBB"/><rect y="8" width="24" height="8" fill="#FFD500"/></svg>' },
  { code: 'de', name: 'Deutsch', flag: '<svg viewBox="0 0 24 16"><rect width="24" height="16" fill="#000"/><rect y="5.33" width="24" height="5.34" fill="#DD0000"/><rect y="10.67" width="24" height="5.33" fill="#FFCE00"/></svg>' },
  { code: 'es', name: 'Español', flag: '<svg viewBox="0 0 24 16"><rect width="24" height="16" fill="#AA151B"/><rect y="4" width="24" height="8" fill="#F1BF00"/></svg>' },
  { code: 'fr', name: 'Français', flag: '<svg viewBox="0 0 24 16"><rect width="8" height="16" fill="#002395"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#ED2939"/></svg>' },
];

const I18N = {
  en: {
    chooseLang: 'Choose language',
    next: 'Next',
    privacyTitle: 'Privacy policy',
    privacyBody: '<p>Explorer World needs no registration and has no accounts.</p><ul><li>We do not collect or store personal data: no analytics, no cookies, no trackers.</li><li>The Mapillary token you paste is saved only in your browser on your device.</li><li>To show panoramas and maps, the app requests third-party services: Mapillary (panoramas), CARTO / OpenStreetMap (map tiles), GitHub Pages (hosting). They only see standard technical data such as your IP address.</li><li>Game results are not sent anywhere — everything is computed locally.</li></ul>',
    chooseDevice: 'Choose your device',
    deviceHint: 'We will tune the interface to fit your screen.',
    phone: 'Phone',
    desktop: 'Computer',
    tokenLead: 'You are dropped at a random spot on Earth with a 360° panorama and have to guess where you are on the globe.',
    mapillaryLead: 'Panoramas come from the open service <b>Mapillary</b> (free). You only need a free token — it takes a minute:',
    step1: 'Log in or create a free account on mapillary.com',
    linkRegister: 'Sign up',
    step2: 'While logged in, open <b>For developers</b> and create a token',
    linkDevelopers: 'Developer dashboard',
    step3: 'Paste the token here — it stays only in your browser',
    tokenTrouble: 'Doesn\'t work?',
    linkHelp: 'Step-by-step help on the Mapillary forum',
    tokenPlaceholder: 'Mapillary access token (MLY|…)',
    tokenBtn: 'Start playing',
    tokenCheck: 'Checking the token…',
    tokenBad: 'Token rejected. Double-check it and try again.',
    tokenBadSaved: 'The saved token no longer works. Paste a new one.',
    tok1Title: "Connect in 1 minute",
    tok1Text: "Step 1 — create a free <b>Mapillary</b> account (or log in). It hosts the street photos.",
    tok1Btn: "Open Mapillary — Sign up / Log in",
    tok1Hint: "The site opens in a new tab. Log in there, then come back here.",
    tok1Done: "✓ I'm logged in — continue",
    tok2Title: "Get your free key",
    tok2Text: "Step 2 — open the developer dashboard, press <b>«Create token»</b> and copy the token.",
    tok2Btn: "Open developer dashboard",
    tok2Hint: "Paste the copied token below (it starts with MLY|).",
    introAgain: "Language, device & privacy settings",
    tokenFine: 'Everything runs locally in your browser. The token is stored only on your device.',
    gameLead: '5 rounds, up to 25 000 points. Look around the panorama, find clues — signs, cars, nature — and drop a marker on the map. The closer you are, the more points you get.',
    controls: '<b>Hold the mouse</b> to look around, <b>scroll</b> to zoom, <b>arrows on the road</b> to walk.',
    region: 'Region',
    world: 'World',
    europe: 'Europe',
    asia: 'Asia',
    americas: 'Americas',
    africa: 'Africa',
    oceania: 'Oceania',
    start: 'Start game',
    changeToken: 'Change token',
    restart: 'Restart',
    guess: 'Guess',
    mapHint: 'Click the map to drop a marker',
    round: 'Round {n}/{t}',
    points: '{s} pts',
    result: 'Round {n}/{t}: <span class="dist">{d}</span> to the target — <span class="pts">+{p}</span> pts',
    nextRound: 'Next round →',
    toResults: 'Results →',
    loadingLoc: 'Finding a location…',
    loadingPano: 'Opening the panorama…',
    failLoad: 'Could not load a location. Check your connection and try again.',
    tblRound: 'Round',
    tblMiss: 'Miss',
    tblPts: 'Points',
    ft1: 'GeoGuessr pro level!',
    ft2: 'Great job!',
    ft3: 'Not bad — a true explorer!',
    ft4: 'Room to grow!',
    ft5: 'At least you hit the right continent… almost',
    heroTag: 'Explore the whole planet from your screen — guess where in the world you are.',
    tablet: 'Tablet',
    tv: 'TV',
    again: 'Play again',
  },
  ru: {
    chooseLang: 'Выберите язык',
    next: 'Далее',
    privacyTitle: 'Политика конфиденциальности',
    privacyBody: '<p>Explorer World не требует регистрации и не содержит аккаунтов.</p><ul><li>Мы не собираем и не храним персональные данные: на сайте нет аналитики, cookies и трекеров.</li><li>Токен Mapillary, который ты вставляешь, сохраняется только в твоём браузере на твоём устройстве.</li><li>Для показа панорам и карт приложение обращается к сторонним сервисам: Mapillary (панорамы), CARTO / OpenStreetMap (тайлы карты), GitHub Pages (хостинг). Они видят лишь стандартные технические данные, например IP-адрес.</li><li>Результаты игры никуда не отправляются — всё считается локально.</li></ul>',
    chooseDevice: 'Выберите устройство',
    deviceHint: 'Мы подстроим интерфейс под твой экран.',
    phone: 'Телефон',
    desktop: 'Компьютер',
    tokenLead: 'Ты оказываешься в случайной точке планеты с панорамой 360° и должен угадать, где ты, поставив метку на глобусе.',
    mapillaryLead: 'Панорамы предоставляет открытый сервис <b>Mapillary</b> (бесплатно). Нужен только бесплатный токен — это минута:',
    step1: 'Войди на mapillary.com или создай бесплатный аккаунт',
    linkRegister: 'Регистрация',
    step2: 'Не выходя из аккаунта, открой <b>For developers</b> и создай токен',
    linkDevelopers: 'Кабинет разработчика',
    step3: 'Вставь токен сюда — он останется только в твоём браузере',
    tokenTrouble: 'Не получается?',
    linkHelp: 'Пошаговая помощь на форуме Mapillary',
    tokenPlaceholder: 'Токен Mapillary (MLY|…)',
    tokenBtn: 'Начать играть',
    tokenCheck: 'Проверяем токен…',
    tokenBad: 'Токен не подошёл. Проверь его и попробуй снова.',
    tokenBadSaved: 'Сохранённый токен больше не работает. Вставь новый.',
    tok1Title: "Подключение за 1 минуту",
    tok1Text: "Шаг 1 — заведи бесплатный аккаунт <b>Mapillary</b> (или войди). Там хранятся уличные фото.",
    tok1Btn: "Открыть Mapillary — вход / регистрация",
    tok1Hint: "Сайт откроется в новой вкладке. Войди там — и вернись сюда.",
    tok1Done: "✓ Я вошёл — продолжить",
    tok2Title: "Получи бесплатный ключ",
    tok2Text: "Шаг 2 — открой кабинет разработчика, нажми <b>«Create token»</b> и скопируй токен.",
    tok2Btn: "Открыть кабинет разработчика",
    tok2Hint: "Вставь скопированный токен ниже (он начинается с MLY|).",
    introAgain: "Язык, устройство и приватность",
    tokenFine: 'Всё считается локально в твоём браузере. Токен хранится только на твоём устройстве.',
    gameLead: '5 раундов, до 25 000 очков. Осмотрись на панораме, найди подсказки — вывески, машины, природу — и поставь метку на карте. Чем ближе, тем больше очков.',
    controls: '<b>Зажми мышь</b> — осмотреться, <b>колесо</b> — приблизить, <b>стрелки на дороге</b> — идти дальше.',
    region: 'Регион',
    world: 'Весь мир',
    europe: 'Европа',
    asia: 'Азия',
    americas: 'Америки',
    africa: 'Африка',
    oceania: 'Океания',
    start: 'Начать игру',
    changeToken: 'Сменить токен',
    restart: 'Заново',
    guess: 'Угадать',
    mapHint: 'Клик по карте — поставить метку',
    round: 'Раунд {n}/{t}',
    points: '{s} очков',
    result: 'Раунд {n}/{t}: <span class="dist">{d}</span> до точки — <span class="pts">+{p}</span> очков',
    nextRound: 'Следующий раунд →',
    toResults: 'Итоги игры →',
    loadingLoc: 'Загружаем локацию…',
    loadingPano: 'Открываем панораму…',
    failLoad: 'Не удалось загрузить локацию. Проверь интернет и попробуй ещё раз.',
    tblRound: 'Раунд',
    tblMiss: 'Ошибка',
    tblPts: 'Очки',
    ft1: 'Уровень GeoGuessr-профи!',
    ft2: 'Отличный результат!',
    ft3: 'Неплохо, ты настоящий исследователь!',
    ft4: 'Есть куда расти!',
    ft5: 'Ну ты хотя бы попал на нужный континент… почти',
    heroTag: 'Исследуй всю планету со своего экрана — угадывай, где ты на Земле.',
    tablet: 'Планшет',
    tv: 'Телевизор',
    again: 'Играть снова',
  },
  uk: {
    chooseLang: 'Оберіть мову',
    next: 'Далі',
    privacyTitle: 'Політика конфіденційності',
    privacyBody: '<p>Explorer World не потребує реєстрації та не містить акаунтів.</p><ul><li>Ми не збираємо і не зберігаємо персональні дані: на сайті немає аналітики, cookies і трекерів.</li><li>Токен Mapillary, який ти вставляєш, зберігається лише у твоєму браузері на твоєму пристрої.</li><li>Для показу панорам і карт застосунок звертається до сторонніх сервісів: Mapillary (панорами), CARTO / OpenStreetMap (тайли карти), GitHub Pages (хостинг). Вони бачать лише стандартні технічні дані, наприклад IP-адресу.</li><li>Результати гри нікуди не надсилаються — усе рахується локально.</li></ul>',
    chooseDevice: 'Оберіть пристрій',
    deviceHint: 'Ми підлаштуємо інтерфейс під твій екран.',
    phone: 'Телефон',
    desktop: 'Комп\'ютер',
    tokenLead: 'Ти опиняєшся у випадковій точці планети з панорамою 360° і маєш вгадати, де ти, поставивши позначку на глобусі.',
    mapillaryLead: 'Панорами надає відкритий сервіс <b>Mapillary</b> (безкоштовно). Потрібен лише безкоштовний токен — це хвилина:',
    step1: 'Увійди на mapillary.com або створи безкоштовний акаунт',
    linkRegister: 'Реєстрація',
    step2: 'Не виходячи з акаунта, відкрий <b>For developers</b> і створи токен',
    linkDevelopers: 'Кабінет розробника',
    step3: 'Встав токен сюди — він залишиться лише у твоєму браузері',
    tokenTrouble: 'Не виходить?',
    linkHelp: 'Покрокова допомога на форумі Mapillary',
    tokenPlaceholder: 'Токен Mapillary (MLY|…)',
    tokenBtn: 'Почати грати',
    tokenCheck: 'Перевіряємо токен…',
    tokenBad: 'Токен не підійшов. Перевір його і спробуй ще раз.',
    tokenBadSaved: 'Збережений токен більше не працює. Встав новий.',
    tok1Title: "Підключення за 1 хвилину",
    tok1Text: "Крок 1 — створи безкоштовний акаунт <b>Mapillary</b> (або увійди). Там зберігаються вуличні фото.",
    tok1Btn: "Відкрити Mapillary — вхід / реєстрація",
    tok1Hint: "Сайт відкриється в новій вкладці. Увійди там — і повернися сюди.",
    tok1Done: "✓ Я увійшов — продовжити",
    tok2Title: "Отримай безкоштовний ключ",
    tok2Text: "Крок 2 — відкрий кабінет розробника, натисни <b>«Create token»</b> і скопіюй токен.",
    tok2Btn: "Відкрити кабінет розробника",
    tok2Hint: "Встав скопійований токен нижче (він починається з MLY|).",
    introAgain: "Мова, пристрій і приватність",
    tokenFine: 'Усе рахується локально у твоєму браузері. Токен зберігається лише на твоєму пристрої.',
    gameLead: '5 раундів, до 25 000 очок. Озирнись на панорамі, знайди підказки — вивіски, машини, природу — і постав позначку на карті. Чим ближче, тим більше очок.',
    controls: '<b>Затисни мишу</b> — озирнутися, <b>колесо</b> — наблизити, <b>стрілки на дорозі</b> — йти далі.',
    region: 'Регіон',
    world: 'Увесь світ',
    europe: 'Європа',
    asia: 'Азія',
    americas: 'Америки',
    africa: 'Африка',
    oceania: 'Океанія',
    start: 'Почати гру',
    changeToken: 'Змінити токен',
    restart: 'Заново',
    guess: 'Вгадати',
    mapHint: 'Клік по карті — поставити позначку',
    round: 'Раунд {n}/{t}',
    points: '{s} очок',
    result: 'Раунд {n}/{t}: <span class="dist">{d}</span> до точки — <span class="pts">+{p}</span> очок',
    nextRound: 'Наступний раунд →',
    toResults: 'Підсумки гри →',
    loadingLoc: 'Шукаємо локацію…',
    loadingPano: 'Відкриваємо панораму…',
    failLoad: 'Не вдалося завантажити локацію. Перевір інтернет і спробуй ще раз.',
    tblRound: 'Раунд',
    tblMiss: 'Промах',
    tblPts: 'Очки',
    ft1: 'Рівень GeoGuessr-профі!',
    ft2: 'Чудовий результат!',
    ft3: 'Непогано, ти справжній дослідник!',
    ft4: 'Є куди рости!',
    ft5: 'Ну ти хоч потрапив на потрібний континент… майже',
    heroTag: 'Досліджуй усю планету зі свого екрана — вгадуй, де ти на Землі.',
    tablet: 'Планшет',
    tv: 'Телевізор',
    again: 'Грати ще',
  },
  de: {
    chooseLang: 'Sprache wählen',
    next: 'Weiter',
    privacyTitle: 'Datenschutzerklärung',
    privacyBody: '<p>Explorer World braucht keine Registrierung und hat keine Konten.</p><ul><li>Wir sammeln und speichern keine persönlichen Daten: keine Analyse, keine Cookies, keine Tracker.</li><li>Der Mapillary-Token wird nur im Browser auf deinem Gerät gespeichert.</li><li>Für Panoramen und Karten fragt die App externe Dienste an: Mapillary (Panoramen), CARTO / OpenStreetMap (Kartenkacheln), GitHub Pages (Hosting). Diese sehen nur technische Standarddaten wie deine IP-Adresse.</li><li>Spielergebnisse werden nirgendwohin gesendet — alles wird lokal berechnet.</li></ul>',
    chooseDevice: 'Wähle dein Gerät',
    deviceHint: 'Wir passen die Oberfläche an deinen Bildschirm an.',
    phone: 'Handy',
    desktop: 'Computer',
    tokenLead: 'Du wirst an einen zufälligen Ort der Erde mit einem 360°-Panorama versetzt und musst erraten, wo du bist.',
    mapillaryLead: 'Die Panoramen stammen vom offenen Dienst <b>Mapillary</b> (kostenlos). Du brauchst nur einen kostenlosen Token — eine Minute:',
    step1: 'Melde dich auf mapillary.com an oder erstelle ein kostenloses Konto',
    linkRegister: 'Registrieren',
    step2: 'Angemeldet: Öffne <b>For developers</b> und erstelle einen Token',
    linkDevelopers: 'Entwickler-Dashboard',
    step3: 'Füge den Token hier ein — er bleibt nur in deinem Browser',
    tokenTrouble: 'Klappt nicht?',
    linkHelp: 'Schritt-für-Schritt-Hilfe im Mapillary-Forum',
    tokenPlaceholder: 'Mapillary-Token (MLY|…)',
    tokenBtn: 'Spielen',
    tokenCheck: 'Token wird geprüft…',
    tokenBad: 'Token abgelehnt. Überprüfe ihn und versuche es erneut.',
    tokenBadSaved: 'Der gespeicherte Token funktioniert nicht mehr. Füge einen neuen ein.',
    tok1Title: "In 1 Minute verbunden",
    tok1Text: "Schritt 1 — lege ein kostenloses <b>Mapillary</b>-Konto an (oder melde dich an). Dort sind die Straßenfotos gespeichert.",
    tok1Btn: "Mapillary öffnen — Anmelden / Registrieren",
    tok1Hint: "Die Seite öffnet sich in einem neuen Tab. Melde dich dort an und komm hierher zurück.",
    tok1Done: "✓ Ich bin angemeldet — weiter",
    tok2Title: "Hol dir den kostenlosen Schlüssel",
    tok2Text: "Schritt 2 — öffne das Entwickler-Dashboard, klicke <b>„Create token“</b> und kopiere den Token.",
    tok2Btn: "Entwickler-Dashboard öffnen",
    tok2Hint: "Füge den kopierten Token unten ein (er beginnt mit MLY|).",
    introAgain: "Sprache, Gerät & Datenschutz",
    tokenFine: 'Alles läuft lokal in deinem Browser. Der Token wird nur auf deinem Gerät gespeichert.',
    gameLead: '5 Runden, bis zu 25 000 Punkte. Sieh dich im Panorama um, finde Hinweise — Schilder, Autos, Natur — und setze eine Markierung auf der Karte. Je näher, desto mehr Punkte.',
    controls: '<b>Maus halten</b> — umsehen, <b>Mausrad</b> — zoomen, <b>Pfeile auf der Straße</b> — weitergehen.',
    region: 'Region',
    world: 'Weltweit',
    europe: 'Europa',
    asia: 'Asien',
    americas: 'Amerika',
    africa: 'Afrika',
    oceania: 'Ozeanien',
    start: 'Spiel starten',
    changeToken: 'Token ändern',
    restart: 'Neustart',
    guess: 'Tippen',
    mapHint: 'Klicke auf die Karte, um eine Markierung zu setzen',
    round: 'Runde {n}/{t}',
    points: '{s} Pkt.',
    result: 'Runde {n}/{t}: <span class="dist">{d}</span> bis zum Ziel — <span class="pts">+{p}</span> Punkte',
    nextRound: 'Nächste Runde →',
    toResults: 'Ergebnisse →',
    loadingLoc: 'Ort wird gesucht…',
    loadingPano: 'Panorama wird geöffnet…',
    failLoad: 'Ort konnte nicht geladen werden. Prüfe deine Verbindung und versuche es erneut.',
    tblRound: 'Runde',
    tblMiss: 'Abweichung',
    tblPts: 'Punkte',
    ft1: 'Profi-Niveau!',
    ft2: 'Sehr gut!',
    ft3: 'Nicht schlecht — ein echter Entdecker!',
    ft4: 'Da geht noch mehr!',
    ft5: 'Immerhin fast den richtigen Kontinent getroffen',
    heroTag: 'Erkunde den ganzen Planeten vom Bildschirm — errate, wo auf der Welt du bist.',
    tablet: 'Tablet',
    tv: 'Fernseher',
    again: 'Nochmal spielen',
  },
  es: {
    chooseLang: 'Elige el idioma',
    next: 'Siguiente',
    privacyTitle: 'Política de privacidad',
    privacyBody: '<p>Explorer World no requiere registro ni cuentas.</p><ul><li>No recogemos ni almacenamos datos personales: sin analítica, cookies ni rastreadores.</li><li>El token de Mapillary que pegas se guarda solo en tu navegador, en tu dispositivo.</li><li>Para mostrar panorámicas y mapas, la app consulta a servicios externos: Mapillary (panorámicas), CARTO / OpenStreetMap (teselas del mapa), GitHub Pages (alojamiento). Solo ven datos técnicos estándar, como tu dirección IP.</li><li>Los resultados del juego no se envían a ninguna parte: todo se calcula localmente.</li></ul>',
    chooseDevice: 'Elige tu dispositivo',
    deviceHint: 'Adaptaremos la interfaz a tu pantalla.',
    phone: 'Teléfono',
    desktop: 'Ordenador',
    tokenLead: 'Te dejamos en un punto aleatorio del planeta con una panorámica de 360° y tienes que adivinar dónde estás en el globo.',
    mapillaryLead: 'Las panorámicas las ofrece el servicio abierto <b>Mapillary</b> (gratis). Solo necesitas un token gratuito — un minuto:',
    step1: 'Inicia sesión en mapillary.com o crea una cuenta gratuita',
    linkRegister: 'Registro',
    step2: 'Con la sesión iniciada, abre <b>For developers</b> y crea un token',
    linkDevelopers: 'Panel de desarrollador',
    step3: 'Pega el token aquí — se queda solo en tu navegador',
    tokenTrouble: '¿No funciona?',
    linkHelp: 'Ayuda paso a paso en el foro de Mapillary',
    tokenPlaceholder: 'Token de Mapillary (MLY|…)',
    tokenBtn: 'Jugar',
    tokenCheck: 'Comprobando el token…',
    tokenBad: 'Token rechazado. Revísalo e inténtalo de nuevo.',
    tokenBadSaved: 'El token guardado ya no funciona. Pega uno nuevo.',
    tok1Title: "Conéctate en 1 minuto",
    tok1Text: "Paso 1 — crea una cuenta gratuita de <b>Mapillary</b> (o inicia sesión). Allí están las fotos de calles.",
    tok1Btn: "Abrir Mapillary — entrar / registrarse",
    tok1Hint: "El sitio se abre en una pestaña nueva. Inicia sesión allí y vuelve aquí.",
    tok1Done: "✓ Ya inicié sesión — continuar",
    tok2Title: "Consigue tu clave gratuita",
    tok2Text: "Paso 2 — abre el panel de desarrolladores, pulsa <b>«Create token»</b> y copia el token.",
    tok2Btn: "Abrir panel de desarrolladores",
    tok2Hint: "Pega el token copiado abajo (empieza por MLY|).",
    introAgain: "Idioma, dispositivo y privacidad",
    tokenFine: 'Todo funciona localmente en tu navegador. El token se guarda solo en tu dispositivo.',
    gameLead: '5 rondas, hasta 25 000 puntos. Mira la panorámica, busca pistas — carteles, coches, naturaleza — y pon una marca en el mapa. Cuanto más cerca, más puntos.',
    controls: '<b>Mantén el ratón</b> para mirar, <b>rueda</b> para acercar, <b>flechas en la carretera</b> para avanzar.',
    region: 'Región',
    world: 'Todo el mundo',
    europe: 'Europa',
    asia: 'Asia',
    americas: 'América',
    africa: 'África',
    oceania: 'Oceanía',
    start: 'Empezar',
    changeToken: 'Cambiar token',
    restart: 'Reiniciar',
    guess: 'Adivinar',
    mapHint: 'Haz clic en el mapa para poner la marca',
    round: 'Ronda {n}/{t}',
    points: '{s} pts',
    result: 'Ronda {n}/{t}: <span class="dist">{d}</span> hasta el objetivo — <span class="pts">+{p}</span> pts',
    nextRound: 'Siguiente ronda →',
    toResults: 'Resultados →',
    loadingLoc: 'Buscando ubicación…',
    loadingPano: 'Abriendo la panorámica…',
    failLoad: 'No se pudo cargar la ubicación. Comprueba tu conexión y prueba otra vez.',
    tblRound: 'Ronda',
    tblMiss: 'Error',
    tblPts: 'Puntos',
    ft1: '¡Nivel profesional!',
    ft2: '¡Muy bien!',
    ft3: '¡Nada mal, todo un explorador!',
    ft4: '¡Se puede mejorar!',
    ft5: 'Al menos casi acertaste el continente…',
    heroTag: 'Explora el planeta entero desde tu pantalla — adivina dónde estás.',
    tablet: 'Tableta',
    tv: 'TV',
    again: 'Jugar otra vez',
  },
  fr: {
    chooseLang: 'Choisis la langue',
    next: 'Suivant',
    privacyTitle: 'Politique de confidentialité',
    privacyBody: '<p>Explorer World ne demande aucune inscription et n\'a pas de comptes.</p><ul><li>Nous ne collectons ni ne stockons de données personnelles : pas d\'analytique, pas de cookies, pas de traceurs.</li><li>Le jeton Mapillary que tu colles n\'est enregistré que dans ton navigateur, sur ton appareil.</li><li>Pour afficher les panoramas et les cartes, l\'application interroge des services tiers : Mapillary (panoramas), CARTO / OpenStreetMap (tuiles de carte), GitHub Pages (hébergement). Ils ne voient que des données techniques standard, comme ton adresse IP.</li><li>Les résultats du jeu ne sont envoyés nulle part — tout est calculé localement.</li></ul>',
    chooseDevice: 'Choisis ton appareil',
    deviceHint: 'Nous adaptons l\'interface à ton écran.',
    phone: 'Téléphone',
    desktop: 'Ordinateur',
    tokenLead: 'Tu es déposé à un endroit aléatoire de la planète avec une panorama à 360° et tu dois deviner où tu es sur le globe.',
    mapillaryLead: 'Les panoramas viennent du service ouvert <b>Mapillary</b> (gratuit). Il te faut juste un jeton gratuit — une minute :',
    step1: 'Connecte-toi sur mapillary.com ou crée un compte gratuit',
    linkRegister: 'Inscription',
    step2: 'Une fois connecté, ouvre <b>For developers</b> et crée un jeton',
    linkDevelopers: 'Espace développeur',
    step3: 'Colle le jeton ici — il reste dans ton navigateur',
    tokenTrouble: 'Ça ne marche pas ?',
    linkHelp: 'Aide pas à pas sur le forum Mapillary',
    tokenPlaceholder: 'Jeton Mapillary (MLY|…)',
    tokenBtn: 'Jouer',
    tokenCheck: 'Vérification du jeton…',
    tokenBad: 'Jeton refusé. Vérifie-le et réessaie.',
    tokenBadSaved: 'Le jeton enregistré ne fonctionne plus. Colle-en un nouveau.',
    tok1Title: "Connecte-toi en 1 minute",
    tok1Text: "Étape 1 — crée un compte <b>Mapillary</b> gratuit (ou connecte-toi). Les photos de rues y sont stockées.",
    tok1Btn: "Ouvrir Mapillary — connexion / inscription",
    tok1Hint: "Le site s'ouvre dans un nouvel onglet. Connecte-toi là-bas, puis reviens ici.",
    tok1Done: "✓ Je suis connecté — continuer",
    tok2Title: "Récupère ta clé gratuite",
    tok2Text: "Étape 2 — ouvre le tableau de bord développeur, clique <b>«Create token»</b> et copie le token.",
    tok2Btn: "Ouvrir le tableau de bord",
    tok2Hint: "Colle le token copié ci-dessous (il commence par MLY|).",
    introAgain: "Langue, appareil et confidentialité",
    tokenFine: 'Tout est calculé localement dans ton navigateur. Le jeton n\'est stocké que sur ton appareil.',
    gameLead: '5 manches, jusqu\'à 25 000 points. Regarde le panorama, cherche des indices — enseignes, voitures, nature — et place un marqueur sur la carte. Plus tu es proche, plus tu gagnes de points.',
    controls: '<b>Maintiens la souris</b> pour regarder, <b>molette</b> pour zoomer, <b>flèches sur la route</b> pour avancer.',
    region: 'Région',
    world: 'Monde entier',
    europe: 'Europe',
    asia: 'Asie',
    americas: 'Amériques',
    africa: 'Afrique',
    oceania: 'Océanie',
    start: 'Commencer',
    changeToken: 'Changer de jeton',
    restart: 'Recommencer',
    guess: 'Deviner',
    mapHint: 'Clique sur la carte pour placer le marqueur',
    round: 'Manche {n}/{t}',
    points: '{s} pts',
    result: 'Manche {n}/{t} : <span class="dist">{d}</span> de la cible — <span class="pts">+{p}</span> pts',
    nextRound: 'Manche suivante →',
    toResults: 'Résultats →',
    loadingLoc: 'Recherche d\'un lieu…',
    loadingPano: 'Ouverture du panorama…',
    failLoad: 'Impossible de charger un lieu. Vérifie ta connexion et réessaie.',
    tblRound: 'Manche',
    tblMiss: 'Écart',
    tblPts: 'Points',
    ft1: 'Niveau pro !',
    ft2: 'Excellent !',
    ft3: 'Pas mal — un vrai explorateur !',
    ft4: 'On peut encore progresser !',
    ft5: 'Au moins tu as visé le bon continent… presque',
    heroTag: 'Explore la planète entière depuis ton écran — devine où tu es.',
    tablet: 'Tablette',
    tv: 'TV',
    again: 'Rejouer',
  },
};
const CITIES = [
  { n: 'Лондон', la: 51.51, lo: -0.13, r: 'europe' },
  { n: 'Париж', la: 48.85, lo: 2.35, r: 'europe' },
  { n: 'Берлин', la: 52.52, lo: 13.40, r: 'europe' },
  { n: 'Мадрид', la: 40.42, lo: -3.70, r: 'europe' },
  { n: 'Рим', la: 41.90, lo: 12.50, r: 'europe' },
  { n: 'Амстердам', la: 52.37, lo: 4.90, r: 'europe' },
  { n: 'Вена', la: 48.21, lo: 16.37, r: 'europe' },
  { n: 'Прага', la: 50.08, lo: 14.44, r: 'europe' },
  { n: 'Варшава', la: 52.23, lo: 21.01, r: 'europe' },
  { n: 'Будапешт', la: 47.50, lo: 19.04, r: 'europe' },
  { n: 'Стокгольм', la: 59.33, lo: 18.07, r: 'europe' },
  { n: 'Осло', la: 59.91, lo: 10.75, r: 'europe' },
  { n: 'Копенгаген', la: 55.68, lo: 12.57, r: 'europe' },
  { n: 'Хельсинки', la: 60.17, lo: 24.94, r: 'europe' },
  { n: 'Дублин', la: 53.35, lo: -6.26, r: 'europe' },
  { n: 'Лиссабон', la: 38.72, lo: -9.14, r: 'europe' },
  { n: 'Афины', la: 37.98, lo: 23.73, r: 'europe' },
  { n: 'Цюрих', la: 47.37, lo: 8.55, r: 'europe' },
  { n: 'Мюнхен', la: 48.14, lo: 11.58, r: 'europe' },
  { n: 'Милан', la: 45.46, lo: 9.19, r: 'europe' },
  { n: 'Барселона', la: 41.39, lo: 2.17, r: 'europe' },
  { n: 'Стамбул', la: 41.01, lo: 28.98, r: 'europe' },
  { n: 'Бухарест', la: 44.43, lo: 26.10, r: 'europe' },
  { n: 'София', la: 42.70, lo: 23.32, r: 'europe' },
  { n: 'Белград', la: 44.79, lo: 20.45, r: 'europe' },
  { n: 'Загреб', la: 45.81, lo: 15.98, r: 'europe' },
  { n: 'Таллин', la: 59.44, lo: 24.75, r: 'europe' },
  { n: 'Рига', la: 56.95, lo: 24.11, r: 'europe' },
  { n: 'Вильнюс', la: 54.69, lo: 25.28, r: 'europe' },
  { n: 'Краков', la: 50.06, lo: 19.94, r: 'europe' },
  { n: 'Эдинбург', la: 55.95, lo: -3.19, r: 'europe' },
  { n: 'Манчестер', la: 53.48, lo: -2.24, r: 'europe' },
  { n: 'Брюссель', la: 50.85, lo: 4.35, r: 'europe' },
  { n: 'Гамбург', la: 53.55, lo: 9.99, r: 'europe' },
  { n: 'Неаполь', la: 40.85, lo: 14.27, r: 'europe' },
  { n: 'Порту', la: 41.15, lo: -8.61, r: 'europe' },
  { n: 'Севилья', la: 37.39, lo: -5.99, r: 'europe' },
  { n: 'Рейкьявик', la: 64.15, lo: -21.94, r: 'europe' },
  { n: 'Киев', la: 50.45, lo: 30.52, r: 'europe' },
  { n: 'Минск', la: 53.90, lo: 27.57, r: 'europe' },
  { n: 'Женева', la: 46.20, lo: 6.14, r: 'europe' },
  { n: 'Зальцбург', la: 47.81, lo: 13.05, r: 'europe' },
  { n: 'Венеция', la: 45.44, lo: 12.32, r: 'europe' },
  { n: 'Санторини', la: 36.39, lo: 25.46, r: 'europe' },
  { n: 'Хальштатт', la: 47.56, lo: 13.65, r: 'europe' },
  { n: 'Гейрангер', la: 62.10, lo: 7.09, r: 'europe' },
  { n: 'Москва', la: 55.76, lo: 37.62, r: 'europe' },
  { n: 'Санкт-Петербург', la: 59.94, lo: 30.31, r: 'europe' },
  { n: 'Казань', la: 55.79, lo: 49.11, r: 'europe' },
  { n: 'Сочи', la: 43.60, lo: 39.73, r: 'europe' },
  { n: 'Нижний Новгород', la: 56.33, lo: 44.00, r: 'europe' },
  { n: 'Токио', la: 35.68, lo: 139.69, r: 'asia' },
  { n: 'Осака', la: 34.69, lo: 135.50, r: 'asia' },
  { n: 'Киото', la: 35.01, lo: 135.77, r: 'asia' },
  { n: 'Саппоро', la: 43.06, lo: 141.35, r: 'asia' },
  { n: 'Хиросима', la: 34.39, lo: 132.46, r: 'asia' },
  { n: 'Сеул', la: 37.57, lo: 126.98, r: 'asia' },
  { n: 'Пусан', la: 35.18, lo: 129.08, r: 'asia' },
  { n: 'Пекин', la: 39.90, lo: 116.40, r: 'asia' },
  { n: 'Шанхай', la: 31.23, lo: 121.47, r: 'asia' },
  { n: 'Гонконг', la: 22.32, lo: 114.17, r: 'asia' },
  { n: 'Тайбэй', la: 25.03, lo: 121.57, r: 'asia' },
  { n: 'Бангкок', la: 13.76, lo: 100.50, r: 'asia' },
  { n: 'Чиангмай', la: 18.79, lo: 98.98, r: 'asia' },
  { n: 'Сингапур', la: 1.35, lo: 103.82, r: 'asia' },
  { n: 'Куала-Лумпур', la: 3.14, lo: 101.69, r: 'asia' },
  { n: 'Джакарта', la: -6.21, lo: 106.85, r: 'asia' },
  { n: 'Денпасар', la: -8.65, lo: 115.22, r: 'asia' },
  { n: 'Манила', la: 14.60, lo: 120.98, r: 'asia' },
  { n: 'Мумбаи', la: 19.08, lo: 72.88, r: 'asia' },
  { n: 'Дели', la: 28.61, lo: 77.21, r: 'asia' },
  { n: 'Бангалор', la: 12.97, lo: 77.59, r: 'asia' },
  { n: 'Агра', la: 27.17, lo: 78.04, r: 'asia' },
  { n: 'Катманду', la: 27.72, lo: 85.32, r: 'asia' },
  { n: 'Коломбо', la: 6.93, lo: 79.86, r: 'asia' },
  { n: 'Дубай', la: 25.20, lo: 55.27, r: 'asia' },
  { n: 'Доха', la: 25.29, lo: 51.53, r: 'asia' },
  { n: 'Рияд', la: 24.71, lo: 46.68, r: 'asia' },
  { n: 'Маскат', la: 23.59, lo: 58.41, r: 'asia' },
  { n: 'Тель-Авив', la: 32.08, lo: 34.78, r: 'asia' },
  { n: 'Амман', la: 31.95, lo: 35.93, r: 'asia' },
  { n: 'Петра', la: 30.33, lo: 35.44, r: 'asia' },
  { n: 'Тбилиси', la: 41.72, lo: 44.79, r: 'asia' },
  { n: 'Ереван', la: 40.18, lo: 44.51, r: 'asia' },
  { n: 'Баку', la: 40.41, lo: 49.87, r: 'asia' },
  { n: 'Алматы', la: 43.24, lo: 76.89, r: 'asia' },
  { n: 'Ташкент', la: 41.30, lo: 69.24, r: 'asia' },
  { n: 'Улан-Батор', la: 47.89, lo: 106.91, r: 'asia' },
  { n: 'Новосибирск', la: 55.03, lo: 82.92, r: 'asia' },
  { n: 'Владивосток', la: 43.12, lo: 131.89, r: 'asia' },
  { n: 'Екатеринбург', la: 56.84, lo: 60.61, r: 'asia' },
  { n: 'Лахор', la: 31.55, lo: 74.34, r: 'asia' },
  { n: 'Карачи', la: 24.86, lo: 67.01, r: 'asia' },
  { n: 'Ангкор', la: 13.41, lo: 103.87, r: 'asia' },
  { n: 'Великая стена', la: 40.36, lo: 116.02, r: 'asia' },
  { n: 'Нью-Йорк', la: 40.71, lo: -74.01, r: 'americas' },
  { n: 'Лос-Анджелес', la: 34.05, lo: -118.24, r: 'americas' },
  { n: 'Чикаго', la: 41.88, lo: -87.63, r: 'americas' },
  { n: 'Сан-Франциско', la: 37.77, lo: -122.42, r: 'americas' },
  { n: 'Майами', la: 25.76, lo: -80.19, r: 'americas' },
  { n: 'Сиэтл', la: 47.61, lo: -122.33, r: 'americas' },
  { n: 'Лас-Вегас', la: 36.17, lo: -115.14, r: 'americas' },
  { n: 'Денвер', la: 39.74, lo: -104.99, r: 'americas' },
  { n: 'Остин', la: 30.27, lo: -97.74, r: 'americas' },
  { n: 'Вашингтон', la: 38.91, lo: -77.04, r: 'americas' },
  { n: 'Бостон', la: 42.36, lo: -71.06, r: 'americas' },
  { n: 'Новый Орлеан', la: 29.95, lo: -90.07, r: 'americas' },
  { n: 'Орландо', la: 28.54, lo: -81.38, r: 'americas' },
  { n: 'Финикс', la: 33.45, lo: -112.07, r: 'americas' },
  { n: 'Анкоридж', la: 61.22, lo: -149.90, r: 'americas' },
  { n: 'Гонолулу', la: 21.31, lo: -157.86, r: 'americas' },
  { n: 'Йеллоустоун', la: 44.60, lo: -110.50, r: 'americas' },
  { n: 'Йосемити', la: 37.87, lo: -119.54, r: 'americas' },
  { n: 'Гранд-Каньон', la: 36.10, lo: -112.11, r: 'americas' },
  { n: 'Ниагара', la: 43.08, lo: -79.07, r: 'americas' },
  { n: 'Банф', la: 51.18, lo: -115.57, r: 'americas' },
  { n: 'Торонто', la: 43.65, lo: -79.38, r: 'americas' },
  { n: 'Ванкувер', la: 49.28, lo: -123.12, r: 'americas' },
  { n: 'Монреаль', la: 45.50, lo: -73.57, r: 'americas' },
  { n: 'Мехико', la: 19.43, lo: -99.13, r: 'americas' },
  { n: 'Канкун', la: 21.16, lo: -86.85, r: 'americas' },
  { n: 'Гвадалахара', la: 20.67, lo: -103.35, r: 'americas' },
  { n: 'Гавана', la: 23.11, lo: -82.37, r: 'americas' },
  { n: 'Панама', la: 8.98, lo: -79.52, r: 'americas' },
  { n: 'Сан-Хосе', la: 9.93, lo: -84.08, r: 'americas' },
  { n: 'Богота', la: 4.71, lo: -74.07, r: 'americas' },
  { n: 'Медельин', la: 6.24, lo: -75.58, r: 'americas' },
  { n: 'Лима', la: -12.05, lo: -77.04, r: 'americas' },
  { n: 'Куско', la: -13.53, lo: -71.97, r: 'americas' },
  { n: 'Мачу-Пикчу', la: -13.16, lo: -72.55, r: 'americas' },
  { n: 'Кито', la: -0.18, lo: -78.47, r: 'americas' },
  { n: 'Ла-Пас', la: -16.50, lo: -68.15, r: 'americas' },
  { n: 'Уюни', la: -20.13, lo: -67.49, r: 'americas' },
  { n: 'Сантьяго', la: -33.45, lo: -70.67, r: 'americas' },
  { n: 'Буэнос-Айрес', la: -34.60, lo: -58.38, r: 'americas' },
  { n: 'Монтевидео', la: -34.90, lo: -56.16, r: 'americas' },
  { n: 'Торрес-дель-Пайне', la: -51.00, lo: -73.00, r: 'americas' },
  { n: 'Сан-Паулу', la: -23.55, lo: -46.63, r: 'americas' },
  { n: 'Рио-де-Жанейро', la: -22.91, lo: -43.17, r: 'americas' },
  { n: 'Куритиба', la: -25.43, lo: -49.27, r: 'americas' },
  { n: 'Салвадор', la: -12.97, lo: -38.50, r: 'americas' },
  { n: 'Сан-Хуан', la: 18.47, lo: -66.11, r: 'americas' },
  { n: 'Каир', la: 30.04, lo: 31.24, r: 'africa' },
  { n: 'Гиза', la: 29.98, lo: 31.13, r: 'africa' },
  { n: 'Кейптаун', la: -33.92, lo: 18.42, r: 'africa' },
  { n: 'Йоханнесбург', la: -26.20, lo: 28.05, r: 'africa' },
  { n: 'Дурбан', la: -29.86, lo: 31.02, r: 'africa' },
  { n: 'Найроби', la: -1.29, lo: 36.82, r: 'africa' },
  { n: 'Лагос', la: 6.52, lo: 3.38, r: 'africa' },
  { n: 'Абуджа', la: 9.06, lo: 7.49, r: 'africa' },
  { n: 'Аккра', la: 5.60, lo: -0.19, r: 'africa' },
  { n: 'Марракеш', la: 31.63, lo: -7.99, r: 'africa' },
  { n: 'Касабланка', la: 33.57, lo: -7.59, r: 'africa' },
  { n: 'Тунис', la: 36.81, lo: 10.18, r: 'africa' },
  { n: 'Алжир', la: 36.75, lo: 3.06, r: 'africa' },
  { n: 'Аддис-Абеба', la: 9.01, lo: 38.75, r: 'africa' },
  { n: 'Дар-эс-Салам', la: -6.79, lo: 39.21, r: 'africa' },
  { n: 'Кампала', la: 0.35, lo: 32.58, r: 'africa' },
  { n: 'Кигали', la: -1.94, lo: 30.06, r: 'africa' },
  { n: 'Габороне', la: -24.65, lo: 25.91, r: 'africa' },
  { n: 'Виндхук', la: -22.56, lo: 17.08, r: 'africa' },
  { n: 'Дакар', la: 14.72, lo: -17.47, r: 'africa' },
  { n: 'Порт-Луи', la: -20.16, lo: 57.50, r: 'africa' },
  { n: 'Мапуту', la: -25.97, lo: 32.57, r: 'africa' },
  { n: 'Лусака', la: -15.39, lo: 28.32, r: 'africa' },
  { n: 'Хараре', la: -17.83, lo: 31.05, r: 'africa' },
  { n: 'Антананариву', la: -18.88, lo: 47.51, r: 'africa' },
  { n: 'Сидней', la: -33.87, lo: 151.21, r: 'oceania' },
  { n: 'Мельбурн', la: -37.81, lo: 144.96, r: 'oceania' },
  { n: 'Брисбен', la: -27.47, lo: 153.03, r: 'oceania' },
  { n: 'Перт', la: -31.95, lo: 115.86, r: 'oceania' },
  { n: 'Аделаида', la: -34.93, lo: 138.60, r: 'oceania' },
  { n: 'Хобарт', la: -42.88, lo: 147.33, r: 'oceania' },
  { n: 'Кэрнс', la: -16.92, lo: 145.77, r: 'oceania' },
  { n: 'Дарвин', la: -12.46, lo: 130.84, r: 'oceania' },
  { n: 'Улуру', la: -25.34, lo: 131.03, r: 'oceania' },
  { n: 'Окленд', la: -36.85, lo: 174.76, r: 'oceania' },
  { n: 'Веллингтон', la: -41.29, lo: 174.78, r: 'oceania' },
  { n: 'Крайстчерч', la: -43.53, lo: 172.64, r: 'oceania' },
  { n: 'Куинстаун', la: -45.03, lo: 168.66, r: 'oceania' },
  { n: 'Сува', la: -18.14, lo: 178.44, r: 'oceania' },
  { n: 'Бора-Бора', la: -16.50, lo: -151.74, r: 'oceania' },
];

const $ = (id) => document.getElementById(id);

const state = {
  token: localStorage.getItem(LS.token) || '',
  lang: localStorage.getItem(LS.lang) || 'en',
  device: localStorage.getItem(LS.device) || '',
  region: 'world',
  round: 0,
  total: 0,
  results: [],
  current: null,
  viewer: null,
  phase: 'onboard',
};

let map = null;
let guessMarker = null;
let actualMarker = null;

function t(key) {
  const dict = I18N[state.lang] || I18N.en;
  return dict[key] !== undefined ? dict[key] : I18N.en[key];
}

function fmt(key, vars) {
  return t(key).replace(/\{(\w+)\}/g, (_, k) => vars[k]);
}

function localeTag() {
  return state.lang === 'ru' || state.lang === 'uk' ? 'ru-RU' : 'en-US';
}

function fmtDist(km) {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  if (km < 10) return `${km.toFixed(2)} km`;
  if (km < 100) return `${km.toFixed(1)} km`;
  return `${Math.round(km).toLocaleString(localeTag())} km`;
}

function applyI18n() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
}

function hideAllOverlays() {
  ['langOverlay', 'policyOverlay', 'deviceOverlay', 'tokenOverlay', 'startOverlay', 'finalOverlay', 'loading']
    .forEach((id) => $(id).classList.add('hidden'));
}

function setDeviceClass() {
  document.body.classList.remove('device-mobile', 'device-tablet', 'device-desktop', 'device-tv');
  const cls = state.device === 'phone' ? 'mobile' : state.device;
  document.body.classList.add('device-' + cls);
  if (map) setTimeout(() => map.resize(), 150);
}

function buildLangGrid() {
  const grid = $('langGrid');
  grid.innerHTML = '';
  LANGS.forEach((l) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.innerHTML = '<span class="flag">' + l.flag + '</span>' + l.name;
    btn.dataset.code = l.code;
    if (l.code === state.lang) btn.classList.add('sel');
    btn.addEventListener('click', () => {
      state.lang = l.code;
      applyI18n();
      grid.querySelectorAll('button').forEach((b) => b.classList.toggle('sel', b.dataset.code === l.code));
    });
    grid.appendChild(btn);
  });
}

function setTokStep(n) {
  $('tokStep1').classList.toggle('hidden', n !== 1);
  $('tokStep2').classList.toggle('hidden', n !== 2);
  $('tokDot1').classList.toggle('active', n === 1);
  $('tokDot2').classList.toggle('active', n === 2);
}

function showTokenWizard(step) {
  hideAllOverlays();
  $('tokenOverlay').classList.remove('hidden');
  setTokStep(step || 1);
}

function onboardingDone() {
  localStorage.setItem(LS.onboarded, '1');
  localStorage.setItem(LS.lang, state.lang);
  localStorage.setItem(LS.device, state.device);
  hideAllOverlays();
  if (state.phase === 'playing' || state.phase === 'result') return;
  if (state.phase === 'final') {
    $('finalOverlay').classList.remove('hidden');
    return;
  }
  if (state.token) {
    state.phase = 'start';
    $('startOverlay').classList.remove('hidden');
  } else {
    state.phase = 'onboard';
    showTokenWizard(1);
  }
}

function startOnboarding() {
  buildLangGrid();
  applyI18n();
  hideAllOverlays();
  $('langOverlay').classList.remove('hidden');
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (x) => (x * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function pickCity(region) {
  const pool = region === 'world' ? CITIES : CITIES.filter((c) => c.r === region);
  return pool[Math.floor(Math.random() * pool.length)];
}

function offsetCity(city) {
  const km = 0.3 + Math.random() * 18;
  const brg = Math.random() * Math.PI * 2;
  const dLat = (km * Math.cos(brg)) / 110.574;
  const dLon = (km * Math.sin(brg)) / (111.32 * Math.cos((city.la * Math.PI) / 180));
  return { lat: city.la + dLat, lon: city.lo + dLon };
}

async function fetchImages(minLat, minLon, maxLat, maxLon, panoOnly) {
  const params = new URLSearchParams({
    access_token: state.token,
    fields: 'id,geometry,compass_angle,captured_at,is_pano',
    bbox: `${minLon},${minLat},${maxLon},${maxLat}`,
    limit: '100',
  });
  if (panoOnly) params.set('is_pano', 'true');
  const res = await fetch(`${MAPILLARY_API}/images?${params}`);
  if (res.status === 401) {
    localStorage.removeItem(LS.token);
    throw new Error('bad-token');
  }
  if (!res.ok) throw new Error(`Mapillary API: ${res.status}`);
  const data = await res.json();
  return data.data || [];
}

async function findLocation() {
  for (let attempt = 0; attempt < 12; attempt++) {
    const pt = offsetCity(pickCity(state.region));
    let half = 0.02;
    for (let pass = 0; pass < 5; pass++) {
      const images = await fetchImages(pt.lat - half, pt.lon - half, pt.lat + half, pt.lat + half, pass < 2);
      if (images.length) {
        const f = images[Math.floor(Math.random() * images.length)];
        return { id: f.id, lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0] };
      }
      half *= 3;
    }
  }
  throw new Error('no-location');
}

async function ensureViewer(imageId) {
  if (!state.viewer) {
    state.viewer = new mapillary.Viewer({
      accessToken: state.token,
      container: $('pano'),
      imageId,
      component: { cover: false },
    });
    state.viewer.on('error', (e) => console.warn('Mapillary viewer:', e));
  } else {
    await state.viewer.moveTo(imageId);
  }
}

function initMap() {
  map = new maplibregl.Map({
    container: 'guessMap',
    center: [10, 20],
    zoom: 1.1,
    attributionControl: { compact: true },
    style: {
      version: 8,
      projection: { type: 'globe' },
      sources: {
        carto: {
          type: 'raster',
          tiles: [
            'https://a.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png',
            'https://b.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png',
            'https://c.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png',
          ],
          tileSize: 256,
          attribution: '© OpenStreetMap contributors © CARTO · Panoramas © Mapillary',
        },
      },
      layers: [
        { id: 'bg', type: 'background', paint: { 'background-color': '#0b1026' } },
        { id: 'carto', type: 'raster', source: 'carto' },
      ],
    },
  });
  map.on('load', () => {
    map.addSource('route', {
      type: 'geojson',
      data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [] } },
    });
    map.addLayer({
      id: 'route-line',
      type: 'line',
      source: 'route',
      layout: { visibility: 'none' },
      paint: { 'line-color': '#00e5ff', 'line-width': 2.5, 'line-dasharray': [2, 1.5] },
    });
  });
  map.on('click', (e) => {
    if (state.phase !== 'playing') return;
    setGuess(e.lngLat);
  });
}

function setGuess(lngLat) {
  if (!guessMarker) {
    guessMarker = new maplibregl.Marker({ color: '#e74c3c' })
      .setLngLat(lngLat)
      .addTo(map);
  } else {
    guessMarker.setLngLat(lngLat);
  }
  state.guess = lngLat;
  $('guessBtn').disabled = false;
}

function clearGuess() {
  state.guess = null;
  if (guessMarker) {
    guessMarker.remove();
    guessMarker = null;
  }
  if (actualMarker) {
    actualMarker.remove();
    actualMarker = null;
  }
  $('guessBtn').disabled = true;
  if (map.getSource('route')) {
    map.getSource('route').setData({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [] } });
    map.setLayoutProperty('route-line', 'visibility', 'none');
  }
  map.flyTo({ center: [10, 20], zoom: 1.1, duration: 900 });
}

function updateHud() {
  $('roundPill').textContent = fmt('round', { n: Math.min(state.round + 1, ROUNDS_TOTAL), t: ROUNDS_TOTAL });
  $('scorePill').textContent = fmt('points', { s: state.total.toLocaleString(localeTag()) });
  $('regionPill').textContent = t(state.region);
}

async function startRound(retries = 0) {
  state.phase = 'loading';
  clearGuess();
  updateHud();
  $('loading').classList.remove('hidden');
  $('loadingText').textContent = t('loadingLoc');
  try {
    const loc = await findLocation();
    state.current = loc;
    $('loadingText').textContent = t('loadingPano');
    await ensureViewer(loc.id);
    $('loading').classList.add('hidden');
    state.phase = 'playing';
  } catch (err) {
    if (err.message === 'bad-token') {
      $('loading').classList.add('hidden');
      state.viewer = null;
      state.phase = 'onboard';
      $('tokenError').textContent = t('tokenBadSaved');
      showTokenWizard(2);
      return;
    }
    console.warn(err);
    if (retries < 3) {
      setTimeout(() => startRound(retries + 1), 1200);
    } else {
      $('loading').classList.add('hidden');
      showToast(t('failLoad'));
      state.phase = 'start';
      $('startOverlay').classList.remove('hidden');
    }
  }
}

function doGuess() {
  if (!state.guess || !state.current || state.phase !== 'playing') return;
  state.phase = 'result';

  const gLat = state.guess.lat;
  const gLon = state.guess.lng;
  const d = haversineKm(gLat, gLon, state.current.lat, state.current.lon);
  const pts = Math.max(0, Math.round(MAX_ROUND_SCORE * Math.exp((-10 * d) / SCORE_KM_SCALE)));
  state.total += pts;
  state.results.push({ ...state.current, gLat, gLon, d, pts });
  updateHud();

  actualMarker = new maplibregl.Marker({ color: '#2ecc71' })
    .setLngLat([state.current.lon, state.current.lat])
    .addTo(map);

  const west = Math.min(gLon, state.current.lon);
  const east = Math.max(gLon, state.current.lon);
  const south = Math.min(gLat, state.current.lat);
  const north = Math.max(gLat, state.current.lat);
  map.getSource('route').setData({
    type: 'Feature',
    properties: {},
    geometry: { type: 'LineString', coordinates: [[gLon, gLat], [state.current.lon, state.current.lat]] },
  });
  map.setLayoutProperty('route-line', 'visibility', 'visible');
  map.fitBounds([[west, south], [east, north]], { padding: 70, maxZoom: 9, duration: 900 });

  const last = state.round === ROUNDS_TOTAL - 1;
  $('resultText').innerHTML = fmt('result', {
    n: state.round + 1,
    t: ROUNDS_TOTAL,
    d: fmtDist(d),
    p: pts.toLocaleString(localeTag()),
  });
  $('nextBtn').textContent = last ? t('toResults') : t('nextRound');
  $('resultBanner').classList.remove('hidden');
}

function nextRound() {
  $('resultBanner').classList.add('hidden');
  state.round += 1;
  if (state.round >= ROUNDS_TOTAL) {
    showFinal();
  } else {
    startRound();
  }
}

function showFinal() {
  state.phase = 'final';
  $('guessWrap').classList.add('hidden');

  const wrap = $('finalTable');
  wrap.innerHTML = '<table><tr>' +
    `<th>${t('tblRound')}</th><th>${t('tblMiss')}</th><th>${t('tblPts')}</th></tr>` +
    state.results.map((r, i) =>
      `<tr><td>${i + 1}</td><td>${fmtDist(r.d)}</td><td class="pts">${r.pts.toLocaleString(localeTag())}</td></tr>`
    ).join('') + '</table>';

  $('finalScore').textContent = `${state.total.toLocaleString(localeTag())} / ${(ROUNDS_TOTAL * MAX_ROUND_SCORE).toLocaleString(localeTag())}`;

  const pct = state.total / (ROUNDS_TOTAL * MAX_ROUND_SCORE);
  let title;
  if (pct >= 0.8) title = t('ft1');
  else if (pct >= 0.6) title = t('ft2');
  else if (pct >= 0.4) title = t('ft3');
  else if (pct >= 0.2) title = t('ft4');
  else title = t('ft5');
  $('finalTitle').textContent = title;

  $('finalOverlay').classList.remove('hidden');
}

function resetToStart() {
  $('resultBanner').classList.add('hidden');
  $('finalOverlay').classList.add('hidden');
  $('guessWrap').classList.add('hidden');
  $('hud').classList.add('hidden');
  state.round = 0;
  state.total = 0;
  state.results = [];
  state.current = null;
  state.phase = 'start';
  clearGuess();
  $('startOverlay').classList.remove('hidden');
}

function showToast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 4000);
}

async function validateToken(token) {
  const res = await fetch(`${MAPILLARY_API}/images?access_token=${encodeURIComponent(token)}&fields=id&limit=1`);
  return res.ok;
}

function wireEvents() {
  $('langNext').addEventListener('click', () => {
    localStorage.setItem(LS.lang, state.lang);
    applyI18n();
    $('langOverlay').classList.add('hidden');
    $('policyText').innerHTML = t('privacyBody');
    $('policyOverlay').classList.remove('hidden');
  });

  $('policyNext').addEventListener('click', () => {
    $('policyOverlay').classList.add('hidden');
    $('deviceOverlay').classList.remove('hidden');
  });

  $('devicePhone').addEventListener('click', () => {
    state.device = 'phone';
    setDeviceClass();
    onboardingDone();
  });

  $('deviceTablet').addEventListener('click', () => {
    state.device = 'tablet';
    setDeviceClass();
    onboardingDone();
  });

  $('deviceDesktop').addEventListener('click', () => {
    state.device = 'desktop';
    setDeviceClass();
    onboardingDone();
  });

  $('deviceTV').addEventListener('click', () => {
    state.device = 'tv';
    setDeviceClass();
    onboardingDone();
  });

  $('tokenBtn').addEventListener('click', async () => {
    const token = $('tokenInput').value.trim();
    const errEl = $('tokenError');
    if (!token) {
      errEl.textContent = t('tokenPlaceholder');
      return;
    }
    $('tokenBtn').disabled = true;
    errEl.textContent = t('tokenCheck');
    try {
      const ok = await validateToken(token);
      if (!ok) throw new Error();
      state.token = token;
      localStorage.setItem(LS.token, token);
      errEl.textContent = '';
      $('tokenOverlay').classList.add('hidden');
      state.phase = 'start';
      $('startOverlay').classList.remove('hidden');
    } catch {
      errEl.textContent = t('tokenBad');
    } finally {
      $('tokenBtn').disabled = false;
    }
  });

  $('tokenSignupBtn').addEventListener('click', () => {
    window.open('https://www.mapillary.com/app/signup', '_blank', 'noopener');
  });

  $('tokenLoggedBtn').addEventListener('click', () => setTokStep(2));

  $('tokenDashBtn').addEventListener('click', () => {
    window.open('https://www.mapillary.com/dashboard/developers', '_blank', 'noopener');
  });

  $('startBtn').addEventListener('click', () => {
    state.region = $('regionSelect').value;
    $('startOverlay').classList.add('hidden');
    $('hud').classList.remove('hidden');
    $('guessWrap').classList.remove('hidden');
    startRound();
  });

  $('introAgainBtn').addEventListener('click', startOnboarding);

  $('changeTokenBtn').addEventListener('click', () => {
    $('startOverlay').classList.add('hidden');
    $('tokenInput').value = '';
    $('tokenError').textContent = '';
    showTokenWizard(1);
  });

  $('settingsBtn').addEventListener('click', startOnboarding);

  $('guessBtn').addEventListener('click', doGuess);
  $('nextBtn').addEventListener('click', nextRound);
  $('againBtn').addEventListener('click', resetToStart);
  $('quitBtn').addEventListener('click', resetToStart);
}

async function init() {
  initMap();
  wireEvents();

  const onboarded = localStorage.getItem(LS.onboarded) === '1' && !!state.device;
  if (!onboarded) {
    startOnboarding();
    return;
  }

  setDeviceClass();
  applyI18n();

  if (state.token) {
    try {
      const ok = await validateToken(state.token);
      if (ok) {
        state.phase = 'start';
        $('startOverlay').classList.remove('hidden');
        return;
      }
    } catch {
      localStorage.removeItem(LS.token);
    }
    state.token = '';
    $('tokenError').textContent = t('tokenBadSaved');
  }
  state.phase = 'onboard';
  showTokenWizard(2);
}

init();
