import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, BarChart3, Globe2, ShieldCheck } from 'lucide-react';

const I18nContext = createContext(null);

export const languages = [
  ['en', 'EN'],
  ['uz', 'UZ'],
  ['ru', 'RU'],
];

export const translations = {
  en: {
    company: 'AquaBuild Engineering',
    tagline: 'Reservoirs, buildings and public infrastructure',
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      projects: 'Projects',
      technologies: 'Technologies',
      safety: 'Safety',
      sustainability: 'Sustainability',
      news: 'News',
      careers: 'Careers',
      contact: 'Contact',
    },
    actions: {
      request: 'Request project',
      projects: 'View projects',
      services: 'Services',
      contact: 'Contact engineers',
      apply: 'Apply',
      read: 'Read article',
      send: 'Send inquiry',
    },
    hero: {
      eyebrow: 'Civil, Reservoir & Architectural Engineering',
      title: 'We design reservoirs, homes, stadiums and resilient cities.',
      text: 'AquaBuild Engineering develops water reservoirs, hydraulic structures, residential buildings, sports arenas and public facilities from concept design to construction supervision.',
      caption: 'Integrated model: reservoir geometry, buildings, stadium bowl, access roads and site utilities in one BIM environment.',
    },
    stats: [
      ['18', 'years designing water and civil infrastructure'],
      ['126', 'reservoir, building and stadium projects delivered'],
      ['3.4B m3', 'water storage capacity studied and designed'],
      ['41%', 'faster coordination with BIM and digital review'],
    ],
    achievementsTitle: 'Clear design for complex construction.',
    achievementsText: 'We connect architects, hydrologists, civil engineers, structural designers and construction consultants in one coordinated process.',
    achievements: ['Reservoir master planning and dam design', 'Residential and public building design', 'Stadium and sports facility engineering', 'BIM, cost planning and construction supervision'],
    mapTitle: 'Uzbekistan project network with international standards.',
    mapText: 'Active reservoir, housing, stadium and infrastructure design missions across Tashkent, Samarkand, Bukhara, Fergana Valley and mountain catchments.',
    servicesTitle: 'Main directions',
    servicesSubtitle: 'One team for water, buildings and construction.',
    services: [
      ['Reservoir design', 'Reservoir planning, dams, spillways, irrigation canals and water-supply networks.'],
      ['Architecture & buildings', 'Modern residential buildings, offices, schools, hospitals and mixed-use complexes.'],
      ['Stadium engineering', 'Sports arenas, spectator circulation, roof structures, utilities and safety planning.'],
      ['Construction consulting', 'BIM coordination, cost control, technical supervision and project management.'],
    ],
    video: {
      eyebrow: 'Project creation film',
      title: 'From survey to construction site.',
      text: 'A short cinematic block showing how our teams move from terrain data and sketches to BIM models, reservoir works, concrete structures and finished buildings.',
      badge: 'Design - BIM - Construction',
    },
    featured: 'Selected projects',
    featuredTitle: 'Water and building projects designed for real communities.',
    partners: 'Working with',
    testimonial: '"AquaBuild translated a difficult mixed program - reservoir, housing and sport facilities - into a clean project that contractors could actually build."',
    testimonialAuthor: 'Dilshod Rakhimov, Municipal Development Director',
    proofOne: 'Independent technical review completed before tender publication.',
    proofTwo: 'BIM clash detection reduced redesign requests by 38.4%.',
    ctaTitle: 'Start your reservoir, building or stadium project with a clear design brief.',
    ctaText: 'Send us the site location, project type and expected capacity. Our engineers will prepare the first technical route and documentation list.',
    footerText: 'Engineering design company for reservoirs, dams, residential buildings, stadiums, public facilities and construction supervision.',
    offices: 'Tashkent - Samarkand - Dubai - Zurich',
    globalWork: 'Global work',
    footerGroups: ['Studio', 'Expertise', 'Connect'],
    projectLabels: ['Scale', 'Program'],
    projectAlt: 'project',
    workflow: {
      eyebrow: 'Engineering workflow',
      title: 'One decision chain, fewer late surprises.',
      steps: ['Hydrology', 'Geology', 'Dam type', 'Spillway', 'BIM model', 'Safety case'],
    },
    projectPreview: {
      title: '3D previews for design review',
      text: 'Model spaces combine reservoir geometry, building structures, stadium bowl, access roads and utilities in one coordination view.',
    },
    techItems: [
      ['AI monitoring systems', 'Anomaly detection for structures, water pressure, movement and construction progress.'],
      ['Drone inspection', 'High-resolution site surveys, facade review, earthwork progress and safety checks.'],
      ['Satellite mapping', 'Catchment change, land use, access routes and project context analysis.'],
      ['Smart sensors', 'Water level, deformation, weather, energy and building performance telemetry.'],
      ['GIS systems', 'Decision layers for land, networks, utilities, risk zones and emergency access.'],
      ['BIM and digital twins', 'Federated models connected to schedule, cost, risk and operational data.'],
    ],
    chartTitle: 'Interactive statistics',
    chartText: 'Digital dashboards show project progress, safety thresholds, cost signals and engineering decisions in one readable view.',
    pageHero: {
      about: ['About company', 'Designers of water infrastructure, buildings and civic spaces.', 'Our company combines engineering accuracy with clear architectural thinking for projects that must be safe, beautiful and buildable.'],
      services: ['Services', 'Complete design services for reservoirs, homes, stadiums and infrastructure.', 'We prepare concepts, calculations, BIM models, drawings, estimates and supervision plans.'],
      projects: ['Projects', 'Portfolio of reservoirs, buildings and sports infrastructure.', 'Every project includes site data, engineering parameters, construction logic and long-term operation needs.'],
      technologies: ['Technologies', 'BIM, sensors, GIS and digital control for smarter projects.', 'We use modern tools to make design decisions visible, measurable and easy to coordinate.'],
      safety: ['Safety', 'Safety for dams, structures, stadiums and construction sites.', 'We evaluate hydraulic risk, structural stability, fire safety, evacuation and emergency planning.'],
      sustainability: ['Sustainability', 'Responsible design for water, energy and urban life.', 'Our designs reduce waste, save water, improve comfort and adapt to climate pressure.'],
      news: ['News / Blog', 'Project updates and engineering notes.', 'Short articles about water infrastructure, architecture, BIM and construction innovation.'],
      careers: ['Careers', 'Join a team that designs real infrastructure.', 'We hire architects, civil engineers, hydrologists, BIM specialists and construction managers.'],
      contact: ['Contact', 'Tell us what you want to build.', 'We will connect you with the right engineer and define the next design step.'],
    },
  },
  uz: {
    company: 'AquaBuild Engineering',
    tagline: 'Suv omborlari, binolar va jamoat infratuzilmasi',
    nav: {
      home: 'Bosh sahifa',
      about: 'Kompaniya',
      services: 'Xizmatlar',
      projects: 'Loyihalar',
      technologies: 'Texnologiyalar',
      safety: 'Xavfsizlik',
      sustainability: 'Barqarorlik',
      news: 'Yangiliklar',
      careers: 'Karyera',
      contact: 'Aloqa',
    },
    actions: {
      request: 'Loyiha yuborish',
      projects: 'Loyihalar',
      services: 'Xizmatlar',
      contact: 'Muhandis bilan aloqa',
      apply: 'Ariza berish',
      read: 'Maqolani o‘qish',
      send: 'Yuborish',
    },
    hero: {
      eyebrow: 'Gidrotexnika, fuqarolik va arxitektura loyihalash',
      title: 'Suv omborlari, uylar, stadionlar va mustahkam shaharlarni loyihalaymiz.',
      text: 'AquaBuild Engineering suv omborlari, gidrotexnik inshootlar, turar joylar, sport arenalari va jamoat binolarini konsepsiyadan qurilish nazoratigacha ishlab chiqadi.',
      caption: 'Yagona BIM modeli: suv ombori, binolar, stadion, yo‘llar va muhandislik tarmoqlari bir joyda.',
    },
    stats: [
      ['18', 'yil suv va fuqarolik infratuzilmasida tajriba'],
      ['126', 'suv ombori, bino va stadion loyihalari'],
      ['3.4B m3', 'o‘rganilgan va loyihalangan suv sig‘imi'],
      ['41%', 'BIM orqali tezroq muvofiqlashtirish'],
    ],
    achievementsTitle: 'Murakkab qurilish uchun tushunarli loyiha.',
    achievementsText: 'Arxitektorlar, gidrologlar, konstruktorlar va qurilish konsultantlari bitta muvofiqlashtirilgan jarayonda ishlaydi.',
    achievements: ['Suv ombori va to‘g‘on loyihalash', 'Turar joy va jamoat binolari', 'Stadion va sport inshootlari', 'BIM, smeta va texnik nazorat'],
    mapTitle: 'O‘zbekiston bo‘yicha loyiha tarmog‘i va xalqaro standartlar.',
    mapText: 'Toshkent, Samarqand, Buxoro, Farg‘ona vodiysi va tog‘ havzalarida suv ombori, uy-joy, stadion va infratuzilma loyihalari.',
    servicesTitle: 'Asosiy yo‘nalishlar',
    servicesSubtitle: 'Suv, bino va qurilish uchun yagona jamoa.',
    services: [
      ['Suv omborlari', 'Suv ombori, to‘g‘on, suv tashlagich, irrigatsiya kanali va suv ta’minoti tarmoqlari.'],
      ['Arxitektura va binolar', 'Zamonaviy turar joylar, ofislar, maktablar, shifoxonalar va komplekslar.'],
      ['Stadion muhandisligi', 'Sport arenalari, tom konstruksiyasi, tomoshabin oqimi, tarmoqlar va xavfsizlik.'],
      ['Qurilish konsaltingi', 'BIM muvofiqlashtirish, narx nazorati, texnik nazorat va loyiha boshqaruvi.'],
    ],
    video: {
      eyebrow: 'Loyiha yaratilishi',
      title: 'Geodeziyadan qurilish maydonigacha.',
      text: 'Bu cinematic blok yer ma’lumotlari, eskizlar, BIM model, suv ombori ishlari, beton konstruksiyalar va tayyor binolar jarayonini ko‘rsatadi.',
      badge: 'Loyiha - BIM - Qurilish',
    },
    featured: 'Tanlangan loyihalar',
    featuredTitle: 'Odamlar uchun foydali suv va bino loyihalari.',
    partners: 'Hamkorlar',
    testimonial: '"AquaBuild suv ombori, uy-joy va sport inshootlarini bitta aniq, qurilishi oson loyihaga aylantirdi."',
    testimonialAuthor: 'Dilshod Rakhimov, Shahar rivojlantirish direktori',
    proofOne: 'Tenderdan oldin mustaqil texnik ko‘rik yakunlandi.',
    proofTwo: 'BIM tekshiruvlari qayta loyihalashni 38.4% kamaytirdi.',
    ctaTitle: 'Suv ombori, bino yoki stadion loyihangizni aniq texnik topshiriqdan boshlang.',
    ctaText: 'Manzil, loyiha turi va sig‘imni yuboring. Muhandislarimiz birinchi texnik yo‘l va hujjatlar ro‘yxatini tayyorlaydi.',
    footerText: 'Suv omborlari, to‘g‘onlar, turar joylar, stadionlar, jamoat binolari va qurilish nazorati uchun muhandislik loyihalash kompaniyasi.',
    offices: 'Toshkent - Samarqand - Dubay - Syurix',
    globalWork: 'Xalqaro ishlar',
    footerGroups: ['Studiya', 'Yo‘nalishlar', 'Aloqa'],
    projectLabels: ['Ko‘lami', 'Dastur'],
    projectAlt: 'loyiha',
    workflow: {
      eyebrow: 'Muhandislik jarayoni',
      title: 'Bitta qaror zanjiri, kechikishlar kamroq.',
      steps: ['Gidrologiya', 'Geologiya', 'Inshoot turi', 'Suv tashlagich', 'BIM model', 'Xavfsizlik ishi'],
    },
    projectPreview: {
      title: 'Loyihani ko‘rib chiqish uchun 3D ko‘rinishlar',
      text: 'Model maydoni suv ombori geometriyasi, bino konstruksiyalari, stadion, kirish yo‘llari va tarmoqlarni bitta muvofiqlashtirish ko‘rinishida birlashtiradi.',
    },
    techItems: [
      ['AI monitoring tizimlari', 'Konstruksiya, suv bosimi, siljish va qurilish jarayonidagi og‘ishlarni aniqlash.'],
      ['Dron inspeksiyasi', 'Maydon geodeziyasi, fasad tekshiruvi, yer ishlari va xavfsizlik nazorati.'],
      ['Sun’iy yo‘ldosh xaritalash', 'Havza o‘zgarishi, yer foydalanishi, kirish yo‘llari va loyiha muhitini tahlil qilish.'],
      ['Aqlli sensorlar', 'Suv sathi, deformatsiya, ob-havo, energiya va bino ishlash ko‘rsatkichlari.'],
      ['GIS tizimlari', 'Yer, tarmoqlar, xavf zonalari va favqulodda kirish uchun qaror qatlamlari.'],
      ['BIM va raqamli egizaklar', 'Jadval, narx, xavf va ekspluatatsiya ma’lumotlariga ulangan federativ modellar.'],
    ],
    chartTitle: 'Interaktiv statistika',
    chartText: 'Raqamli panellar loyiha jarayoni, xavfsizlik chegaralari, narx signallari va muhandislik qarorlarini bitta tushunarli ko‘rinishda beradi.',
    pageHero: {
      about: ['Kompaniya haqida', 'Suv infratuzilmasi, binolar va jamoat makonlari dizaynerlari.', 'Kompaniyamiz xavfsiz, chiroyli va qurilishi mumkin bo‘lgan loyihalar uchun muhandislik aniqligi va arxitektura tafakkurini birlashtiradi.'],
      services: ['Xizmatlar', 'Suv omborlari, uylar, stadionlar va infratuzilma uchun to‘liq loyiha xizmatlari.', 'Konsepsiya, hisob-kitob, BIM model, chizma, smeta va nazorat rejalarini tayyorlaymiz.'],
      projects: ['Loyihalar', 'Suv omborlari, binolar va sport infratuzilmasi portfeli.', 'Har bir loyiha maydon ma’lumoti, muhandislik parametri va qurilish mantiqini o‘z ichiga oladi.'],
      technologies: ['Texnologiyalar', 'BIM, sensorlar, GIS va raqamli nazorat.', 'Zamonaviy vositalar dizayn qarorlarini aniq va oson muvofiqlashtiriladigan qiladi.'],
      safety: ['Xavfsizlik', 'To‘g‘on, bino, stadion va qurilish maydoni xavfsizligi.', 'Gidravlik xavf, konstruktiv barqarorlik, yong‘in xavfsizligi va evakuatsiyani baholaymiz.'],
      sustainability: ['Barqarorlik', 'Suv, energiya va shahar hayoti uchun mas’uliyatli dizayn.', 'Loyihalarimiz chiqindini kamaytiradi, suvni tejaydi va iqlimga moslashadi.'],
      news: ['Yangiliklar', 'Loyiha yangiliklari va muhandislik maqolalari.', 'Suv infratuzilmasi, arxitektura, BIM va qurilish innovatsiyalari haqida qisqa maqolalar.'],
      careers: ['Karyera', 'Haqiqiy infratuzilma loyihalaydigan jamoaga qo‘shiling.', 'Arxitektorlar, muhandislar, gidrologlar, BIM mutaxassislari va menejerlarni izlaymiz.'],
      contact: ['Aloqa', 'Nima qurmoqchi ekaningizni ayting.', 'Sizni kerakli muhandis bilan bog‘laymiz va keyingi loyiha bosqichini aniqlaymiz.'],
    },
  },
  ru: {
    company: 'AquaBuild Engineering',
    tagline: 'Водохранилища, здания и общественная инфраструктура',
    nav: {
      home: 'Главная',
      about: 'О компании',
      services: 'Услуги',
      projects: 'Проекты',
      technologies: 'Технологии',
      safety: 'Безопасность',
      sustainability: 'Экология',
      news: 'Новости',
      careers: 'Карьера',
      contact: 'Контакты',
    },
    actions: {
      request: 'Оставить проект',
      projects: 'Смотреть проекты',
      services: 'Услуги',
      contact: 'Связаться',
      apply: 'Откликнуться',
      read: 'Читать',
      send: 'Отправить',
    },
    hero: {
      eyebrow: 'Гидротехника, гражданское и архитектурное проектирование',
      title: 'Проектируем водохранилища, дома, стадионы и устойчивые города.',
      text: 'AquaBuild Engineering разрабатывает водохранилища, гидротехнические сооружения, жилые дома, спортивные арены и общественные объекты от концепции до строительного надзора.',
      caption: 'Единая BIM-модель: водохранилище, здания, стадион, дороги и инженерные сети в одном пространстве.',
    },
    stats: [
      ['18', 'лет в проектировании воды и гражданской инфраструктуры'],
      ['126', 'проектов водохранилищ, зданий и стадионов'],
      ['3.4B m3', 'изученной и спроектированной емкости воды'],
      ['41%', 'быстрее координация через BIM и цифровую проверку'],
    ],
    achievementsTitle: 'Понятный проект для сложного строительства.',
    achievementsText: 'Мы объединяем архитекторов, гидрологов, инженеров-конструкторов и консультантов по строительству в одном процессе.',
    achievements: ['Проектирование водохранилищ и плотин', 'Жилые и общественные здания', 'Стадионы и спортивные сооружения', 'BIM, сметы и технический надзор'],
    mapTitle: 'Проектная сеть по Узбекистану и международные стандарты.',
    mapText: 'Активные проекты водохранилищ, жилья, стадионов и инфраструктуры в Ташкенте, Самарканде, Бухаре, Ферганской долине и горных водосборах.',
    servicesTitle: 'Основные направления',
    servicesSubtitle: 'Одна команда для воды, зданий и строительства.',
    services: [
      ['Водохранилища', 'Планирование водохранилищ, плотины, водосбросы, ирригационные каналы и сети водоснабжения.'],
      ['Архитектура и здания', 'Современные жилые дома, офисы, школы, больницы и многофункциональные комплексы.'],
      ['Стадионы', 'Спортивные арены, потоки зрителей, кровельные конструкции, сети и безопасность.'],
      ['Строительный консалтинг', 'BIM-координация, контроль стоимости, технический надзор и управление проектом.'],
    ],
    video: {
      eyebrow: 'Видео о создании проекта',
      title: 'От съемки участка до строительства.',
      text: 'Короткий cinematic-блок показывает путь от данных участка и эскизов к BIM-моделям, работам на водохранилище, бетонным конструкциям и готовым зданиям.',
      badge: 'Проект - BIM - Строительство',
    },
    featured: 'Избранные проекты',
    featuredTitle: 'Проекты воды и зданий, созданные для реальных людей.',
    partners: 'Работаем с',
    testimonial: '"AquaBuild превратил сложную программу - водохранилище, жилье и спортобъекты - в ясный проект, который подрядчики смогли строить."',
    testimonialAuthor: 'Дилшод Рахимов, директор по городскому развитию',
    proofOne: 'Независимая техническая проверка завершена до публикации тендера.',
    proofTwo: 'BIM-проверка снизила переработки на 38.4%.',
    ctaTitle: 'Начните проект водохранилища, дома или стадиона с понятного техзадания.',
    ctaText: 'Отправьте локацию, тип объекта и ожидаемую мощность. Наши инженеры подготовят первый технический маршрут и список документов.',
    footerText: 'Инженерная компания по проектированию водохранилищ, плотин, жилых домов, стадионов, общественных зданий и строительному надзору.',
    offices: 'Ташкент - Самарканд - Дубай - Цюрих',
    globalWork: 'Международная работа',
    footerGroups: ['Студия', 'Экспертиза', 'Связь'],
    projectLabels: ['Масштаб', 'Программа'],
    projectAlt: 'проект',
    workflow: {
      eyebrow: 'Инженерный процесс',
      title: 'Единая цепочка решений, меньше поздних сюрпризов.',
      steps: ['Гидрология', 'Геология', 'Тип сооружения', 'Водосброс', 'BIM-модель', 'Обоснование безопасности'],
    },
    projectPreview: {
      title: '3D-просмотры для проверки проекта',
      text: 'Модель объединяет геометрию водохранилища, конструкции зданий, стадион, подъездные дороги и инженерные сети в одном координационном виде.',
    },
    techItems: [
      ['AI-системы мониторинга', 'Выявление отклонений в конструкциях, давлении воды, перемещениях и ходе строительства.'],
      ['Инспекция дронами', 'Точная съемка площадки, проверка фасадов, контроль земляных работ и безопасности.'],
      ['Спутниковое картирование', 'Анализ водосбора, землепользования, подъездов и контекста проекта.'],
      ['Умные датчики', 'Телеметрия уровня воды, деформаций, погоды, энергии и работы здания.'],
      ['GIS-системы', 'Слои решений для земли, сетей, зон риска и аварийного доступа.'],
      ['BIM и цифровые двойники', 'Федеративные модели, связанные с графиком, стоимостью, рисками и эксплуатацией.'],
    ],
    chartTitle: 'Интерактивная статистика',
    chartText: 'Цифровые панели показывают ход проекта, пороги безопасности, сигналы стоимости и инженерные решения в одном понятном виде.',
    pageHero: {
      about: ['О компании', 'Проектировщики водной инфраструктуры, зданий и общественных пространств.', 'Мы объединяем инженерную точность и архитектурное мышление, чтобы проекты были безопасными, красивыми и реально строились.'],
      services: ['Услуги', 'Полный проектный цикл для водохранилищ, домов, стадионов и инфраструктуры.', 'Готовим концепции, расчеты, BIM-модели, чертежи, сметы и планы надзора.'],
      projects: ['Проекты', 'Портфолио водохранилищ, зданий и спортивной инфраструктуры.', 'Каждый проект включает данные участка, инженерные параметры, логику строительства и эксплуатацию.'],
      technologies: ['Технологии', 'BIM, датчики, GIS и цифровой контроль для понятных проектов.', 'Современные инструменты делают проектные решения видимыми, измеримыми и легко согласуемыми.'],
      safety: ['Безопасность', 'Безопасность плотин, зданий, стадионов и стройплощадок.', 'Оцениваем гидравлические риски, устойчивость конструкций, пожарную безопасность, эвакуацию и аварийные планы.'],
      sustainability: ['Экология', 'Ответственное проектирование для воды, энергии и городской жизни.', 'Наши решения уменьшают отходы, экономят воду, улучшают комфорт и учитывают климат.'],
      news: ['Новости', 'Новости проектов и инженерные заметки.', 'Короткие статьи о водной инфраструктуре, архитектуре, BIM и строительных инновациях.'],
      careers: ['Карьера', 'Присоединяйтесь к команде, которая проектирует настоящую инфраструктуру.', 'Мы ищем архитекторов, инженеров, гидрологов, BIM-специалистов и менеджеров строительства.'],
      contact: ['Контакты', 'Расскажите, что вы хотите построить.', 'Мы подключим нужного инженера и определим следующий шаг проектирования.'],
    },
  },
};

