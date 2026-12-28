// SAMOT Launcher — full RU/EN translation, system autodetect, persistent choice
(function () {
  const DICT = {
  " (демо)": " (demo)",
  " (до ": " (until ",
  " (осталось: ": " (remaining: ",
  " · скачано ": " · downloaded ",
  " Файлов: ": " Files: ",
  " дн. назад": " days ago",
  " мин": " min",
  " повреждено/отсутствует. Обновление будет докачано.": " corrupted/missing. The update will be resumed.",
  " файлов…</span>": " files…</span>",
  " — доступно обновление.": " — update available.",
  " — нужна докачка": " — repair needed",
  " ✓ все в порядке": " ✓ all good",
  "(минимум 6 символов)": "(at least 6 characters)",
  ", повреждено/отсутствует: ": ", corrupted/missing: ",
  ". Если это не вы — смените пароль.": ". If this was not you, change your password.",
  ". Начинаем докачку…": ". Starting download…",
  "/с": "/s",
  "0 МБ из 0 МБ": "0 MB of 0 MB",
  "0 МБ/с": "0 MB/s",
  "<button class=\"btn btn-ghost\" data-act=\"cancel\" type=\"button\">Отмена</button>": "<button class=\"btn btn-ghost\" data-act=\"cancel\" type=\"button\">Cancel</button>",
  "<em>Описание пока не добавлено.</em>": "<em>Description not added yet.</em>",
  "<em>Текст не добавлен.</em>": "<em>Text not added.</em>",
  "<p><b>SuperTuxKart</b> — безумный аркадный kart-гонщик, где грибы решают исход заезда, а синяя «звёздка» превращает тебя в неуязвимого призрака.</p><p>Гонись по трассам от ледяных пиков до пустынных каньонов, собирай турбо-грибы, обгоняй друзей в локальном или сетевом мультиплеере. Каждый уикенд — онлайн-чемпионат «Гран-при грибов» с таблицей результатов.</p><p>Собрано добровольцами со всего мира и распространяется бесплатно под GPLv3.</p>": "<p><b>SuperTuxKart</b> — a wild arcade kart racer where mushrooms decide the race and the blue \"star\" turns you into an invincible ghost.</p><p>Race across tracks from icy peaks to desert canyons, collect turbo mushrooms, beat friends in local or online multiplayer. Every weekend — the online \"Mushroom Grand Prix\" championship with a leaderboard.</p><p>Built by volunteers worldwide and distributed free under GPLv3.</p>",
  "<span style=\"color:#9ed9ff\">Проверяю ": "<span style=\"color:#9ed9ff\">Checking ",
  "<span style=\"color:#ffadc0\">Ошибка: ": "<span style=\"color:#ffadc0\">Error: ",
  "? Это необратимо.": "? This is irreversible.",
  "Email или Discord": "Email or Discord",
  "Email не подтверждён. Проверьте почту.": "Email is not confirmed. Check your inbox.",
  "Email не совпадает": "Email does not match",
  "RU · EN · DE · FR · ES · PT · ещё 15": "RU · EN · DE · FR · ES · PT · 15 more",
  "player@example.com · ДЕМО": "player@example.com · DEMO",
  "» из вашего аккаунта? Он исчезнет из левой панели на всех устройствах, но скачанные файлы на этом устройстве останутся.": "\" from your account? It will disappear from the sidebar on all devices, but downloaded files on this device will remain.",
  "» из вашего списка?": "\" from your list?",
  "» с этого устройства? Проект исчезнет из левой панели, но его можно снова скачать из каталога.": "\" from this device? The project will disappear from the sidebar, but you can download it again from the catalog.",
  "Администрация проекта": "Project administration",
  "Аккаунт заблокирован": "Account banned",
  "Аккаунт создан! Подтвердите email по письму, затем войдите.": "Account created! Confirm your email via the message, then sign in.",
  "Аккаунт удалён. Выходим…": "Account deleted. Signing out…",
  "Анонс": "Announcement",
  "Аркадные гонки: бешеный дрифт и грибы": "Arcade racing: crazy drift and mushrooms",
  "В игре — самая интересная тайна мира": "The game holds the world's most interesting mystery",
  "Ваш доступ к лаунчеру и игре ограничен.": "Your access to the launcher and game is restricted.",
  "Введите значение": "Enter a value",
  "Войти": "Sign in",
  "Войти через Google": "Sign in with Google",
  "Восстанавливаем сессию…": "Restoring session…",
  "Вперёд": "Next",
  "Все новости": "All news",
  "Все опубликованные игры и программы. Добавьте проект к себе — и он появится в левой панели.": "All published games and programs. Add a project to yourself — it will appear in the sidebar.",
  "Всё равно закрыть": "Close anyway",
  "Вход": "Sign in",
  "Вход выполнен!": "Signed in!",
  "Вы получили предупреждение от администрации проекта.": "You received a warning from project administration.",
  "Вы получили предупреждение от администрации:": "You received a warning from administration:",
  "Выйти": "Log out",
  "ГБ": "GB",
  "Главная": "Home",
  "Готов к работе": "Ready",
  "Готово! Игра скачана.": "Done! Game downloaded.",
  "Готово! Игра скачана. (демо — файл не создавался)": "Done! Game downloaded. (demo — no file created)",
  "ДЕМО": "DEMO",
  "Данные хранятся в вашей собственной базе Supabase.": "Data is stored in your own Supabase database.",
  "Данные хранятся в вашей собственной базе Supabase.<br />Пароль никогда не покидает её в открытом виде.": "Data is stored in your own Supabase database.<br />Your password never leaves it in plain text.",
  "Дата выхода": "Release date",
  "Действует до": "Valid until",
  "Демо-режим: файлов на диске нет.": "Demo mode: no files on disk.",
  "Добавьте баннер проекту в админке и отметьте «Показывать на Главной».": "Add a banner to the project in the admin panel and check \"Show on Home\".",
  "Добавьте проект в «📦 Каталоге»": "Add a project in the \"📦 Catalog\"",
  "Доступна новая версия лаунчера": "A new launcher version is available",
  "Доступна новая версия лаунчера (": "A new launcher version is available (",
  "Еженедельный онлайн-чемпионат стартует 22 ноября. Формат: 3 заезда по 3 круга, лучшие 8 гонщиков проходят в финал. Награды получают все участники первой десятки.": "The weekly online championship starts November 22. Format: 3 races of 3 laps, top 8 racers reach the final. Prizes go to the top 10 participants.",
  "Если вы считаете, что это ошибка, откройте Настройки → Поддержка → «Заявка на разблокировку» и опишите ситуацию.": "If you think this is a mistake, open Settings → Support → \"Unban request\" and describe the situation.",
  "Загружаем новости…": "Loading news…",
  "Загружаем проекты и новости…": "Loading projects and news…",
  "Загружаем проекты…": "Loading projects…",
  "Загрузка игры пока не настроена. Попробуйте позже.": "Game download is not configured yet. Try later.",
  "Загрузка игры пока недоступна. Попробуйте позже.": "Game download is currently unavailable. Try later.",
  "Закрыть": "Close",
  "Заметки к обновлению": "Update notes",
  "Запомнить это устройство": "Remember this device",
  "Запуск установки…": "Starting installation…",
  "Запускаем…": "Launching…",
  "Запускать вместе с Windows": "Launch with Windows",
  "Запустить игру": "Launch game",
  "Заявка на разблокировку": "Unban request",
  "Зимний сезон стартует 1 декабря: ледяные трассы, санки-питомцы и застывшие бусты. Подписывайтесь, чтобы не пропустить закрытый бета-заезд сервера SuperTuxKart Online.": "Winter season starts December 1: icy tracks, pet sleds and frozen boosts. Stay tuned so you don't miss the closed beta race of SuperTuxKart Online.",
  "Зимний сезон, два новых персонажа и 3 новых трасссы.": "Winter season, two new characters and 3 new tracks.",
  "Игра временно недоступна для скачивания.": "The game is temporarily unavailable for download.",
  "Игра обновлена.": "Game updated.",
  "Игрок": "Player",
  "Идёт загрузка": "Downloading",
  "Изменения: добавлена карта «Пустынный каньон» с узкими ущельями и боковой трассой через скалы; буст теперь тратится ровно 2 секунды; красный гриб слегка дольше кружит цель; исправлен краш на 4-м круге Ледяного перевала.": "Changes: added the \"Desert Canyon\" map with narrow gorges and a side route through the rocks; boost now lasts exactly 2 seconds; the red mushroom spins the target slightly longer; fixed a crash on lap 4 of Ice Pass.",
  "К проектам": "To projects",
  "КБ": "KB",
  "Как к тебе обращаться?": "What should we call you?",
  "Как с вами связаться (необязательно)": "How to contact you (optional)",
  "Каталог": "Catalog",
  "Каталог проектов": "Project catalog",
  "Команда SuperTuxKart": "SuperTuxKart Team",
  "Контактная информация не указана.": "Contact information not specified.",
  "Куда скачивать игру": "Where to download the game",
  "МБ": "MB",
  "Май 2025": "May 2025",
  "Манифест v": "Manifest v",
  "Манифест без списка файлов.": "Manifest has no file list.",
  "Манифест невалиден.": "Manifest is invalid.",
  "Мои проекты": "My projects",
  "Назад": "Back",
  "Найдено файлов не в порядке: ": "Files found out of order: ",
  "Настройки": "Settings",
  "Нашли ошибку? Отчёт уйдёт разработчику автоматически. Адрес почты скрыт — просто опишите проблему.": "Found a bug? The report will be sent to the developer automatically. Your email is hidden — just describe the problem.",
  "Не выполнен вход.": "Not signed in.",
  "Не удалось завершить обновление.": "Failed to complete the update.",
  "Не удалось запустить игру.": "Failed to launch the game.",
  "Не удалось обновить игру через манифест. Пробуем классическое скачивание.": "Failed to update the game via manifest. Trying a classic download.",
  "Не удалось обновиться. Откроем страницу загрузки…": "Failed to update. Opening the download page…",
  "Не удалось открыть папку: ": "Failed to open folder: ",
  "Не удалось отправить отчёт. Попробуйте позже.": "Failed to send the report. Try later.",
  "Не удалось отправить. Попробуйте позже.": "Failed to send. Try later.",
  "Не удалось переключить паузу.": "Failed to toggle pause.",
  "Не удалось получить настройки с сервера.": "Failed to get settings from the server.",
  "Не удалось убрать проект: ": "Failed to remove project: ",
  "Не удалось удалить: ": "Failed to delete: ",
  "Неверный email или пароль.": "Invalid email or password.",
  "Неверный адрес возврата. Проверьте настройки Redirect URLs в Supabase.": "Invalid redirect URL. Check Redirect URLs in Supabase.",
  "Нет связи с сервером. Проверьте интернет.": "No connection to the server. Check your internet.",
  "Никнейм": "Nickname",
  "Новая карта, баланс грибов, буст на старте.": "New map, mushroom balance, starting boost.",
  "Новое устройство вошло в ваш аккаунт: ": "A new device signed into your account: ",
  "Новостей в ленте": "News in feed",
  "Новостей пока нет.": "No news yet.",
  "Новостей пока нет. Загляните позже!": "No news yet. Check back later!",
  "Новости": "News",
  "Новости и баннеры прямо в лаунчере": "News and banners right in the launcher",
  "Новости недоступны": "News unavailable",
  "Новости обновлены": "News updated",
  "Новости: —": "News: —",
  "Новый релиз — ": "New release — ",
  "Нужно войти в аккаунт.": "You need to sign in.",
  "ОК": "OK",
  "Об игре": "About the game",
  "Обзор…": "Browse…",
  "Обложка игры": "Game cover",
  "Обновить": "Refresh",
  "Обновить до": "Update to",
  "Обновить сейчас": "Update now",
  "Обновление игры": "Game update",
  "Обновление новостной ленты…": "Updating news feed…",
  "Обновление скачано. Приложение закроется, установится новая версия и откроется снова.": "Update downloaded. The app will close, install the new version and reopen.",
  "Обновление успешно установлено.": "Update installed successfully.",
  "Обновление: ": "Update: ",
  "Обновляем игру…": "Updating game…",
  "Ожидаем вход…": "Waiting for sign-in…",
  "Описание": "Description",
  "Опишите проблему.": "Describe the problem.",
  "Опишите проблему…": "Describe the problem…",
  "Опишите ситуацию…": "Describe the situation…",
  "Остаться": "Stay",
  "От кого": "From",
  "Открыть": "Open",
  "Открыть папку": "Open folder",
  "Открыть папку с игрой": "Open game folder",
  "Отмена": "Cancel",
  "Отправить": "Send",
  "Отправляем…": "Sending…",
  "Оффлайн-кеш новостей и баннеров": "Offline cache of news and banners",
  "Ошибка запуска: ": "Launch error: ",
  "Ошибка скачивания: ": "Download error: ",
  "Папка обновлена.": "Folder updated.",
  "Пароль": "Password",
  "Пароль никогда не покидает её в открытом виде.": "Your password never leaves it in plain text.",
  "Пароль слишком простой — минимум 6 символов.": "Password is too weak — at least 6 characters.",
  "Патч 1.4 «Пустынный каньон»": "Patch 1.4 \"Desert Canyon\"",
  "Патчноут": "Patch notes",
  "Пауза": "Pause",
  "Пауза / Продолжить": "Pause / Resume",
  "Перейти к проекту": "Go to project",
  "Персональные данные": "Personal data",
  "Письмо с вашими данными и технической информацией уйдёт разработчику автоматически.": "An email with your data and technical information will be sent to the developer automatically.",
  "Письмо уйдёт автоматически, указав вашу почту. Опишите, что именно нужно исправить или объяснить.": "An email will be sent automatically with your address. Describe what needs to be fixed or explained.",
  "Поддержка": "Support",
  "Подробнее": "Details",
  "Подтвердите действие": "Confirm action",
  "Позже": "Later",
  "Пользовательское соглашение": "User Agreement",
  "Понятно": "Got it",
  "Последние новости": "Latest news",
  "Правила сервиса": "Service Rules",
  "Правовая информация": "Legal information",
  "Привет,": "Hello,",
  "Приз — 50 000 внутриигровых очков. Регистрация открыта.": "Prize — 50,000 in-game points. Registration is open.",
  "Приложение": "Application",
  "Принять и продолжить": "Accept and continue",
  "Причина": "Reason",
  "Причина не указана": "No reason specified",
  "Проверка файлов игры": "Game file verification",
  "Проверка хэшей локальных файлов против последнего манифеста. Сбойные файлы будут докачаны при следующем запуске игры.": "Checks hashes of local files against the latest manifest. Broken files will be downloaded on the next game launch.",
  "Проверяем серверы…": "Checking servers…",
  "Проверяю…": "Checking…",
  "Продолжить": "Continue",
  "Продолжить скачивание": "Resume download",
  "Проект": "Project",
  "Проект не скачан на этом устройстве.": "Project is not downloaded on this device.",
  "Проект убран из вашего списка.": "Project removed from your list.",
  "Проект удалён с устройства.": "Project removed from this device.",
  "Проекты": "Projects",
  "Разверните каждый раздел, чтобы прочитать, и отметьте галочки приёма.": "Expand each section to read it and check the acceptance boxes.",
  "Разверните нужный раздел.": "Expand the section you need.",
  "Развернуть": "Expand",
  "Разработчик": "Developer",
  "Разработчик не указан": "Developer not specified",
  "Регистрация": "Sign up",
  "Русский": "Russian",
  "Свернуть": "Collapse",
  "Сворачивать в трей, а не в «выход»": "Minimize to tray instead of exit",
  "Связь с разработчиком": "Contact the developer",
  "Сезон 3: карты и питомцы": "Season 3: maps and pets",
  "Сервер недоступен — офлайн-режим": "Server unavailable — offline mode",
  "Сервер недоступен — показаны офлайн-данные": "Server unavailable — showing offline data",
  "Серверы онлайн ✓": "Servers online ✓",
  "Сессия истекла — войдите снова.": "Session expired — sign in again.",
  "Системный / System": "System / System",
  "Скачать игру": "Download game",
  "Скачиваем…": "Downloading…",
  "Скачивание": "Downloading",
  "Скачивание и обновление игры в один клик": "One-click game download and updates",
  "Скачивание откроется ": "Download will start ",
  "Скачивание…": "Downloading…",
  "Скриншот (необязательно)": "Screenshot (optional)",
  "Скриншот игры": "Game screenshot",
  "Скриншотов пока нет — разработчик добавит их в админке.": "No screenshots yet — the developer will add them in the admin panel.",
  "Скрыть до перезапуска": "Hide until restart",
  "Слайд ": "Slide ",
  "Смотреть": "View",
  "Событие": "Event",
  "Создать аккаунт": "Create account",
  "Сообщение": "Message",
  "Сообщить об ошибке": "Report a bug",
  "Сохранить": "Save",
  "Спасибо! Отчёт отправлен разработчику.": "Thanks! The report has been sent to the developer.",
  "Спасибо! Сообщение отправлено разработчику.": "Thanks! The message has been sent to the developer.",
  "Срок до": "Expires",
  "Твой мир. Твоя игра. Твой лаунчер.": "Your world. Your game. Your launcher.",
  "Текущий проект": "Current project",
  "Технические работы": "Maintenance",
  "Точно удалить ": "Really delete ",
  "Требуется авторизация": "Authorization required",
  "Турнир": "Tournament",
  "Турнир «Гран-при грибов»": "Tournament \"Mushroom Grand Prix\"",
  "УДАЛИТЬ": "DELETE",
  "Убрать": "Remove",
  "Убрать проект «": "Remove project \"",
  "Удаление необратимо: аккаунт, устройства, проекты (владельцем которых вы были), новости, баны будут удалены/обезличены. Вы можете сделать это сами в любой момент.": "Deletion is irreversible: your account, devices, projects (where you were the owner), news and bans will be deleted/anonymized. You can do this yourself at any time.",
  "Удалить": "Delete",
  "Удалить аккаунт": "Delete account",
  "Удалить аккаунт и все данные безвозвратно. Введите ваш email для подтверждения:": "Permanently delete your account and all data. Enter your email to confirm:",
  "Удалить аккаунт навсегда": "Delete account permanently",
  "Удалить с аккаунта": "Remove from account",
  "Удалить с устройства": "Remove from device",
  "Удалить скачанные файлы проекта «": "Delete downloaded files of project \"",
  "Удаляем…": "Deleting…",
  "Устанавливаем…": "Installing…",
  "Установка игры": "Game installation",
  "Установлена v": "Installed v",
  "Установлена версия ": "Installed version ",
  "Файл с манифестом невалиден.": "The manifest file is invalid.",
  "Файлов игры: ": "Game files: ",
  "Файлы игры актуальны. Обновление не требуется.": "Game files are up to date. No update needed.",
  "Файлы игры повреждены": "Game files are corrupted",
  "Файлы игры скачиваются. Если закрыть лаунчер сейчас, загрузка прервётся и придётся начать заново.": "Game files are downloading. If you close the launcher now, the download will be interrupted and will have to start over.",
  "Фиолет": "Violet",
  "Цветовая схема": "Color scheme",
  "Читайте в любое время: пользовательское соглашение, персональные данные и правила сервиса.": "Read at any time: User Agreement, Personal Data and Service Rules.",
  "Читать": "Read",
  "Что произошло и как воспроизвести": "What happened and how to reproduce",
  "Что-то пошло не так.": "Something went wrong.",
  "Это временный предпросмотр. Окно можно просто закрыть.": "This is a temporary preview. You can simply close the window.",
  "Этот email уже зарегистрирован.": "This email is already registered.",
  "Юридические документы": "Legal documents",
  "Я даю согласие на обработку моих персональных данных": "I consent to the processing of my personal data",
  "Я принимаю Пользовательское соглашение": "I accept the User Agreement",
  "Я принимаю Правила сервиса": "I accept the Service Rules",
  "Язык": "Language",
  "Языки": "Languages",
  "вчера": "yesterday",
  "игрок": "player",
  "или": "or",
  "истёк": "expired",
  "неизвестная ошибка": "unknown error",
  "нет": "no",
  "проверяем…": "checking…",
  "сбит": "corrupted",
  "сегодня": "today",
  "устройство": "device",
  "файл": "file",
  "файла": "file",
  "файлов": "files",
  "— Новый контент: карта «Пустынный каньон»\\n— Балансировка бустов и грибов\\n— Онлайн-чемпионаты каждые выходные": "— New content: \"Desert Canyon\" map\\n— Boost and mushroom balance\\n— Online championships every weekend",
  "⚙ Настройки": "⚙ Settings",
  "⚠ Предупреждение": "⚠ Warning",
  "⚠️ Офлайн-режим: данные по последней синхронизации": "⚠️ Offline mode: data from the last sync",
  "✉️ Связь с разработчиком": "✉️ Contact the developer",
  "🎮 Демо: сейчас бы запустилась игра!": "🎮 Demo: the game would launch now!",
  "🐞 Сообщить об ошибке": "🐞 Report a bug",
  "📄 Правовая информация": "📄 Legal information",
  "📦 Каталог проектов": "📦 Project catalog",
  "🔍 Проверить файлы игры или ПО": "🔍 Verify game or software files",
  "🔓 Заявка на разблокировку": "🔓 Unban request",
  "🗑 Удалить игру": "🗑 Delete game",
  "🗑 Удалить мой аккаунт и все данные": "🗑 Delete my account and all data",
  "<p><b>1. Термины.</b> «Приложение» — SAMOT Launcher; «Сервис» — приложение и связанная инфраструктура (аккаунт, серверы, сеть распространения контента); «Вы» — пользователь; «Мы» — команда разработчиков SAMOT.</p>\n<p><b>2. Предмет.</b> Настоящее соглашение регулирует использование Приложения: регистрация аккаунта, доступ к проектам, уведомления, обращения в поддержку. Используя Приложение, вы подтверждаете, что прочитали и принимаете все документы из этого окна.</p>\n<p><b>3. Регистрация и аккаунт.</b> Для большинства функций нужна регистрация. Указывайте достоверные данные и храните пароль в тайне. Вы отвечаете за активность в своём аккаунте. Если заметили несанкционированный доступ — сообщите через «Связь с разработчиком».</p>\n<p><b>4. Правила сообщества.</b> Запрещено: нарушать закон, права других людей и авторские права; распространять вредоносное ПО, вирусы, эксплойты; взламывать Приложение или серверы; выдавать себя за других; публиковать спам, незаконный контент, дискриминацию; мешать работе Сервиса (парсинг, DDoS, автоматизация без разрешения). Нарушение — основание для блокировки аккаунта.</p>\n<p><b>5. Контент проектов.</b> Мы не отвечаем за содержание игр и проектов, добавленных их разработчиками. Разработчик отвечает за свой контент перед пользователями. Если вы обнаружили нарушение — сообщите нам.</p>\n<p><b>6. Интеллектуальная собственность.</b> Мы владеем правами на Приложение. Мы предоставляем вам ограниченное, неисключительное право использовать Приложение для доступа к проектам, к которым вам открыт доступ. Распространение и модификация Приложения не допускаются без письменного разрешения.</p>\n<p><b>7. Отказ от гарантий.</b> Приложение предоставляется «как есть» и «как доступно». Мы не гарантируем бесперебойной работы, отсутствия ошибок и потерю данных, соответствие ожиданиям. Вы используете Приложение на свой страх и риск.</p>\n<p><b>8. Ограничение ответственности.</b> В максимально возможной степени, допустимой применимым правом, наша совокупная ответственность по любым требованиям ограничена нулём — Приложение бесплатно. Мы не отвечаем за упущенную выгоду, потерю данных, косвенные убытки.</p>\n<p><b>9. Изменение Соглашения.</b> Мы вправе обновлять Соглашение. Новая редакция вступает в силу с момента публикации в Приложении. Продолжая использовать Приложение после изменений, вы соглашаетесь с новой редакцией. Если вы не согласны — удалите аккаунт.</p>\n<p><b>10. Споры и право.</b> Споры разрешаются по праву страны, в которой вы обычно находитесь, с учётом обязательных норм о защите потребителей, если они применимы. Если суд признаёт какое-либо положение недействительным, остальные остаются в силе.</p>": "<p><b>1. Terms.</b> <b>App</b> — SAMOT Launcher; <b>Service</b> — the app and related infrastructure (news, servers, GitHub releases); <b>User</b> — you; <b>We</b> — the SAMOT development team.</p><p><b>2. Subject.</b> The Service provides account authentication, news delivery, and downloading, installing and updating games and software published by their developers.</p><p><b>3. Registration and account.</b> You register with email and password or sign in via Google. You are responsible for keeping your credentials safe and for all activity under your account. You may delete your account in Settings at any time.</p><p><b>4. Community rules.</b> Do not cheat, exploit, distribute malware, harass others, or disrupt the Service. Violations may result in warnings, temporary or permanent bans.</p><p><b>5. Project content.</b> Games and programs are provided by their respective developers. We do not guarantee the availability, quality or safety of third-party projects.</p><p><b>6. Intellectual property.</b> All rights to the App and Service belong to the SAMOT team. Project content rights belong to their developers.</p><p><b>7. Disclaimer.</b> The Service is provided \"as is\" to the fullest extent permitted by law.</p><p><b>8. Limitation of liability.</b> We are not liable for indirect or incidental losses. Nothing here limits rights that cannot be excluded by law.</p><p><b>9. Changes.</b> We may update this Agreement by publishing a new version in the launcher. Continued use means acceptance.</p><p><b>10. Law and disputes.</b> Governed by applicable law. Contact: <a href=\"mailto:revacholfrend@gmail.com\">revacholfrend@gmail.com</a>.</p>",
  "<p><b>Оператор данных.</b> Команда разработчиков SAMOT, контакт: через «Поддержка» → «Связь с разработчиком» в Приложении. Эта же точка используется для обращений по персональным данным.</p>\n<p><b>Состав обрабатываемых данных.</b> Email (при входе через Google — также никнейм из профиля Google), идентификатор аккаунта, идентификатор и имя устройства, модель и версия ОС, версия Приложения, IP-адрес, метки времени сеансов, данные об игровом процессе (загруженные версии, время запусков), текст и вложения баг-репортов (включая скриншоты), сведения об ошибочных сценариях, которые вы отправляете.</p>\n<p><b>Цели обработки.</b> (1) Создание и поддержка аккаунта и аутентификация. (2) Синхронизация проектов, загрузка контента и обновлений. (3) Баны и предотвращение злоупотреблений. (4) Рассмотрение баг-репортов и запросов в поддержку. (5) Агрегированная аналитика использования без идентификации отдельных пользователей. (6) Выполнение требований закона.</p>\n<p><b>Правовое основание.</b> Явное согласие (ст. 6(1)(a) GDPR) и исполнение договора (ст. 6(1)(b) GDPR), применимое законодательство о персональных данных по месту нахождения пользователя.</p>\n<p><b>Кому передаём.</b> Мы не продаём и не распределяем персональные данные. Данные хранятся и обрабатываются поставщиком инфраструктуры (Supabase Inc., филиалы в США и ЕС) на основании договора обработки данных (DPA), с технологическими мерами защиты (шифрование, TLS, контроль доступа). Мы также можем раскрыть данные, если обязаны по закону. <a href=\"https://supabase.com/legal/dpa\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--accent-2, #ffc94d)\">Текст DPA Supabase</a>.</p>\n<p><b>Сроки хранения.</b> Данные аккаунта — пока активен аккаунт плюс 90 дней для целей восстановления и аудита. После этого данные удаляются или обезличиваются. Отдельные сведения (например, записи о банах за нарушения) могут храниться дольше в целях безопасности до 24 месяцев после удаления аккаунта.</p>\n<p><b>Ваши права.</b> (1) Запросить информацию об обрабатываемых данных. (2) Потребовать их исправления. (3) Потребовать удаления — самостоятельное удаление аккаунта доступно в Настройках → «Удалить мой аккаунт и все данные». (4) Ограничить обработку. (5) Отозвать согласие в любой момент — удаление аккаунта ≈ отзыв согласия. (6) Подать жалобу в надзорный орган вашей страны.</p>\n<p><b>Как удалить данные.</b> Откройте «Настройки» → «Удалить мой аккаунт и все данные», введите email для подтверждения — аккаунт и связанные данные будут удалены. Если доступа нет — напишите в «Связь с разработчиком»: удалим по запросу, но руками, в течение 30 дней.</p>\n<p><b>Безопасность.</b> Мы используем TLS, шифрование «в покое», изоляцию данных, контроль доступа по принципу «нужно знать», регулярное обновление зависимостей. Ни один сервис не даёт 100% защиты — пароль храните в тайне и включайте двухфакторную аутентификацию Google где возможно.</p>": "<p><b>1. Data controller.</b> The SAMOT development team. Contact: \"Support\" → \"Contact the developer\" in the launcher, or <a href=\"mailto:revacholfrend@gmail.com\">revacholfrend@gmail.com</a>.</p><p><b>2. Data we collect.</b> Account data (email, authentication provider), device data (device identifier and name, OS, app version), technical session data (IP address, timestamps), usage data (installed projects, download and launch history, read notifications), and support requests.</p><p><b>3. Purposes.</b> Creating and maintaining your account, downloading and updating games, delivering news, security and abuse prevention, handling support requests, aggregated analytics.</p><p><b>4. Legal basis.</b> Your consent, contract performance, and legitimate interests in security and fraud prevention.</p><p><b>5. Sharing.</b> We do not sell personal data. Data is processed by Supabase (database and authentication) and, if you sign in with Google, Google. Disclosure may also occur when required by law.</p><p><b>6. Retention.</b> Account data while your account is active, plus up to 90 days after deletion for recovery and audit; event data aggregated/anonymized within 12 months; detailed logs up to 24 months for security.</p><p><b>7. Your rights.</b> Access, correction, deletion, withdrawal of consent, restriction of processing, and lodging a complaint with a data protection authority.</p><p><b>8. Security.</b> TLS in transit, encryption at rest, hashed passwords, database-level RLS, least-privilege access. No system is 100% secure — use a unique password and two-factor authentication where possible.</p>",
  "\n<p><b>Терминология внутри документов.</b> Слово «игра» в широком смысле означает «игра или программное обеспечение»; «игрок» — «пользователь»; «игровой» — «связанный с игрой или ПО». То же касается документов для разработчиков.</p>\n<p><b>1. Определения.</b> «Сервис» — приложение SAMOT Launcher, SAMOT Admin и связанная инфраструктура; «Игрок» — пользователь лаунчера; «Разработчик» — пользователь с доступом к админ-разделу; «Команда SAMOT» — разработчики Сервиса; «Контент» — любые данные в Сервисе; «Проект» — игра или приложение, опубликованное Разработчиком.</p>\n<p><b>2. Кто мы и что мы делаем.</b> SAMOT — независимая команда разработчиков. Сервис — площадка для публикации игр и ПО. Мы не являемся владельцами игр и не отвечаем за их содержание, качество, безопасность, законность или соответствие ожиданиям. Каждый Проект — ответственность его Разработчика. Сервис предоставляется бесплатно.</p>\n<p><b>3. Приемлемое использование.</b> Пользуясь Сервисом, вы обязуетесь не совершать следующих действий:</p>\n<ul><li>3.1. Нарушать применимый закон либо права и законные интересы других лиц (авторское право, товарные знаки, право на изображение, конфиденциальность).</li>\n<li>3.2. Размещать контент, который: является ненавистническим, дискриминирующим или клеветническим; непристойным, жестоким или сексуально откровенным без крайней необходимости и маркировки; пропагандирует суицид, насилие, терроризм, экстремизм; нарушает приватность других лиц без согласия.</li>\n<li>3.3. Распространять вредоносное программное обеспечение, вирусы, трояны, программы-вымогатели, шпионские программы, эксплойты, инструменты для несанкционированного доступа.</li>\n<li>3.4. Взламывать, перегружать, парсить, автоматизировать или выводить из строя любую часть Сервиса без письменного разрешения Команды SAMOT; обходить ограничения доступа, модерацию или техническую защиту.</li>\n<li>3.5. Распространять спам, незапрашиваемую рекламу, мошенничество, вымогательство, фишинг, схемы «быстрого обогащения», многоуровневый маркетинг.</li>\n<li>3.6. Выдавать себя за другое лицо, организацию или Проект; создавать учётные записи, имитирующие Команду SAMOT или других Разработчиков.</li>\n<li>3.7. Собирать, хранить, передавать персональные данные других пользователей без их согласия; перехватывать лицензионные ключи, пароли или токены.</li>\n<li>3.8. Причинять вред Сервису или любому пользователю, включая публикацию ложных или вводящих в заблуждение сведений.</li></ul>\n<p><b>4. Ваш аккаунт.</b></p>\n<ul><li>4.1. Вы отвечаете за конфиденциальность пароля и сохранность устройства. Вы несёте полную ответственность за все действия, совершённые с использованием вашего Аккаунта.</li>\n<li>4.2. Запрещается передавать свой Аккаунт третьим лицам, продавать, покупать или обменивать его.</li>\n<li>4.3. Если вы заметили несанкционированный доступ — немедленно сообщите через «Связь с разработчиком». Команда SAMOT примет разумные меры, но не гарантирует восстановление Аккаунта.</li>\n<li>4.4. Один человек — один Аккаунт. Мультиаккаунтинг с целью обхода блокировки — основание для блокировки всех связанных Аккаунтов.</li></ul>\n<p><b>5. Контент Проектов.</b></p>\n<ul><li>5.1. Игры и их файлы предоставлены Разработчиками; мы не гарантируем их работоспособность, отсутствие ошибок, соответствие описанию или пригодность для конкретной цели.</li>\n<li>5.2. Если Проект содержит вредоносный код, нарушение прав или незаконный контент — сообщите через «Связь с разработчиком». Команда SAMOT может снять Проект с публикации, заблокировать Разработчика и уведомить компетентные органы.</li>\n<li>5.3. Установка игры — ваше решение. Вы принимаете риски, связанные с запуском любого стороннего ПО.</li>\n<li>5.4. Игровые «достижения», статистика и «внутриигровые» элементы Проекта принадлежат Разработчику соответствующего Проекта; Команда SAMOT не имеет к ним отношения и не восстанавливает их.</li></ul>\n<p><b>6. Возраст (18+) и родительский контроль.</b></p>\n<ul><li>6.1. Сервис предназначен для пользователей старше 18 лет. Регистрируясь или используя Сервис, вы подтверждаете, что вам исполнилось 18 лет, либо что вы получили согласие родителей или законного представителя.</li>\n<li>6.2. Лица младше 18 лет могут пользоваться Сервисом только под надзором и с согласия родителей или законных представителей; родители несут полную ответственность за действия своих несовершеннолетних детей в Сервисе.</li>\n<li>6.3. Мы не модерируем Контент Проектов под «детский» возраст и не гарантируем, что Проекты подходят несовершеннолетним. Указание возрастного ограничения в карточке Проекта — обязанность Разработчика.</li>\n<li>6.4. При выявлении факта использования Сервиса несовершеннолетним без согласия родителей — аккаунт может быть заблокирован; данные могут быть удалены в соответствии с применимым законодательством о защите детей.</li></ul>\n<p><b>7. Модерация и блокировка.</b></p>\n<ul><li>7.1. Нарушение настоящих Правил может повлечь: предупреждение; временное ограничение функций; временный бан; бессрочную блокировку Аккаунта; удаление незаконного Контента.</li>\n<li>7.2. Нарушения безопасности (взлом, вредоносное ПО, кража данных) — немедленная бессрочная блокировка без предварительного уведомления.</li>\n<li>7.3. Апелляция — через «Связь с разработчиком» → «Обжалование блокировки». Срок рассмотрения — до 14 календарных дней. Решение Команды SAMOT окончательно.</li>\n<li>7.4. Блокировка может затрагивать Аккаунт и связанные учётные записи (тот же email, устройство, платёжный инструмент) при наличии объективных оснований.</li>\n<li>7.5. Команда SAMOT не обязана предоставлять доказательства оснований блокировки по соображениям безопасности и конфиденциальности.</li></ul>\n<p><b>8. Имущественные права и лицензия.</b></p>\n<ul><li>8.1. Сервис и материалы, созданные Командой SAMOT (дизайн, документация, логотип, программный код Клиента), принадлежат Команде SAMOT и предоставляются по ограниченной, неисключительной, непередаваемой лицензии только для использования Сервиса по прямому назначению.</li>\n<li>8.2. Контент Проектов принадлежит соответствующим Разработчикам и/или их лицензиарам. Установка Проекта даёт вам личное, непередаваемое право использовать его согласно лицензии Разработчика Проекта.</li>\n<li>8.3. Вы не вправе декомпилировать, обратно разбирать и модифицировать Клиент (кроме случаев, разрешённых законом), удалять маркировку, переоформлять брендинг.</li></ul>\n<p><b>9. ИИ-контент (для разработчиков).</b></p>\n<ul><li>9.1. Если существенная часть Проекта (игра, арт, текст, музыка, код) создана генеративным ИИ — Разработчик обязан указать это в описании Проекта или в заметках к обновлению с пометкой «ИИ-контент» / «Создано с помощью ИИ».</li>\n<li>9.2. Пометка должна быть видна в карточке Проекта; скрытие факта генерации ИИ — нарушение Правил.</li>\n<li>9.3. ИИ не заменяет ответственность разработчика: за ошибки, дефекты и нарушения прав в ИИ-контенте отвечает человек, а не «нейросеть».</li>\n<li>9.4. Нарушения прав третьих лиц в ИИ-контенте (стиль, персонажи, товарные знаки) — ваше нарушение, а не Команды SAMOT.</li>\n<li>9.5. Массовая генерация низкокачественного ИИ-контента с целью накрутки или захвата рынка — основание для немедленного снятия Проекта и блокировки Аккаунта.</li></ul>\n<p><b>10. Отказ от гарантий.</b></p>\n<ul><li>10.1. Сервис предоставляется «как есть» и «как доступно», без каких-либо гарантий, прямых или подразумеваемых, включая гарантии пригодности для конкретной цели, надлежащего качества, точности, совместимости и ненарушения прав.</li>\n<li>10.2. Использование Сервиса — на ваш риск.</li></ul>\n<p><b>11. Ограничение ответственности.</b></p>\n<ul><li>11.1. В максимальной степени, допустимой применимым правом, совокупная ответственность Команды SAMOT по любым требованиям, возникающим из или связанным с Сервисом, ограничивается нулём (Сервис бесплатен).</li>\n<li>11.2. Команда SAMOT не отвечает за: упущенную выгоду; потерю данных; косвенные и случайные убытки; действия Разработчиков и третьих лиц; сбои, вызванные вами или внешними обстоятельствами.</li></ul>\n<p><b>12. Изменение Правил.</b> Команда SAMOT вправе изменять Правила в одностороннем порядке. Новая редакция вступает в силу с момента публикации в Приложении. Продолжение использования Сервиса после изменений означает принятие новой редакции. Если вы не согласны — удалите Аккаунт.</p>\n<p><b>13. Применимое право и споры.</b></p>\n<ul><li>13.1. Правила регулируются и толкуются по праву страны регистрации Команды SAMOT, а для пользователей из других юрисдикций — также обязательными нормами о защите потребителей их страны, если они имеют приоритет.</li>\n<li>13.2. Споры разрешаются путём переговоров. Если переговоры не дали результата в течение 60 дней — спор передаётся на рассмотрение компетентного суда по месту нахождения Команды SAMOT, если иное не предусмотрено императивными нормами вашего права.</li>\n<li>13.3. Если какое-либо положение Правил признано недействительным, остальные сохраняют силу.</li></ul>": "<p><b>1. Definitions.</b> <b>Service</b> — SAMOT Launcher and related infrastructure; <b>Project</b> — a game or program published through the Service; <b>Player</b> — you.</p><p><b>2. Who we are and what we do.</b> We provide the launcher, account system and distribution infrastructure.</p><p><b>3. Acceptable use.</b> Use the Service lawfully. Do not cheat, exploit, distribute malware, or disrupt operation.</p><p><b>4. Your account.</b> One account per person. Do not share passwords or transfer accounts.</p><p><b>5. Project content.</b> Content belongs to its developers.</p><p><b>6. Age (18+) and parental control.</b> The Service is intended for users aged 18+ or under parental supervision.</p><p><b>7. Moderation and blocking.</b> Warnings, temporary and permanent bans may be issued for violations, with reason and duration stated.</p><p><b>8. Property rights and license.</b> You receive a personal, non-transferable license to use the App.</p><p><b>9. AI content.</b> Project content generated with AI must be disclosed by the developer.</p><p><b>10. Disclaimer.</b> The Service is provided \"as is\".</p><p><b>11. Limitation of liability.</b> We are not liable for indirect losses or third-party content.</p><p><b>12. Changes to the Rules.</b> Changes take effect upon publication in the launcher.</p><p><b>13. Law and disputes.</b> Governed by applicable law. Contact the super admin via Bug reports to appeal a ban.</p>",
  "<p><b>1. Термины.</b> «Панель» — инструмент администрирования игр SAMOT. Вы подписываетесь на публикацию для зарегистрированных участников панели.</p>\n<p><b>2. Предмет.</b> Настоящее соглашение регулирует доступ к Панели, действия в ней и ответственность за них. Используя Панель, вы соглашаетесь с настоящим Соглашением и Политикой конфиденциальности.</p>\n<p><b>3. Ваш доступ.</b> Доступ предоставляется только участникам проектов (roles: owner/editor) и супер-администраторам SAMOT. Вы можете работать только в рамках своего проекта. Вы не можете получить доступ к Панели, если не добавлены в проект.</p>\n<p><b>4. Конфиденциальность.</b> Состав соглашения ограничен: не раскрывайте содержимое панели и этих правил за пределами команды проекта.</p>\n<p><b>5. Доступ и его прекращение.</b> Доступ может быть отозван, если вы нарушаете настоящие правила, либо ваш проект исключён из листинга лаунчера. При прекращении доступа вы несёте ответственность за все действия, совершённые до отзыва.</p>\n<p><b>6. Ответственность.</b> Вы отвечаете за все действия, совершённые с вашим аккаунтом. Передавать доступ новым участникам может только владелец проекта. Передача пароля/сессии другим лицам — основание для отзыва доступа.</p>": "<p><b>1. Terms.</b> <b>Tools for developers</b> — SAMOT Admin and SAMOT Packager; <b>Project</b> — your game or program; <b>We</b> — SAMOT developers; <b>You</b> — project owner or team member.</p><p><b>2. Subject.</b> The Tools let you manage projects, news, banners, releases, analytics and player moderation.</p><p><b>3. Your access.</b> Access is determined by your role (owner, editor, super admin). Keep your credentials secure.</p><p><b>4. Confidentiality.</b> Do not share passwords, sessions, or user data with third parties.</p><p><b>5. Access termination.</b> Access may be revoked for violations or at the owner's request.</p><p><b>6. Liability.</b> You are responsible for content you publish and for actions taken through your account.</p>",
  "<p><b>Оператор данных.</b> Команда разработчиков SAMOT, контакт: через «Баг-репорты» (для игроков — «Связь с разработчиком» в клиенте).</p>\n<p><b>Состав обрабатываемых данных.</b> Email, никнейм, идентификатор аккаунта, идентификатор и имя устройства, модель ОС и версия ОС, версия Панели, IP-адрес, метки времени сеансов, данные игры (проект, новости, манифест), логи Панели.</p>\n<p><b>Цели обработки.</b> (1) Создание и поддержка доступа к Панели. (2) Аутентификация и контроль доступа. (3) Синхронизация проектов, загрузка контента и обновлений. (4) Баны и предотвращение злоупотреблений. (5) Рассмотрение баг-репортов. (6) Агрегированная аналитика без идентификации отдельных пользователей.</p>\n<p><b>Кому передаём.</b> Мы не продаём и не распределяем персональные данные. Данные хранятся у поставщика инфраструктуры (Supabase Inc.) на основании DPA.</p>\n<p><b>Сроки хранения.</b> Данные аккаунта — пока активен доступ плюс 90 дней для закрытия споров и аудита. Далее данные удаляются или обезличиваются. Отдельные сведения (логи об ошибках и банах) могут храниться дольше до 24 месяцев в целях безопасности.</p>\n<p><b>Как удалить данные.</b> Напишите в «Баг-репорты» → опишите запрос. Удаление аккаунта происходит по запросу в течение 30 дней.</p>\n<p><b>Безопасность.</b> TLS, шифрование, изоляция данных, контроль доступа по принципу «нужно знать». Ни один сервис не даёт 100% защиты — включайте двухфакторную аутентификацию Google где возможно.</p>": "<p><b>1. Data controller.</b> The SAMOT development team, <a href=\"mailto:revacholfrend@gmail.com\">revacholfrend@gmail.com</a>.</p><p><b>2. Definitions.</b> <b>Personal data (PD)</b> — any information relating to an identified or identifiable person.</p><p><b>3. Data we process.</b> Admin account data (email, auth provider), device and session technical data, action logs, and project data you manage.</p><p><b>4. Purposes and legal basis.</b> Authentication, project management, security and audit, support — based on contract performance, consent, and legitimate interests.</p><p><b>5. Sharing.</b> Only with Supabase (and Google if you sign in via Google) or when required by law. We do not sell personal data.</p><p><b>6. Retention.</b> While your access is active; technical logs up to 24 months; outdated devices 90 days and admin log 180 days when cleaned.</p><p><b>7. Your rights.</b> Access, correction, deletion, withdrawal of consent, restriction of processing.</p>",
  "\n<p><b>Терминология внутри документов.</b> Слово «игра» в широком смысле означает «игра или программное обеспечение»; «игрок» — «пользователь»; «игровой» — «связанный с игрой или ПО». То же касается документов для разработчиков.</p>\n<p><b>1. Определения.</b> «Сервис» — приложение SAMOT Launcher, SAMOT Admin и связанная инфраструктура; «Разработчик» — пользователь с доступом в админ-раздел (роли owner/editor); «Команда SAMOT» — разработчики Сервиса; «Проект» — игра или приложение, администрируемое вами через админ-раздел; «Манифест» — файл manifest.json с перечнем файлов Проекта (path, assetName, size, sha256).</p>\n<p><b>2. Кто вы в этой системе.</b> Вы — разработчик, приглашённый или одобренный Командой SAMOT. Ваш статус: «editor» (участник команды проекта) или «owner» (владелец проекта). Супер-администратор — лицо с неограниченными правами в админ-панели; к вам это не относится, если прямо не сказано.</p>\n<p><b>3.Ваши права.</b></p>\n<ul><li>3.1. Вы можете публиковать новости своего Проекта, изменять его настройки, медиа-активы (только URL), описание, скриншоты, манифест и тег релиза.</li>\n<li>3.2. Вы можете видеть пользовательскую статистику своего Проекта.</li>\n<li>3.3. Вы можете приглашать участников (role=editor/owner) в свой Проект, если вы owner.</li>\n<li>3.4. Вы можете отправлять и отзывать предупреждения игрокам вашего Проекта, если вы owner.</li>\n<li>3.5. Банить игроков вы не можете — это только супер-администратор или владелец проекта.</li></ul>\n<p><b>4. Что вам делать запрещено.</b></p>\n<ul><li>4.1. Публиковать вредоносное ПО любой природы (трояны, майнеры, шпионы, вымогатели, дропперы, эксплойты, «активированные» версии платного ПО).</li>\n<li>4.2. Публиковать контент, нарушающий закон, права третьих лиц или иные разделы настоящих Правил.</li>\n<li>4.3. Выкачивать контент чужого Проекта (ассеты, исходный код, аудио) без письменного согласия его владельца.</li>\n<li>4.4. Имитировать Команду SAMOT, другие Проекты или физических лиц; копировать логотипы, названия, интерфейс.</li>\n<li>4.5. Манипулировать метриками Проекта: накрутка «игроков», фейковые отзывы, фейковые обновления, фейковые числа.</li>\n<li>4.6. Распространять спам, мошеннические схемы, финансовые пирамиды, лотереи, обещания заработка.</li>\n<li>4.7. Собирать персональные данные игроков сверх необходимого для вашей игры и не раскрывать, какие данные вы собираете и зачем.</li>\n<li>4.8. Публиковать игры, которые вы не имеете права распространять (пиратство, ремастер/ретро без прав, порт без согласия правообладателя).</li>\n<li>4.9. Нарушать работу Сервиса: перегружать, парсить, автоматизировать, получать доступ к админ-панели вне своих полномочий.</li></ul>\n<p><b>5. Технические требования.</b></p>\n<ul><li>5.1. Манифест manifest.json обязан содержать для каждого файла: path, assetName (латиница, без спецсимволов, «/» заменены на «__»), size, sha256.</li>\n<li>5.2. Каждый файл публикуется как ассет GitHub Releases в репозитории, указанном в настройках Проекта, в теге, соответствующем версии. При большом количестве файлов используются паки (pack-001.zip, pack-002.zip …) — см. «📎 Разработчику».</li>\n<li>5.3. Файлы Проекта не должны меняться после публикации релиза; любое «немое» изменение нарушает целостность дельта-обновлений.</li>\n<li>5.4. Данные, передаваемые игрокам, не содержат персональных данных других пользователей и секретов серверной/сборочной инфраструктуры (ключи, токены, пароли, файлы .env).</li>\n<li>5.5. Изображения и медиа-активы публикуются только по стабильным публичным URL; файлы изображений в хранилище SAMOT не сохраняются.</li>\n<li>5.6. Удаление ассетов Release во время публикации Проекта запрещено — это ломает дельта-обновление у игроков.</li></ul>\n<p><b>6. ИИ-контент (обязательное раскрытие).</b></p>\n<ul><li>6.1. Если существенная часть Проекта (код, арт, текст, музыка, сценарий, лор) создана генеративным ИИ — вы обязаны указать это в описании Проекта или в заметках к его обновлению в формате пометки «ИИ-контент» / «Создано с помощью ИИ».</li>\n<li>6.2. Пометка должна быть видна в карточке Проекта; скрытие факта генерации ИИ — нарушение Правил.</li>\n<li>6.3. Вы несёте полную ответственность за качество, безопасность и законность ИИ-контента: ИИ не является субъектом ответственности.</li>\n<li>6.4. Нарушения прав третьих лиц в ИИ-контенте (стиль, персонажи, товарные знаки) — ваше нарушение, а не Команды SAMOT.</li>\n<li>6.5. Массовая генерация низкокачественного ИИ-контента с целью накрутки или захвата рынка — основание для немедленного снятия Проекта и блокировки Аккаунта.</li>\n<li>6.6. Если Проект обучается на чужих данных без согласия правообладателей — это ваше нарушение Правил и закона.</li></ul>\n<p><b>7. Недобросовестное поведение.</b></p>\n<ul><li>7.1. Запрещено: поддельные игры («пустышки») ради сбора данных, рекламы или накрутки; скрытые платежи, обман про состав и цену; плагиат; дезинформация; вымогательство; мошенничество.</li>\n<li>7.2. Запрещено менять правила Проекта задним числом в ущерб игрокам (отзыв купленного контента, обнуление прогресса без уведомления).</li>\n<li>7.3. Запрещено вводить в заблуждение относительно возрастного рейтинга, языка контента и наличия цензуры.</li></ul>\n<p><b>8. Возрастное ограничение.</b></p>\n<ul><li>8.1. Указание возрастного рейтинга — ваша ответственность. Если Проект содержит насилие, сексуальную тематику, ужасы или иной «взрослый» контент — вы обязаны указать 18+ и не публиковать такой контент без маркировки.</li>\n<li>8.2. Если ваш Проект признан содержащим контент, нарушающий закон о защите детей, — Проект будет снят с публикации, а вы будете заблокированы; сведения могут быть переданы компетентным органам.</li></ul>\n<p><b>9. Ответственность за игроков Проекта.</b></p>\n<ul><li>9.1. Вы отвечаете за модерацию сообщества вашего Проекта (чат, кланы, гильдии, новости): удалять незаконный контент, блокировать нарушителей, отвечать на жалобы.</li>\n<li>9.2. Вы обязаны оперативно реагировать на сообщения об уязвимостях и незаконном контенте.</li>\n<li>9.3. Вы обязаны аккуратно обращаться с обращениями игроков; полный отказ от коммуникации — основание для снятия Проекта.</li>\n<li>9.4. Если ваш Проект обрабатывает персональные данные игроков — вы являетесь оператором персональных данных и обязаны соблюдать применимое законодательство о конфиденциальности; Команда SAMOT не является оператором данных вашего Проекта.</li></ul>\n<p><b>10. Прекращение участия.</b></p>\n<ul><li>10.1. Удаление Проекта («Удалить проект») уничтожает Проект и его данные (новости, настройки, участники). Восстановление не гарантируется.</li>\n<li>10.2. Команда SAMOT вправе снять Проект с публикации или заблокировать ваш Аккаунт за нарушение Правил без возврата средств (Сервис бесплатен) и без предупреждения при нарушениях безопасности.</li>\n<li>10.3. Прекращение вашего участия не освобождает от ответственности за ранее совершённые нарушения.</li></ul>\n<p><b>11. Отказ от гарантий и ограничение ответственности.</b> Применимы пункты 10 и 11 Правил для игроков, сменяя «Сервис» на «Инструменты для разработчиков». Команда SAMOT не отвечает за последствия ваших действий и за ущерб, причинённый вашему Проекту третьими лицами.</p>\n<p><b>12. Изменение Правил и споры.</b> Применимы пункты 12 и 13 Правил для игроков. Изменения вступают в силу с публикации в админ-панели; продолжение работы = согласие.</p>": "<p><b>1. Definitions.</b> <b>Tools</b> — SAMOT Admin and SAMOT Packager; <b>Project</b> — your published game or program.</p><p><b>2. Who you are in this system.</b> Owner, editor, or super admin, with corresponding permissions.</p><p><b>3. (reserved)</b></p><p><b>4. What you must not do.</b> Do not publish illegal or malicious content, cheat, abuse player data, share credentials, or bypass access controls.</p><p><b>5. Technical requirements.</b> Build releases with SAMOT Packager and verify SHA-256 manifests.</p><p><b>6. AI content (mandatory disclosure).</b> Any AI-generated content in your Project must be disclosed.</p><p><b>7. Misconduct.</b> Violations may lead to warnings, loss of access, or project removal.</p><p><b>8. Age restriction.</b> Developers must be 18+ or act under parental/guardian supervision.</p><p><b>9. Responsibility for your Project's players.</b> Handle player reports and bans fairly and responsibly.</p><p><b>10. Termination of participation.</b> Termination does not relieve liability for prior violations.</p><p><b>11. Disclaimer and limitation of liability.</b> The Tools are provided \"as is\"; we are not liable for indirect losses or damage caused to your Project by third parties.</p><p><b>12. Changes and disputes.</b> Changes take effect upon publication in the admin panel; continued use means acceptance.</p>",
  "Б": "B",
  "И": "I"
};
  const KEYS = Object.keys(DICT).filter(function (k) { return k.length >= 4 && k.length < 5000; })
    .sort(function (a, b) { return b.length - a.length; });
  const EXACT = {};
  Object.keys(DICT).forEach(function (k) { if (k.length < 4) EXACT[k] = DICT[k]; });
  const ATTRS = ['title', 'alt', 'placeholder', 'aria-label', 'content', 'data-tooltip', 'value', 'href'];
  const STORAGE_KEY = 'samot_lang_pref';

  function detect() {
    const l = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'ru'];
    return l.some(function (x) { return String(x).toLowerCase().startsWith('ru'); }) ? 'ru' : 'en';
  }
  function getPref() {
    try { return localStorage.getItem(STORAGE_KEY) || 'system'; } catch (e) { return 'system'; }
  }
  function setPref(v) {
    try { localStorage.setItem(STORAGE_KEY, v); } catch (e) {}
    apply();
    if (typeof window.SAMOT_DOCS_FILL === 'function') window.SAMOT_DOCS_FILL();
    if (typeof window.SAMOT_DOCS_FILL === 'function') window.SAMOT_DOCS_FILL();
    if (typeof window.SAMOT_DOCS_FILL === 'function') window.SAMOT_DOCS_FILL();
  }
  function resolve() {
    const p = getPref();
    return (p === 'ru' || p === 'en') ? p : detect();
  }
  function toEnglish(str) {
    if (!str) return str;
    let out = str;
    for (let i = 0; i < KEYS.length; i++) {
      const k = KEYS[i];
      if (out.indexOf(k) >= 0) out = out.split(k).join(DICT[k]);
    }
    const trimmed = out.trim();
    if (EXACT[trimmed] !== undefined) return out.replace(trimmed, EXACT[trimmed]);
    const origTrim = str.trim();
    if (EXACT[origTrim] !== undefined) return str.replace(origTrim, EXACT[origTrim]);
    return out;
  }

  let applying = false;
  function apply() {
    if (applying) return;
    applying = true;
    try {
      const L = resolve();
      document.documentElement.lang = L;

      // Show active language clearly in the settings selector and any flags
      const sel = document.getElementById('set-lang');
      if (sel) sel.value = getPref();
      document.querySelectorAll('.lang-flag').forEach(function (b) {
        const on = b.dataset.lang === L;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.style.background = on ? '#ff8c1a' : 'transparent';
        b.style.color = on ? '#1a1206' : '#a8a8a8';
        b.style.border = on ? '1px solid #ffc94d' : '1px solid transparent';
        b.style.borderRadius = '3px';
        b.style.padding = '4px 8px';
        b.style.fontWeight = '800';
        b.style.opacity = on ? '1' : '0.65';
        b.style.cursor = 'pointer';
      });

      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (n) {
        if (n.parentElement && n.parentElement.closest('[data-no-i18n]')) return;
        if (!n.nodeValue || !n.nodeValue.trim()) return;
        if (n._samotOrig === undefined) n._samotOrig = n.nodeValue;
        const orig = n._samotOrig;
        n.nodeValue = (L === 'en') ? toEnglish(orig) : orig;
      });

      const all = document.querySelectorAll('*');
      all.forEach(function (el) {
        if (el.closest && el.closest('[data-no-i18n]')) return;
        if (el._samotAttrs === undefined) el._samotAttrs = {};
        ATTRS.forEach(function (a) {
          const val = el.getAttribute(a);
          if (!val) return;
          if (el._samotAttrs[a] === undefined) el._samotAttrs[a] = val;
          const orig = el._samotAttrs[a];
          const next = (L === 'en') ? toEnglish(orig) : orig;
          if (next !== orig) el.setAttribute(a, next);
          else if (val !== orig) el.setAttribute(a, orig);
        });
      });

      if (document._samotTitle === undefined) document._samotTitle = document.title;
      document.title = (L === 'en') ? toEnglish(document._samotTitle) : document._samotTitle;
    } finally {
      applying = false;
    }
  }

  window.SAMOT_I18N = { apply: apply, set: setPref, setPref: setPref, getPref: getPref, dict: DICT, locale: function() { return resolve() === 'en' ? 'en-US' : 'ru-RU'; } };
  window.__samotLang = window.SAMOT_I18N;

  function init() {
    apply();
    if (typeof window.SAMOT_DOCS_FILL === 'function') window.SAMOT_DOCS_FILL();
    if (typeof window.SAMOT_DOCS_FILL === 'function') window.SAMOT_DOCS_FILL();
    if (typeof window.SAMOT_DOCS_FILL === 'function') window.SAMOT_DOCS_FILL();
    document.querySelectorAll('.lang-flag').forEach(function (b) {
      b.addEventListener('click', function () { setPref(b.dataset.lang); });
    });
    let timer = null;
    const obs = new MutationObserver(function () {
      if (applying) return;
      clearTimeout(timer);
      timer = setTimeout(apply, 60);
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.addEventListener('storage', function (e) { if (e.key === STORAGE_KEY) apply(); });
})();
