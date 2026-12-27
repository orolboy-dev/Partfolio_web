export const getExperience = (lang = "uz") => {
  const start = new Date(2026, 0, 1);
  const now = new Date();

  let totalMonths =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth());
  if (totalMonths < 0) totalMonths = 0;

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (lang === "ru") {
    return years > 0 ? `${years} г. ${months} мес.` : `${months} мес.`;
  }
  if (lang === "en") {
    return years > 0 ? `${years} yr ${months} mo` : `${months} mo`;
  }
  return years > 0 ? `${years} yil ${months} oy` : `${months} oy`;
};

export const translations = {
  uz: {
    nav: {
      about: "Men haqimda",
      services: "Xizmatlar",
      projects: "Loyihalar",
      contact: "Bog‘lanish",
    },
    hero: {
      name: "O'rolboy Jumanazarov",
      role: "Web Dasturchi",
      subtitle: "Har qanday turdagi zamonaviy va tezkor veb-saytlarni yarataman.",
      experienceLabel: "Tajriba",
      copied: "Nusxalandi!",
    },
    about: {
      title: "MEN HAQIMDA",
      text: "Men O'rolboy Jumanazarov — toza kod, zamonaviy interfeys va tezkor ishlashga e’tibor qaratadigan veb-dasturchiman. React.js, Node.js va Python (Telegram botlar) yordamida bizneslar va shaxsiy loyihalar uchun funksional yechimlar yarataman.",
      cta: "Bog‘lanish",
      certificate: {
        label: "Sertifikat",
        title: "Claude Academy Completion Badge",
        verifyText: "Tasdiqlash",
        url: "https://academy.claude.com/verify/22b3eb8f118f40470c76499fe1f2c70f",
      },
    },
    services: {
      title: "XIZMATLAR",
      items: [
        {
          num: "01",
          title: "FRONTEND DASTURLASH",
          desc: "React.js va Tailwind CSS yordamida barcha qurilmalarga mos, tez va zamonaviy interfeyslar.",
        },
        {
          num: "02",
          title: "BACKEND DASTURLASH",
          desc: "Node.js va Express.js orqali xavfsiz, tezkor REST API va server arxitekturasi.",
        },
        {
          num: "03",
          title: "FULL-STACK VEB-SAYTLAR",
          desc: "G‘oyadan boshlab to‘liq tayyor, ishga tushirishga shay veb-ilovalar yaratish.",
        },
        {
          num: "04",
          title: "TELEGRAM BOTLAR",
          desc: "Python tilida biznes jarayonlarini avtomatlashtiruvchi qulay Telegram botlar.",
        },
        {
          num: "05",
          title: "OPTIMIZATSIYA VA QO‘LLAB-QUVVATLASH",
          desc: "Sayt tezligini oshirish, SEO sozlash va mavjud loyihalarni yangilab borish.",
        },
      ],
    },
    projects: {
      title: "LOYIHALAR",
      liveBtn: "Loyihani ko‘rish",
      items: [
        {
          num: "01",
          name: "Hamshira imtihoni — 1-toifa tizimi",
          liveUrl: "https://toifa.vercel.app/",
          desc: "Testdan oldingi tayyorgarlik, 40 ta savollik imtihon rejimi, audio darslar va reyting jadvalini o‘z ichiga olgan tayyorgarlik platformasi.",
          mainImg: "/image1.png",
          subImg1: "/image_toifa.png",
          subImg2: "/image2.png",
        },
        {
          num: "02",
          name: "SpeakBridge AI",
          liveUrl: "https://speakbridge-ai-mu.vercel.app/",
          desc: "Listening, Reading, Writing, Speaking va Mock Exam bo‘limlari, natijalar tahlili hamda AI yordamida ingliz tilini o‘rganish platformasi.",
          mainImg: "/image10.png",
          subImg1: "/image11.png",
          subImg2: "/image12.png",
        },
        {
          num: "03",
          name: "Dev Assistant — Telegram bot",
          liveUrl: "https://t.me/dev_assistant_uz_bot",
          desc: "Dasturchilar uchun yordamchi Telegram bot. Botni Telegram’da ochib, to‘g‘ridan-to‘g‘ri sinab ko‘ring.",
          mainImg: "/bot.png",
          subImg1: "/bot1.png",
          subImg2: "",
        },
        {
          num: "04",
          name: "O‘choq & Olov — Restoran",
          liveUrl: "https://restaurants-seven-zeta.vercel.app/",
          desc: "Zamonaviy restoran uchun veb-sayt: onlayn stol band qilish va menyu bo‘limi.",
          badge: "Demo",
          mainImg: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80",
          subImg1: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=80",
          subImg2: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80",
        },
      ],
    },
    footer: {
      rights: "Barcha huquqlar himoyalangan.",
      ctaTitle: "Birgalikda loyiha quramizmi?",
    },
  },

  ru: {
    nav: {
      about: "Обо мне",
      services: "Услуги",
      projects: "Проекты",
      contact: "Контакты",
    },
    hero: {
      name: "Уролбой Жуманазаров",
      role: "Веб-разработчик",
      subtitle: "Создаю любые современные и быстрые веб-сайты.",
      experienceLabel: "Опыт",
      copied: "Скопировано!",
    },
    about: {
      title: "ОБО МНЕ",
      text: "Я Уролбой Жуманазаров — веб-разработчик, делающий акцент на чистом коде, современном интерфейсе и скорости работы. Создаю функциональные решения на React.js, Node.js и Python (Telegram-боты).",
      cta: "Связаться",
      certificate: {
        label: "Сертификат",
        title: "Claude Academy Completion Badge",
        verifyText: "Проверить",
        url: "https://academy.claude.com/verify/22b3eb8f118f40470c76499fe1f2c70f",
      },
    },
    services: {
      title: "УСЛУГИ",
      items: [
        {
          num: "01",
          title: "FRONTEND-РАЗРАБОТКА",
          desc: "Адаптивные, быстрые и современные интерфейсы на React.js и Tailwind CSS.",
        },
        {
          num: "02",
          title: "BACKEND-РАЗРАБОТКА",
          desc: "Надежные REST API и серверная архитектура на Node.js и Express.js.",
        },
        {
          num: "03",
          title: "FULL-STACK САЙТЫ",
          desc: "Полноценные веб-приложения с нуля до готового запуска.",
        },
        {
          num: "04",
          title: "TELEGRAM-БОТЫ",
          desc: "Автоматизация бизнес-процессов и удобные боты на Python.",
        },
        {
          num: "05",
          title: "ОПТИМИЗАЦИЯ И ПОДДЕРЖКА",
          desc: "Ускорение загрузки, SEO и развитие существующих проектов.",
        },
      ],
    },
    projects: {
      title: "ПРОЕКТЫ",
      liveBtn: "Открыть проект",
      items: [
        {
          num: "01",
          name: "Экзамен медсестёр — 1-я категория",
          liveUrl: "https://toifa.vercel.app/",
          desc: "Платформа подготовки с предварительным обучением, экзаменом из 40 вопросов, аудиоуроками и таблицей рейтинга.",
          mainImg: "/image1.png",
          subImg1: "/image_toifa.png",
          subImg2: "/image2.png",
        },
        {
          num: "02",
          name: "SpeakBridge AI",
          liveUrl: "https://speakbridge-ai-mu.vercel.app/",
          desc: "Платформа для изучения английского языка с AI, разделами Listening, Reading, Writing, Speaking, Mock Exam и аналитикой результатов.",
          mainImg: "/image10.png",
          subImg1: "/image11.png",
          subImg2: "/image12.png",
        },
        {
          num: "03",
          name: "Dev Assistant — Telegram-бот",
          liveUrl: "https://t.me/dev_assistant_uz_bot",
          desc: "Помощник для разработчиков в Telegram. Откройте бота и попробуйте прямо в мессенджере.",
          mainImg: "/bot.png",
          subImg1: "/bot1.png",
          subImg2: "",
        },
        {
          num: "04",
          name: "O‘choq & Olov — Ресторан",
          liveUrl: "https://restaurants-seven-zeta.vercel.app/",
          desc: "Сайт для современного ресторана: онлайн-бронирование столов и меню.",
          badge: "Демо",
          mainImg: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80",
          subImg1: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=80",
          subImg2: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80",
        },
      ],
    },
    footer: {
      rights: "Все права защищены.",
      ctaTitle: "Создадим проект вместе?",
    },
  },

  en: {
    nav: {
      about: "About",
      services: "Services",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      name: "O'rolboy Jumanazarov",
      role: "Web Developer",
      subtitle: "I build any type of modern and fast websites.",
      experienceLabel: "Experience",
      copied: "Copied!",
    },
    about: {
      title: "ABOUT ME",
      text: "I'm O'rolboy Jumanazarov — a web developer focused on clean code, modern interfaces, and fast performance. I build functional solutions using React.js, Node.js, and Python (Telegram bots).",
      cta: "Contact Me",
      certificate: {
        label: "Certificate",
        title: "Claude Academy Completion Badge",
        verifyText: "Verify",
        url: "https://academy.claude.com/verify/22b3eb8f118f40470c76499fe1f2c70f",
      },
    },
    services: {
      title: "SERVICES",
      items: [
        {
          num: "01",
          title: "FRONTEND DEVELOPMENT",
          desc: "Responsive, fast, and modern interfaces using React.js and Tailwind CSS.",
        },
        {
          num: "02",
          title: "BACKEND DEVELOPMENT",
          desc: "Secure REST APIs and scalable server architecture with Node.js & Express.js.",
        },
        {
          num: "03",
          title: "FULL-STACK WEBSITES",
          desc: "Complete web applications built from scratch to production launch.",
        },
        {
          num: "04",
          title: "TELEGRAM BOTS",
          desc: "Custom Python automation and convenient Telegram bots for businesses.",
        },
        {
          num: "05",
          title: "PERFORMANCE & OPTIMIZATION",
          desc: "Speed optimization, SEO basics, and continuous project maintenance.",
        },
      ],
    },
    projects: {
      title: "PROJECTS",
      liveBtn: "Live Project",
      items: [
        {
          num: "01",
          name: "Nurse Exam — Category 1 System",
          liveUrl: "https://toifa.vercel.app/",
          desc: "Exam preparation platform featuring pre-exam study materials, a 40-question test mode, audio lessons, and a leaderboard.",
          mainImg: "/image1.png",
          subImg1: "/image_toifa.png",
          subImg2: "/image2.png",
        },
        {
          num: "02",
          name: "SpeakBridge AI",
          liveUrl: "https://speakbridge-ai-mu.vercel.app/",
          desc: "AI-powered English learning platform with Listening, Reading, Writing, Speaking, Mock Exam sections, and progress analytics.",
          mainImg: "/image10.png",
          subImg1: "/image11.png",
          subImg2: "/image12.png",
        },
        {
          num: "03",
          name: "Dev Assistant — Telegram Bot",
          liveUrl: "https://t.me/dev_assistant_uz_bot",
          desc: "A developer assistant Telegram bot. Open it in Telegram and try it right away.",
          mainImg: "/bot.png",
          subImg1: "/bot1.png",
          subImg2: "",
        },
        {
          num: "04",
          name: "O‘choq & Olov — Restaurant",
          liveUrl: "https://restaurants-seven-zeta.vercel.app/",
          desc: "Website for a modern restaurant with online table booking and a menu section.",
          badge: "Demo",
          mainImg: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80",
          subImg1: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=80",
          subImg2: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80",
        },
      ],
    },
    footer: {
      rights: "All rights reserved.",
      ctaTitle: "Let's build something together!",
    },
  },
};