const baseProjects = [
  {
    title: { en: 'Mountain Reservoir', uz: 'Tog‘ suv ombori', ru: 'Горное водохранилище' },
    country: { en: 'Uzbekistan', uz: 'O‘zbekiston', ru: 'Узбекистан' },
    year: '2025',
    height: { en: '82 m', uz: '82 m', ru: '82 м' },
    volume: { en: '410M m3', uz: '410 mln m3', ru: '410 млн м3' },
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: { en: 'Residential Quarter', uz: 'Turar joy mavzesi', ru: 'Жилой квартал' },
    country: { en: 'Tashkent', uz: 'Toshkent', ru: 'Ташкент' },
    year: '2024',
    height: { en: '22 floors', uz: '22 qavat', ru: '22 этажа' },
    volume: { en: '148,000 m2', uz: '148 000 m2', ru: '148 000 м2' },
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: { en: 'National Stadium', uz: 'Milliy stadion', ru: 'Национальный стадион' },
    country: { en: 'Kazakhstan', uz: 'Qozog‘iston', ru: 'Казахстан' },
    year: '2023',
    height: { en: '42,000 seats', uz: '42 000 o‘rin', ru: '42 000 мест' },
    volume: { en: 'Roof 64,000 m2', uz: 'Tom 64 000 m2', ru: 'Кровля 64 000 м2' },
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1600&q=80',
  },
];

