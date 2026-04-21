const kkDictionary = {
  common: {
    appName: "Sana платформасы",
    shell: {
      language: "Тіл",
      notifications: "Хабарламалар",
      quickActions: "Жылдам әрекеттер",
      viewAll: "Барлығын көру",
<<<<<<< HEAD
      mockGuardNote:
        "Рөлдік тексерулер қазірдің өзінде дайын, кейін нақты auth backend қосылады.",
=======
      mockGuardNote: "Рөлдік тексерулер қазірдің өзінде дайын, кейін нақты auth backend қосылады.",
>>>>>>> feat/contracts-suppliers-actions
      roleTitles: {
        public: "Ашық аймақ",
        employee: "Қызметкер кабинеті",
        hr: "HR және менеджер аймағы",
        admin: "Әкімші аймағы",
      },
    },
    actions: {
      create: "Құру",
      save: "Сақтау",
      cancel: "Бас тарту",
      edit: "Өңдеу",
      delete: "Жою",
      open: "Ашу",
      close: "Жабу",
      retry: "Қайталау",
      resetFilters: "Сүзгілерді тазалау",
      import: "Импорт",
      back: "Артқа",
      submit: "Жіберу",
      signIn: "Кіру",
      send: "Жіберу",
      apply: "Қолдану",
    },
    table: {
      noData: "Әзірге жазба жоқ.",
      actions: "Әрекеттер",
    },
    states: {
      loading: "Жүктелуде",
      empty: "Әзірге бос",
      success: "Сәтті",
      draft: "Нобай",
      active: "Белсенді",
      inactive: "Белсенді емес",
      planned: "Жоспарланған",
      completed: "Аяқталды",
    },
    placeholders: {
      moduleReady:
        "Бұл модуль үшін маршрут, shell және кеңейту нүктелері дайын, сондықтан команда кейін нақты backend-ті оңай қоса алады.",
      roleGuard:
        "Нақты middleware және server guard осы аймаққа page composition құрылымын бұзбай қосылады.",
      integrations:
        "SAP, 1C, Outlook, SCORM, видео және хабарламалар адаптерлері infrastructure қабатында тұруы керек.",
      noNotifications: "Қазір шұғыл хабарлама жоқ.",
      assistant:
        "Кейін мұнда ИИ ассистент оркестрациясы, диалог тарихы және policy-бақылау қосылады.",
      certificates:
        "Сертификат генерациясы мен мерзімін бақылау есептер мен тыңдаушы профиліне қосылады.",
<<<<<<< HEAD
      organizations: "Мұнда ұйым иерархиясы, департаменттер және қосымша топтар дамиды.",
      users: "Бұл аймақта пайдаланушыларды басқару, RBAC және access lifecycle дамиды.",
      contracts: "Мұнда шарт скандары, бюджет игеруі және аналитика қосылады.",
=======
      organizations:
        "Мұнда ұйым иерархиясы, департаменттер және қосымша топтар дамиды.",
      users:
        "Бұл аймақта пайдаланушыларды басқару, RBAC және access lifecycle дамиды.",
      contracts:
        "Мұнда шарт скандары, бюджет игеруі және аналитика қосылады.",
>>>>>>> feat/contracts-suppliers-actions
      tests:
        "Тест конструкторы ранжирлеу, сәйкестендіру, толтыру, single/multi select, weighted answer және image hotspot қолдауы тиіс.",
      categories:
        "Категория ағаштары мен курс метадеректері әкімші аймағында орталықтандырылуы керек.",
      auditLogs:
        "Кейін аудит деректері actor, action, entity, timestamp және export сценарийлерін қамтиды.",
      featureFlags:
        "Feature toggle басқаруы осы жерде болуы керек, сонда модульдер рөлдер мен tenant бойынша қауіпсіз іске қосылады.",
    },
    dashboard: {
      welcome: "Корпоративтік оқытуға арналған масштабталатын frontend негізі",
      metrics: "Негізгі көрсеткіштер",
      recentActivity: "Соңғы белсенділік",
    },
    special: {
      scormTitle: "SCORM плеерінің заглушкасы",
<<<<<<< HEAD
      scormDescription:
        "SCORM 1.2 / 2004 іске қосу ағымдары мен progress оқиғаларына дайын.",
      videoTitle: "Қорғалған видео заглушкасы",
      videoDescription:
        "HLS ойнату, progress tracking және rewind шектеулері үшін резерв.",
=======
      scormDescription: "SCORM 1.2 / 2004 іске қосу ағымдары мен progress оқиғаларына дайын.",
      videoTitle: "Қорғалған видео заглушкасы",
      videoDescription: "HLS ойнату, progress tracking және rewind шектеулері үшін резерв.",
>>>>>>> feat/contracts-suppliers-actions
      eventsTitle: "Іс-шаралар күнтізбесінің заглушкасы",
      assessmentTitle: "360 бағалау заглушкасы",
      questsTitle: "Квест қозғалтқышының заглушкасы",
      reportsTitle: "Есеп дашбордының заглушкасы",
      notificationsTitle: "Хабарлама орталығының заглушкасы",
      assistantTitle: "Ассистент аймағының заглушкасы",
    },
  },
  auth: {
    login: {
      title: "Sana жүйесіне кіру",
      subtitle: "Қазір mock-flow қолданылып тұр, кейін SSO және JWT қосылады.",
      email: "Жұмыс email-ы",
      password: "Құпиясөз",
      role: "Рөл",
      forgotPassword: "Құпиясөзді ұмыттыңыз ба?",
      submit: "Жұмыс аймағын ашу",
    },
    forgotPassword: {
      title: "Қолжетімділікті қалпына келтіру",
      subtitle: "Бұл ағым email-токен мен телефон тексеруін қосуға дайын.",
      email: "Email",
      phone: "Телефон",
      submit: "Нұсқаулық жіберу",
    },
    sso: {
      title: "SSO callback",
      subtitle: "Бұл процесс SAML / OIDC жауаптарын өңдеуге дайын.",
      progress: "Бірыңғай кіру жауабы өңделуде.",
    },
  },
  navigation: {
    public: {
      login: "Кіру",
      forgotPassword: "Құпиясөзді қалпына келтіру",
      ssoCallback: "SSO callback",
    },
    employee: {
      dashboard: "Дашборд",
      courses: "Курстар",
      calendar: "Күнтізбе",
      certificates: "Сертификаттар",
      notifications: "Хабарламалар",
      quests: "Квесттер",
      assistant: "Ассистент",
    },
    hr: {
      dashboard: "Дашборд",
      applications: "Өтінімдер",
      learners: "Тыңдаушылар",
      assignments: "Тағайындаулар",
      events: "Іс-шаралар",
      surveys: "Сауалнамалар",
      reports: "Есептер",
      assessment360: "360 бағалау",
    },
    admin: {
      dashboard: "Дашборд",
      organizations: "Ұйымдар",
      providers: "Провайдерлер",
      contracts: "Шарттар",
      users: "Пайдаланушылар",
      courses: "Курстар",
      tests: "Тесттер",
      categories: "Санаттар",
      auditLogs: "Аудит",
      featureFlags: "Фича-флагтар",
      integrations: "Интеграциялар",
    },
  },
  providers: {
    titles: {
      list: "Провайдерлер тізілімі",
      create: "Провайдер құру",
      edit: "Провайдерді өңдеу",
      detail: "Провайдер карточкасы",
      import: "Провайдерлерді жаппай импорттау",
    },
    descriptions: {
      list: "DTO mapping, filters, widgets және mutation features көрсететін эталон CRUD модулі.",
<<<<<<< HEAD
      create:
        "Бұл форманы келесі CRUD сценарийлері үшін команда эталоны ретінде қолданыңыз.",
      edit: "Провайдер карточкасын жаңартып, page composition құрылымын жұқа ұстаңыз.",
      detail:
        "Entity card, contract context және actions route файлында емес, widget ішінде жиналған.",
      import:
        "Кейін Excel және CSV жүктеу осы жерге route архитектурасын өзгертпей қосылады.",
=======
      create: "Бұл форманы келесі CRUD сценарийлері үшін команда эталоны ретінде қолданыңыз.",
      edit: "Провайдер карточкасын жаңартып, page composition құрылымын жұқа ұстаңыз.",
      detail: "Entity card, contract context және actions route файлында емес, widget ішінде жиналған.",
      import: "Кейін Excel және CSV жүктеу осы жерге route архитектурасын өзгертпей қосылады.",
>>>>>>> feat/contracts-suppliers-actions
    },
    labels: {
      legalName: "Заңды атауы",
      shortName: "Қысқа атауы",
      type: "Түрі",
      status: "Күйі",
      budget: "Бюджет",
      trainingCost: "Оқу құны",
      location: "Орналасуы",
      email: "Email",
      phone: "Телефон",
      contractScanUrl: "Шарт сканының URL-ы",
      comment: "Түсініктеме",
      createdAt: "Құрылған күні",
      updatedAt: "Жаңартылған күні",
    },
    filters: {
      search: "Атауы немесе орналасуы бойынша іздеу",
      type: "Провайдер түрі",
      status: "Күйі",
    },
    types: {
      internal: "Ішкі академия",
      external: "Сыртқы жеткізуші",
      university: "Университет",
      consulting: "Консалтинг серіктесі",
    },
    statuses: {
      active: "Белсенді",
      inactive: "Белсенді емес",
      draft: "Нобай",
    },
    messages: {
      created: "Провайдер сәтті құрылды.",
      updated: "Провайдер сәтті жаңартылды.",
      deleted: "Провайдер сәтті жойылды.",
      deleteConfirm: "Бұл провайдерді mock-тізілімнен жою керек пе?",
    },
  },
  courses: {
    titles: {
      catalog: "Оқу каталогы",
      adminCatalog: "Курстарды басқару",
    },
    labels: {
      category: "Санат",
      format: "Формат",
      duration: "Ұзақтығы",
      provider: "Провайдер",
      status: "Күйі",
      nextSession: "Келесі сессия",
    },
    filters: {
      search: "Курс немесе дағдыны іздеу",
      category: "Санат",
      format: "Формат",
      status: "Күйі",
    },
    formats: {
      video: "Видео",
      scorm: "SCORM",
      webinar: "Вебинар",
      blended: "Аралас",
    },
    statuses: {
      published: "Жарияланған",
      draft: "Нобай",
      archived: "Мұрағат",
    },
  },
  reports: {
    titles: {
      overview: "Оқу аналитикасы",
      completionRate: "Аяқтау үлесі",
      expiringCertificates: "Мерзімі аяқталатын сертификаттар",
      feedbackScore: "Кері байланыс бағасы",
    },
    labels: {
      engagement: "Қатысу",
      completions: "Аяқтаулар",
      overdue: "Кешігу",
      surveyCoverage: "Сауалнама қамтуы",
    },
  },
} as const;

export default kkDictionary;
