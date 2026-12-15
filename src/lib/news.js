// Новости-вехи проекта. Чтобы добавить новость, скопируйте один объект и поменяйте slug (латиницей, через дефис),
// дату (ГГГГ-ММ-ДД) и тексты на трёх языках. body — массив абзацев.
// ЗАГЛУШКА: все даты ниже условные — замените их реальными датами событий.

export const NEWS = [
  {
    slug: 'idea',
    date: '2026-01-15', // ЗАГЛУШКА: дата
    ru: {
      title: 'Как появилась идея Amanat.care',
      excerpt: 'Всё началось с простого вопроса: как найти человека, которому можно доверить уход за близким?',
      body: [
        'Идея Amanat.care выросла из знакомой многим ситуации: родственнику нужен уход, а найти проверенную сиделку или медсестру сложно. Приходится полагаться на советы знакомых и объявления, не зная, что стоит за профилем человека.',
        'Мы решили создать платформу, где документы, сертификаты и отзывы специалистов проверяются до первого знакомства, а семья видит, что именно проверено.',
      ],
    },
    en: {
      title: 'How the idea of Amanat.care was born',
      excerpt: 'It started with a simple question: how do you find someone you can trust to care for a loved one?',
      body: [
        'The idea behind Amanat.care grew out of a situation many families know well: a relative needs care, but finding a verified caregiver or nurse is hard. You have to rely on recommendations and ads without knowing what stands behind a profile.',
        'We decided to build a platform where specialists’ documents, certificates and reviews are checked before the first meeting, and families can see exactly what has been verified.',
      ],
    },
    kz: {
      title: 'Amanat.care идеясы қалай пайда болды',
      excerpt: 'Бәрі қарапайым сұрақтан басталды: жақыныңыздың күтімін кімге сеніп тапсыруға болады?',
      body: [
        'Amanat.care идеясы көп отбасыға таныс жағдайдан туды: туысқа күтім қажет, ал тексерілген күтуші не мейіргер табу қиын. Таныстардың кеңесі мен хабарландыруларға сүйенуге тура келеді, ал профильдің артында кім тұрғанын білу мүмкін емес.',
        'Сондықтан біз мамандардың құжаттары, сертификаттары мен пікірлері алғашқы танысуға дейін тексерілетін, ал отбасы нақты не тексерілгенін көре алатын платформа жасауды ұйғардық.',
      ],
    },
  },
  {
    slug: 'customer-interviews',
    date: '2026-02-10', // ЗАГЛУШКА: дата
    ru: {
      title: 'Интервью с семьями и специалистами',
      excerpt: 'Прежде чем строить продукт, мы поговорили с теми, для кого его делаем.',
      body: [
        'Мы провели интервью с семьями, которые искали уход за пожилыми и тяжелобольными родственниками, а также с сиделками и медсёстрами.',
        'Семьи рассказывали, что им важно доверие и прозрачность, а специалисты — что им сложно показать свой опыт и репутацию. Эти разговоры легли в основу того, как устроена проверка на платформе.',
      ],
    },
    en: {
      title: 'Interviews with families and specialists',
      excerpt: 'Before building the product, we talked to the people we are building it for.',
      body: [
        'We interviewed families who were looking for care for elderly and seriously ill relatives, as well as caregivers and nurses.',
        'Families told us that trust and transparency matter most, and specialists said it is hard for them to show their experience and reputation. These conversations shaped how verification works on the platform.',
      ],
    },
    kz: {
      title: 'Отбасылармен және мамандармен сұхбат',
      excerpt: 'Өнімді жасамас бұрын, оны кімге арнап жасап жатқан болсақ, солармен сөйлестік.',
      body: [
        'Біз қарт және ауыр науқас туыстарына күтім іздеген отбасылармен, сондай-ақ күтушілер мен мейіргерлермен сұхбаттасып шықтық.',
        'Отбасылар үшін ең бастысы — сенім мен ашықтық екенін айтты, ал мамандар өз тәжірибесі мен беделін көрсету қиын екенін жеткізді. Платформадағы тексеру тәртібі осы әңгімелердің негізінде құрылды.',
      ],
    },
  },
  {
    slug: 'prototype',
    date: '2026-03-05', // ЗАГЛУШКА: дата
    ru: {
      title: 'Первый прототип',
      excerpt: 'Мы собрали первую версию каталога, анкеты специалиста и формы заявки.',
      body: [
        'На основе интервью мы спроектировали первый прототип: каталог проверенных специалистов с фильтрами, анкету специалиста с загрузкой документов и форму заявки для семьи.',
        'Главной задачей было сделать путь семьи понятным: от поиска до заявки — в несколько шагов.',
      ],
    },
    en: {
      title: 'The first prototype',
      excerpt: 'We built the first version of the catalog, the specialist profile and the request form.',
      body: [
        'Based on the interviews, we designed the first prototype: a catalog of verified specialists with filters, a specialist profile with document upload and a request form for families.',
        'Our main goal was to make the family’s journey clear: from search to request in just a few steps.',
      ],
    },
    kz: {
      title: 'Алғашқы прототип',
      excerpt: 'Каталогтың, маман сауалнамасының және өтінім формасының алғашқы нұсқасын жасадық.',
      body: [
        'Сұхбат нәтижелеріне сүйеніп, алғашқы прототипті әзірледік: сүзгілері бар тексерілген мамандар каталогы, құжат жүктеуге болатын маман сауалнамасы және отбасыға арналған өтінім формасы.',
        'Басты мақсатымыз — отбасының жолын түсінікті ету еді: іздеуден өтінімге дейін бірнеше қадам ғана.',
      ],
    },
  },
  {
    slug: 'first-tests',
    date: '2026-04-01', // ЗАГЛУШКА: дата
    ru: {
      title: 'Первые тесты с пользователями',
      excerpt: 'Мы показали прототип семьям и специалистам и собрали обратную связь.',
      body: [
        'Мы попросили семьи и специалистов пройти основные сценарии: найти специалиста, оставить заявку, заполнить анкету.',
        'По итогам тестов мы упростили форму, сделали понятнее отметки о проверке документов и доработали тексты.',
      ],
    },
    en: {
      title: 'First user tests',
      excerpt: 'We showed the prototype to families and specialists and collected feedback.',
      body: [
        'We asked families and specialists to go through the key scenarios: find a specialist, leave a request and fill in a profile.',
        'Based on the tests, we simplified the form, made the document verification badges clearer and refined the copy.',
      ],
    },
    kz: {
      title: 'Пайдаланушылармен алғашқы сынақтар',
      excerpt: 'Прототипті отбасылар мен мамандарға көрсетіп, пікірлерін жинадық.',
      body: [
        'Отбасылар мен мамандардан негізгі сценарийлерден өтуді сұрадық: маман табу, өтінім қалдыру, сауалнама толтыру.',
        'Сынақ қорытындысы бойынша форманы жеңілдетіп, құжат тексеруі туралы белгілерді түсініктірек етіп, мәтіндерді жетілдірдік.',
      ],
    },
  },
  {
    slug: 'landing',
    date: '2026-05-01', // ЗАГЛУШКА: дата
    ru: {
      title: 'Запуск лендинга',
      excerpt: 'Amanat.care появился в интернете: семьи и специалисты могут узнать о проекте и оставить заявку.',
      body: [
        'Мы запустили сайт Amanat.care с каталогом проверенных специалистов и формой заявки.',
        'Теперь семьи могут оставить запрос на подбор, а сиделки и медсёстры — зарегистрироваться и пройти проверку.',
      ],
    },
    en: {
      title: 'Landing page launch',
      excerpt: 'Amanat.care is online: families and specialists can learn about the project and leave a request.',
      body: [
        'We launched the Amanat.care website with a catalog of verified specialists and a request form.',
        'Families can now request a personal match, while caregivers and nurses can sign up and get verified.',
      ],
    },
    kz: {
      title: 'Лендинг іске қосылды',
      excerpt: 'Amanat.care интернетте: отбасылар мен мамандар жобамен танысып, өтінім қалдыра алады.',
      body: [
        'Тексерілген мамандар каталогы мен өтінім формасы бар Amanat.care сайтын іске қостық.',
        'Енді отбасылар маман іріктеуге сұраныс қалдыра алады, ал күтушілер мен мейіргерлер тіркеліп, тексеруден өте алады.',
      ],
    },
  },
  {
    slug: 'first-requests',
    date: '2026-06-01', // ЗАГЛУШКА: дата
    ru: {
      title: 'Первые заявки',
      excerpt: 'На платформу пришли первые заявки от семей.',
      body: [
        'После запуска сайта мы получили первые заявки от семей, которым нужен уход за близкими.',
        'Каждую заявку координатор разбирает вручную: уточняет задачи и подбирает проверенных специалистов. Это помогает нам лучше понять реальные потребности семей.',
      ],
    },
    en: {
      title: 'First requests',
      excerpt: 'The first requests from families arrived on the platform.',
      body: [
        'After the launch we received the first requests from families who need care for their loved ones.',
        'A coordinator handles each request personally: clarifies the needs and selects verified specialists. This helps us better understand what families really need.',
      ],
    },
    kz: {
      title: 'Алғашқы өтінімдер',
      excerpt: 'Платформаға отбасылардан алғашқы өтінімдер түсті.',
      body: [
        'Сайт іске қосылғаннан кейін жақындарына күтім қажет отбасылардан алғашқы өтінімдер келді.',
        'Әр өтінімді үйлестіруші жеке қарайды: міндеттерді нақтылап, тексерілген мамандарды іріктейді. Бұл отбасылардың нақты қажеттіліктерін жақсырақ түсінуге көмектеседі.',
      ],
    },
  },
  {
    slug: 'team-video',
    date: '2026-07-01', // ЗАГЛУШКА: дата
    ru: {
      title: 'Видео о команде',
      excerpt: 'Мы записали видео о том, кто стоит за Amanat.care и зачем мы это делаем.',
      body: [
        'В видео мы рассказываем о себе, о том, почему взялись за эту задачу, и о том, как устроена проверка специалистов.',
        'Видео можно посмотреть на главной странице в разделе «О проекте».',
      ],
    },
    en: {
      title: 'Meet the team video',
      excerpt: 'We recorded a video about who is behind Amanat.care and why we do it.',
      body: [
        'In the video we talk about ourselves, why we took on this challenge and how specialist verification works.',
        'You can watch it on the home page in “The project” section.',
      ],
    },
    kz: {
      title: 'Команда туралы бейне',
      excerpt: 'Amanat.care-дің артында кім тұрғаны және бұл істі не үшін қолға алғанымыз туралы бейне түсірдік.',
      body: [
        'Бейнеде өзіміз туралы, бұл міндетті неге қолға алғанымыз және мамандарды тексеру қалай жүретіні туралы айтамыз.',
        'Бейнені басты беттегі «Жоба туралы» бөлімінен көруге болады.',
      ],
    },
  },
  {
    slug: 'pitch',
    date: '2026-08-01', // ЗАГЛУШКА: дата
    ru: {
      title: 'Питч проекта',
      excerpt: 'Мы представили Amanat.care: проблему, решение и планы развития.',
      body: [
        'Мы подготовили питч, в котором рассказали о проблеме поиска надёжного ухода, о нашем решении и о том, как работает проверка специалистов.',
        'Презентацию можно открыть на главной странице в разделе «О проекте».',
      ],
    },
    en: {
      title: 'Project pitch',
      excerpt: 'We presented Amanat.care: the problem, our solution and our plans.',
      body: [
        'We prepared a pitch about the challenge of finding reliable care, our solution and how specialist verification works.',
        'You can open the presentation on the home page in “The project” section.',
      ],
    },
    kz: {
      title: 'Жоба питчі',
      excerpt: 'Amanat.care жобасын таныстырдық: мәселе, шешім және даму жоспарлары.',
      body: [
        'Сенімді күтім табу мәселесі, біздің шешіміміз және мамандарды тексеру тәртібі туралы питч дайындадық.',
        'Презентацияны басты беттегі «Жоба туралы» бөлімінен ашуға болады.',
      ],
    },
  },
];

export function getNewsList(lang) {
  return [...NEWS]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((item) => ({ slug: item.slug, date: item.date, ...(item[lang] || item.ru) }));
}

export function getNewsItem(slug, lang) {
  const item = NEWS.find((n) => n.slug === slug);
  if (!item) return null;
  return { slug: item.slug, date: item.date, ...(item[lang] || item.ru) };
}