export const projects = baseProjects.map((project) => ({
  ...project,
  title: project.title.en,
  country: project.country.en,
  height: project.height.en,
  volume: project.volume.en,
}));

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('aquabuild-lang') || 'en');
  useEffect(() => {
    localStorage.setItem('aquabuild-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);
  return <I18nContext.Provider value={{ lang, setLang, t: translations[lang] }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}

export function useContent() {
  const { lang, t } = useI18n();
  return {
    t,
    stats: t.stats,
    services: t.services,
    projects: baseProjects.map((project) => ({
      ...project,
      title: project.title[lang],
      country: project.country[lang],
      height: project.height[lang],
      volume: project.volume[lang],
    })),
  };
}

export function setRoute(route) {
  window.history.pushState({}, '', `#${route}`);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function Reveal({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({ value, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const numeric = parseFloat(value);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return undefined;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / 1400, 1);
      setCount(Math.round(numeric * p * 10) / 10);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [numeric, inView]);
  const suffix = value.replace(String(numeric), '');
  return (
    <motion.div ref={ref} className="stat" whileHover={{ y: -4 }}>
      <strong>{Number.isInteger(numeric) ? Math.round(count) : count}{suffix}</strong>
      <span>{label}</span>
    </motion.div>
  );
}

export function WorldMap() {
  const { lang, t } = useI18n();
  const labels = {
    en: {
      title: 'Uzbekistan delivery map',
      legend: ['Reservoir', 'Architecture', 'Hydropower'],
      sites: [
        ['Tashkent', 'HQ + public buildings'],
        ['Samarkand', 'housing + stadium'],
        ['Bukhara', 'water supply'],
        ['Fergana', 'irrigation systems'],
        ['Chimgan', 'mountain reservoir'],
        ['Termez', 'flood protection'],
      ],
    },
    uz: {
      title: 'O‘zbekiston loyiha xaritasi',
      legend: ['Suv ombori', 'Arxitektura', 'Gidroenergiya'],
      sites: [
        ['Toshkent', 'ofis + jamoat binolari'],
        ['Samarqand', 'uy-joy + stadion'],
        ['Buxoro', 'suv ta’minoti'],
        ['Farg‘ona', 'irrigatsiya tizimlari'],
        ['Chimgan', 'tog‘ suv ombori'],
        ['Termiz', 'toshqindan himoya'],
      ],
    },
    ru: {
      title: 'Карта проектов Узбекистана',
      legend: ['Водохранилище', 'Архитектура', 'Гидроэнергия'],
      sites: [
        ['Ташкент', 'офис + общественные здания'],
        ['Самарканд', 'жильё + стадион'],
        ['Бухара', 'водоснабжение'],
        ['Фергана', 'ирригационные системы'],
        ['Чимган', 'горное водохранилище'],
        ['Термез', 'защита от паводков'],
      ],
    },
  }[lang];
  const cities = [
    { key: 'tashkent', x: 600, y: 122, type: 'architecture', index: 0 },
    { key: 'samarkand', x: 390, y: 182, type: 'architecture', index: 1 },
    { key: 'bukhara', x: 258, y: 176, type: 'reservoir', index: 2 },
    { key: 'fergana', x: 650, y: 146, type: 'reservoir', index: 3 },
    { key: 'chimgan', x: 584, y: 94, type: 'hydropower', index: 4 },
    { key: 'termez', x: 432, y: 254, type: 'reservoir', index: 5 },
  ];
  return (
    <div className="map-panel">
      <div className="uz-map-head">
        <Globe2 size={26} />
        <span>{labels.title}</span>
      </div>
      <div className="uzbekistan-map" aria-label={labels.title}>
        <svg viewBox="0 0 720 320" role="img">
          <defs>
            <linearGradient id="uzFill" x1="80" y1="70" x2="650" y2="260" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C9E9F7" stopOpacity="0.92" />
              <stop offset="0.52" stopColor="#5FB4D9" stopOpacity="0.62" />
              <stop offset="1" stopColor="#1376A6" stopOpacity="0.76" />
            </linearGradient>
            <filter id="mapGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path className="uz-shadow" d="M44 170L88 142L148 148L178 124L246 134L286 104L356 116L392 96L462 104L500 78L556 96L602 80L674 118L646 152L694 176L642 202L588 190L548 218L488 208L454 238L384 230L344 258L280 238L238 250L188 216L130 222L96 196L48 202Z" />
          <path className="uz-shape" d="M44 160L88 132L148 138L178 114L246 124L286 94L356 106L392 86L462 94L500 68L556 86L602 70L674 108L646 142L694 166L642 192L588 180L548 208L488 198L454 228L384 220L344 248L280 228L238 240L188 206L130 212L96 186L48 192Z" />
          <path className="uz-river" d="M100 177C186 156 248 174 326 154C410 132 472 137 548 116C590 104 630 103 674 116" />
          <path className="uz-route" d="M258 176C315 174 348 184 390 182C458 178 528 148 600 122" />
          <path className="uz-route route-secondary" d="M584 94C558 132 498 190 432 254" />
          {cities.map((city) => {
            const [cityName, detail] = labels.sites[city.index];
            return (
              <g className={`uz-city ${city.type}`} transform={`translate(${city.x} ${city.y})`} key={city.key}>
                <circle className="city-pulse" r="18" />
                <circle className="city-dot" r="7" />
                <text x="16" y="-6">{cityName}</text>
                <text className="city-detail" x="16" y="12">{detail}</text>
              </g>
            );
          })}
        </svg>
        <div className="uz-map-legend">
          {labels.legend.map((item, index) => <span key={item} className={`legend-${index}`}>{item}</span>)}
        </div>
      </div>
      <p>{t.mapText}</p>
    </div>
  );
}

export function ProjectCard({ project }) {
  const { t } = useI18n();
  return (
    <motion.article className="project-card" whileHover={{ y: -10, rotateX: 1.5 }} transition={{ type: 'spring', stiffness: 180, damping: 18 }}>
      <img src={project.image} alt={`${project.title} ${t.projectAlt}`} loading="lazy" />
      <div>
        <h3>{project.title}</h3>
        <p>{project.country} - {project.year}</p>
        <dl>
          <div><dt>{t.projectLabels[0]}</dt><dd>{project.height}</dd></div>
          <div><dt>{t.projectLabels[1]}</dt><dd>{project.volume}</dd></div>
        </dl>
      </div>
    </motion.article>
  );
}

export function CTA() {
  const { t } = useI18n();
  return (
    <section className="cta-section">
      <Reveal>
        <span className="eyebrow">{t.actions.contact}</span>
        <h2>{t.ctaTitle}</h2>
        <p>{t.ctaText}</p>
        <button className="primary magnetic" onClick={() => setRoute('contact')}>{t.actions.contact} <ArrowRight size={18} /></button>
      </Reveal>
    </section>
  );
}

export function TestimonialProof() {
  const { t } = useI18n();
  return (
    <section className="section testimonials">
      <Reveal className="quote-large">
        <p>{t.testimonial}</p>
        <span>{t.testimonialAuthor}</span>
      </Reveal>
      <Reveal className="quote-stack">
        <div><ShieldCheck size={22} /><p>{t.proofOne}</p></div>
        <div><BarChart3 size={22} /><p>{t.proofTwo}</p></div>
      </Reveal>
    </section>
  );
}