export const techStack = [
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "Git",
  "GitHub",
  "Postman",
  "Python (Bots)",
];

export const skillsTitle = {
  uz: "MENING KO‘NIKMALARIM",
  ru: "МОИ НАВЫКИ",
  en: "MY SKILLS",
};

export const skillsList = [
  { name: "HTML", level: 98 },
  { name: "CSS / Tailwind CSS", level: 95 },
  { name: "JavaScript (ES6+)", level: 78 },
  { name: "React.js", level: 80 },
  { name: "Node.js & Express.js", level: 68 },
  { name: "Python (Telegram Bots)", level: 74 },
  { name: "Git & GitHub", level: 82 },
  { name: "Postman", level: 72 },
];

export const marqueeImages = [
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&q=80",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700&q=80",
  "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=700&q=80",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80",
  "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=700&q=80",
];

export const contactInfo = {
  email: "jumanazarovorol67@gmail.com",
  github: "https://github.com/orolboy-dev",
  telegram: "https://t.me/dev_assistant_uz_bot",
};

export const heroCreative = {
  uz: {
    status: "Loyihalarga ochiqman",
    highlights: ["Toza arxitektura", "Tezkor UI", "REST API", "Telegram Botlar"],
    stats: [
      { value: "04+", label: "Loyiha" },
      { value: "UZ/RU/EN", label: "3 til" },
      { value: "Full-Stack", label: "+ Bots" },
    ],
  },
  ru: {
    status: "Открыт к проектам",
    highlights: ["Чистый код", "Быстрый UI", "REST API", "Telegram-боты"],
    stats: [
      { value: "04+", label: "Проекта" },
      { value: "UZ/RU/EN", label: "3 языка" },
      { value: "Full-Stack", label: "+ Bots" },
    ],
  },
  en: {
    status: "Available for work",
    highlights: ["Clean code", "Fast UI", "REST APIs", "Telegram Bots"],
    stats: [
      { value: "04+", label: "Projects" },
      { value: "UZ/RU/EN", label: "3 langs" },
      { value: "Full-Stack", label: "+ Bots" },
    ],
  },
};