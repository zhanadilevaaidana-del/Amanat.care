export type Locale = 'ru' | 'en' | 'kz';

type LocalizedText = Record<Locale, string>;
type LocalizedParagraphs = Record<Locale, string[]>;

export type NewsPost = {
  slug: string;
  date: string;
  title: LocalizedText;
  description: LocalizedText;
  content: LocalizedParagraphs;
  openGraphTitle: LocalizedText;
  openGraphDescription: LocalizedText;
};

export const NEWS_UI: Record<
  Locale,
  {
    title: string;
    readMore: string;
    back: string;
  }
> = {
  ru: { title: 'Новости проекта', readMore: 'Читать далее', back: 'Назад к новостям' },
  en: { title: 'Project news', readMore: 'Read more', back: 'Back to news' },
  kz: { title: 'Жоба жаңалықтары', readMore: 'Толығырақ оқу', back: 'Жаңалықтарға оралу' },
};

export const NEWS: NewsPost[] = [
  {
    slug: 'site-and-care-request-launch',
    date: '2026-12-01',
    title: {
      ru: 'Запуск сайта и формы заявки',
      en: 'Website and care request form launch',
      kz: 'Сайт пен күтімге өтінім формасының іске қосылуы',
    },
    description: {
      ru: 'Amanat.care запустил сайт и общий поток подачи заявок.',
      en: 'Amanat.care launched the website and a general care request flow.',
      kz: 'Amanat.care сайты мен өтінім қалдырудың жалпы ағыны іске қосылды.',
    },
    content: {
      ru: [
        'Мы запустили сайт Amanat.care и общую форму заявки на подбор специалиста.',
        'Форма позволяет семье кратко описать потребность в уходе и передать координатору основные данные.',
      ],
      en: [
        'We launched the Amanat.care website and a general request form for finding a care professional.',
        'The form lets families briefly describe care needs and provide coordinators with the main details.',
      ],
      kz: [
        'Amanat.care сайты мен маман іздеу үшін жалпы өтінім формасы іске қосылды.',
        'Форма отбасыларға күтім қажеттілігін қысқаша сипаттап, үйлестірушіге негізгі деректерді беруге мүмкіндік береді.',
      ],
    },
    openGraphTitle: {
      ru: 'Запуск Amanat.care: сайт и форма заявки',
      en: 'Amanat.care launch: website and request form',
      kz: 'Amanat.care іске қосылуы: сайт пен өтінім формасы',
    },
    openGraphDescription: {
      ru: 'Запущены сайт проекта и форма подачи заявки на уход.',
      en: 'The project website and care request form are now available.',
      kz: 'Жоба сайты мен күтімге өтінім формасы қолжетімді болды.',
    },
  },
  {
    slug: 'figma-interface-prototype',
    date: '2026-10-19',
    title: {
      ru: 'Прототип интерфейса в Figma',
      en: 'Interface prototype in Figma',
      kz: 'Figma интерфейс прототипі',
    },
    description: {
      ru: 'Подготовлен прототип основных сценариев поиска и подачи заявки.',
      en: 'A prototype was prepared for the main search and request scenarios.',
      kz: 'Іздеу мен өтінім беру сценарийлерінің негізгі прототипі дайындалды.',
    },
    content: {
      ru: [
        'В октябре 2026 года мы подготовили прототип интерфейса проекта в Figma.',
        'Макет охватывает поиск специалиста, просмотр профиля и отправку заявки.',
        'Прототип помогает проверять понятность сценариев до дальнейшей разработки.',
      ],
      en: [
        'In October 2026, we prepared the project interface prototype in Figma.',
        'The mockup covers professional search, profile review, and request submission.',
        'The prototype helps validate scenario clarity before further development.',
      ],
      kz: [
        '2026 жылдың қазан айында Figma-де жоба интерфейсінің прототипі дайындалды.',
        'Макет маман іздеу, профилді қарау және өтінім жіберу сценарийлерін қамтиды.',
        'Прототип одан әрі әзірлеуге дейін сценарийлердің түсініктігін тексеруге көмектеседі.',
      ],
    },
    openGraphTitle: {
      ru: 'Прототип Amanat.care в Figma',
      en: 'Amanat.care Figma prototype',
      kz: 'Amanat.care Figma прототипі',
    },
    openGraphDescription: {
      ru: 'Основные сценарии поиска ухода представлены в прототипе интерфейса.',
      en: 'Core care-finding scenarios are represented in the interface prototype.',
      kz: 'Күтім іздеу сценарийлері интерфейс прототипінде көрсетілді.',
    },
  },
  {
    slug: 'pitch-and-client-presentation',
    date: '2026-10-26',
    title: {
      ru: 'Питч-дек и презентация проекта',
      en: 'Pitch deck and project presentation',
      kz: 'Питч-дек және жоба тұсаукесері',
    },
    description: {
      ru: 'Сформирован питч-дек с описанием задачи и решения Amanat.care.',
      en: 'A pitch deck was prepared with the Amanat.care problem and solution.',
      kz: 'Amanat.care міндеті мен шешімін сипаттайтын питч-дек дайындалды.',
    },
    content: {
      ru: [
        'Мы подготовили питч-дек для краткого описания задачи, решения и этапов проекта.',
        'Материалы помогают объяснять концепцию и знакомить клиентов с подходом Amanat.care.',
      ],
      en: [
        'We prepared a pitch deck summarizing the problem, solution, and project stages.',
        'The materials explain the concept and introduce clients to the Amanat.care approach.',
      ],
      kz: [
        'Міндетті, шешімді және жобаның кезеңдерін қысқаша сипаттайтын питч-дек дайындалды.',
        'Материалдар концепцияны түсіндіруге және клиенттерді Amanat.care тәсілімен таныстыруға көмектеседі.',
      ],
    },
    openGraphTitle: {
      ru: 'Питч-дек Amanat.care',
      en: 'Amanat.care pitch deck',
      kz: 'Amanat.care питч-декі',
    },
    openGraphDescription: {
      ru: 'Краткая презентация задачи, решения и этапов проекта.',
      en: 'A concise presentation of the problem, solution, and project stages.',
      kz: 'Міндетті, шешімді және жоба кезеңдерін қысқаша таныстыру.',
    },
  },
  {
    slug: 'project-team-video',
    date: '2026-11-09',
    title: {
      ru: 'Видео команды о проекте',
      en: 'Team video about the project',
      kz: 'Жоба туралы командалық бейне',
    },
    description: {
      ru: 'Команда Amanat.care рассказывает о цели проекта в видеоформате.',
      en: "The Amanat.care team presents the project's purpose in video format.",
      kz: 'Amanat.care командасы жобаның мақсатын бейнеформатта көрсетеді.',
    },
    content: {
      ru: [
        'Команда Amanat.care подготовила видео о целях и подходе проекта.',
        'В ролике кратко объясняется, как платформа помогает семьям находить специалистов по уходу.',
      ],
      en: [
        'The Amanat.care team prepared a video about the project goals and approach.',
        'The video briefly explains how the platform helps families find care professionals.',
      ],
      kz: [
        'Amanat.care командасы жобаның мақсаттары мен тәсілі туралы бейне дайындады.',
        'Ролик платформаның отбасыларға күтім мамандарын табуға қалай көмектесетінін қысқаша түсіндіреді.',
      ],
    },
    openGraphTitle: {
      ru: 'Видео команды Amanat.care',
      en: 'Amanat.care team video',
      kz: 'Amanat.care командасының бейнесі',
    },
    openGraphDescription: {
      ru: 'Команда проекта рассказывает о задаче Amanat.care.',
      en: 'The project team explains the Amanat.care purpose.',
      kz: 'Жоба командасы Amanat.care міндетін түсіндіреді.',
    },
  },
  {
    slug: 'potential-client-interviews',
    date: '2026-10-05',
    title: {
      ru: 'Интервью с потенциальными клиентами',
      en: 'Potential client interviews',
      kz: 'Болашақ клиенттермен интервью',
    },
    description: {
      ru: 'Проведено интервьюирование для уточнения потребностей семей.',
      en: 'Interviews were conducted to clarify family needs.',
      kz: 'Отбасылардың қажеттіліктерін нақтылау үшін интервью өткізілді.',
    },
    content: {
      ru: [
        'Мы провели интервью с потенциальными клиентами, чтобы лучше понять их вопросы и ожидания.',
        'Разговоры показали важность понятного выбора, проверки специалистов и быстрой обратной связи.',
        'Итоги используются для уточнения интерфейса и сценариев сервиса.',
      ],
      en: [
        'We interviewed potential clients to better understand their questions and expectations.',
        'The conversations highlighted clear choice, professional screening, and timely feedback.',
        'The findings inform improvements to the interface and service scenarios.',
      ],
      kz: [
        'Сұрақтары мен күтулерін жақсырақ түсіну үшін болашақ клиенттермен интервью өткіздік.',
        'Әңгімелер маманды түсінікті таңдау, тексеру және жылдам байланыс маңызды екенін көрсетті.',
        'Қорытындылар интерфейс пен қызмет сценарийлерін нақтауға қолданылады.',
      ],
    },
    openGraphTitle: {
      ru: 'Интервью с клиентами Amanat.care',
      en: 'Amanat.care client interviews',
      kz: 'Amanat.care клиенттерімен интервью',
    },
    openGraphDescription: {
      ru: 'Итоги разговоров с потенциальными клиентами проекта.',
      en: 'What the project learned from potential client conversations.',
      kz: 'Жоба болашақ клиенттерімен сөйлесуден алған қорытындылар.',
    },
  },
  {
    slug: 'market-research-and-client-path',
    date: '2026-09-21',
    title: {
      ru: 'Исследование рынка и путь клиента',
      en: 'Market research and customer journey',
      kz: 'Нарықтық зерттеу және клиент жолы',
    },
    description: {
      ru: 'Изучен путь семей в процессе поиска и выбора ухода.',
      en: 'The journey families take when searching for care was studied.',
      kz: 'Отбасылардың күтім іздеу және таңдау жолы зерттелді.',
    },
    content: {
      ru: [
        'Мы изучили, как семьи ищут уход сегодня и какие шаги проходят до выбора специалиста.',
        'Основные точки пути включают поиск вариантов, проверку данных, общение и принятие решения.',
        'Исследование помогает сделать процесс Amanat.care понятнее и короче.',
      ],
      en: [
        'We studied how families search for care today and the steps before choosing a professional.',
        'Key journey points include finding options, checking information, communicating, and deciding.',
        'The research helps make the Amanat.care process clearer and shorter.',
      ],
      kz: [
        'Бүгінде отбасылар күтімді қалай іздеп, маманды таңдауға дейін қандай қадамдар жасайтыны зерттелді.',
        'Негізгі жол нұсқаларды іздеуден, деректерді тексеруден, хабарласудан және шешім қабылдаудан тұрады.',
        'Зерттеу Amanat.care процесін түсінікті және қысқа етуге көмектеседі.',
      ],
    },
    openGraphTitle: {
      ru: 'Исследование рынка Amanat.care',
      en: 'Amanat.care market research',
      kz: 'Amanat.care нарықтық зерттеуі',
    },
    openGraphDescription: {
      ru: 'Как семьи ищут уход и проходят путь до выбора специалиста.',
      en: 'How families search for care and reach a professional decision.',
      kz: 'Отбасылар күтімді қалай іздейді және маман таңдау жолын қалай өтеді.',
    },
  },
  {
    slug: 'amanat-care-idea',
    date: '2026-09-07',
    title: {
      ru: 'Рождение идеи Amanat.care',
      en: 'The birth of the Amanat.care idea',
      kz: 'Amanat.care идеясының тууы',
    },
    description: {
      ru: 'Идея проекта возникла из сложности поиска проверенных сиделок.',
      en: 'The project idea emerged from the difficulty of finding verified caregivers.',
      kz: 'Жоба идеясы тексерілген күтушілерді табудың қиындығынан туындады.',
    },
    content: {
      ru: [
        'Идея Amanat.care возникла из проблемы поиска проверенных сиделок для близких.',
        'Семьям важно увидеть данные о специалисте, его опыте и проверенных документах.',
        'Проект направлен на создание понятного и надёжного пути от потребности до заявки.',
      ],
      en: [
        'The Amanat.care idea grew from the difficulty of finding verified caregivers for loved ones.',
        'Families need clear information about a professional, experience, and verified documents.',
        'The project aims to create a clear and reliable path from a care need to a request.',
      ],
      kz: [
        'Amanat.care идеясы жақындар үшін тексерілген күтушіні табу мәселесінен туындады.',
        'Отбасыларға маманның деректері, тәжірибесі және тексерілген құжаттары маңызды.',
        'Жоба күтім қажеттілігінен өтінімге дейінгі түсінікті және сенімді жол құруға бағытталған.',
      ],
    },
    openGraphTitle: {
      ru: 'Рождение идеи Amanat.care',
      en: 'The Amanat.care idea',
      kz: 'Amanat.care идеясы',
    },
    openGraphDescription: {
      ru: 'Почему появился проект поиска проверенных специалистов по уходу.',
      en: 'Why a platform for finding verified care professionals was created.',
      kz: 'Тексерілген күтім мамандарын іздеу платформасы не үшін пайда болды.',
    },
  },
];

const RU_MONTHS = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];

const EN_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const KZ_MONTHS = [
  'қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым',
  'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан',
];

export function formatNewsDate(date: string, locale: Locale) {
  const [year, month, day] = date.split('-').map(Number);

  if (locale === 'en') return `${EN_MONTHS[month - 1]} ${day}, ${year}`;
  if (locale === 'kz') return `${year} жылғы ${day} ${KZ_MONTHS[month - 1]}`;
  return `${day} ${RU_MONTHS[month - 1]} ${year}`;
}

export function getNewsPost(slug: string) {
  return NEWS.find((post) => post.slug === slug);
}
