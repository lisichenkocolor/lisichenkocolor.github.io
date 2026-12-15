/* ИМЯ, ТЕКСТЫ И КОНТАКТЫ.
   Работы добавляются и редактируются в projects.js.

   ВСЕ ТЕКСТЫ САЙТА собраны здесь, в блоке texts.
   Меняйте только то, что находится в кавычках после двоеточия.
   {name} подставляется из поля name, {role} — из поля role.

   Внешний вид каждого поля (шрифт, жирность, размер, трекинг)
   настраивается в design.css в блоке с тем же названием. */

const SITE = {
  // Имя сайта: шапка, подвал, заголовки страниц, описание.
  name: "Pavel Lisichenko",
  // Подпись в заголовке главной страницы: «Имя — колорист».
  role: "колорист",

  texts: {
    // ---------- ШАПКА И ОБЩИЕ ЭЛЕМЕНТЫ ----------
    navWorks: "Проекты",
    navContacts: "Контакты",
    skipLink: "К содержимому",
    homeTitle: "{name} — {role}",
    homeDescription: "Портфолио колориста {name}. Избранные работы по цветокоррекции видео.",
    contactsTitleTag: "Контакты — {name}",
    contactsDescription: "Контакты колориста {name}: YouTube, Telegram, Instagram и почта.",

    // ---------- ГЛАВНАЯ СТРАНИЦА ----------
    emptyWorks: "Работы пока не добавлены.",

    // ---------- СТРАНИЦА КОНТАКТОВ ----------
    contactsHeading: "Контакты",
    contactCopied: "Скопировано",
    contactCopyError: "Не удалось",

    // ---------- СТРАНИЦА ПРОЕКТА ----------
    videoHeading: "Видео проекта",
    comparisonHeading: "Сравнение этапов обработки",
    videoLoadError: "Не удалось загрузить видео. Проверьте файл и путь к нему в projects.js.",
    projectNotFoundTitle: "Проект не найден",
    projectNotFoundText: "Возможно, ссылка устарела — вернитесь к списку работ.",
    lightboxHint: "Используйте колёсико мыши для приближения",
    lightboxHintTouch: "Разведите два пальца, чтобы приблизить кадр",
    comparisonLabels: ["Лог", "Rec.709", "Первичная коррекция", "Цвет и кожа", "Грейд", "Финал"],

    // ---------- ПОДВАЛ ----------
    footerDisclaimer: "* Экстремистская платформа, принадлежащая экстремистской компании Meta под покровительством Сатаны",
    footerMade: "Сделано с ♥",
    footerRights: "Все права защищены"
  },

  socials: [
    {
        "type": "youtube",
        "label": "YouTube",
        "handle": "Лисиченко",
        "url": "https://www.youtube.com/@PaulLisichenko"
    },
    {
        "type": "telegram",
        "label": "Telegram",
        "handle": "@lisichenko_colorist",
        "url": "https://t.me/lisichenko_colorist"
    },
    {
        "type": "instagram",
        "label": "Instagram*",
        "handle": "@lisichenko.colorist",
        "url": "https://www.instagram.com/lisichenko.colorist?exln=dTVzNG53a3l6ZGtz"
    },
    {
        "type": "email",
        "label": "Почта",
        "handle": "lisichenko.colorist@gmail.com",
        "url": "lisichenko.colorist@gmail.com"
    }
],
  projects: PROJECTS
};
