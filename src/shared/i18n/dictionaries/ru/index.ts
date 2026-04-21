const ruDictionary = {
  common: {
    appName: "Платформа Sana",
    shell: {
      language: "Язык",
      notifications: "Уведомления",
      quickActions: "Быстрые действия",
      viewAll: "Смотреть все",
<<<<<<< HEAD
      mockGuardNote:
        "Проверки ролей уже заложены и готовы к подключению реального auth backend.",
=======
      mockGuardNote: "Проверки ролей уже заложены и готовы к подключению реального auth backend.",
>>>>>>> feat/contracts-suppliers-actions
      roleTitles: {
        public: "Публичная зона",
        employee: "Кабинет сотрудника",
        hr: "Кабинет HR и менеджера",
        admin: "Административная зона",
      },
    },
    actions: {
      create: "Создать",
      save: "Сохранить",
      cancel: "Отмена",
      edit: "Редактировать",
      delete: "Удалить",
      open: "Открыть",
      close: "Закрыть",
      retry: "Повторить",
      resetFilters: "Сбросить фильтры",
      import: "Импорт",
      back: "Назад",
      submit: "Отправить",
      signIn: "Войти",
      send: "Отправить",
      apply: "Применить",
    },
    table: {
      noData: "Записей пока нет.",
      actions: "Действия",
    },
    states: {
      loading: "Загрузка",
      empty: "Пока пусто",
      success: "Успешно",
      draft: "Черновик",
      active: "Активный",
      inactive: "Неактивный",
      planned: "Запланировано",
      completed: "Завершено",
    },
    placeholders: {
      moduleReady:
        "Для модуля уже подготовлены маршрут, shell и точки расширения, поэтому команда сможет дальше подключить реальный backend без переделки структуры.",
      roleGuard:
        "Здесь можно подключить реальные middleware и серверные guards без переписывания композиции страниц.",
      integrations:
        "Адаптеры для SAP, 1С, Outlook, SCORM, видео и уведомлений должны жить в infrastructure и не загрязнять UI.",
      noNotifications: "Сейчас срочных уведомлений нет.",
      assistant:
        "Позже сюда можно добавить orchestration ИИ-ассистента, историю диалога и policy-контроль.",
      certificates:
        "Генерация сертификатов и контроль сроков будут подключены к отчетам и профилю слушателя.",
      organizations:
        "Здесь будет развиваться иерархия организаций, департаментов и дополнительных групп назначений.",
      users:
        "В этой зоне будет развиваться управление пользователями, RBAC и жизненный цикл доступа.",
      contracts:
        "Сюда будут подключены сканы договоров, контроль освоения бюджета и аналитика.",
      tests:
        "Конструктор тестов должен поддерживать ранжирование, сопоставление, заполнение, single/multi select, взвешенные ответы и hotspot по изображению.",
      categories:
        "Деревья категорий и метаданные курсов должны централизованно управляться из админки.",
      auditLogs:
        "Позже аудит будет содержать актор, действие, сущность, время и сценарии выгрузки.",
      featureFlags:
        "Управление feature toggle нужно держать здесь, чтобы безопасно включать функции по ролям и арендаторам.",
    },
    dashboard: {
      welcome: "Масштабируемая frontend-основа для корпоративного обучения",
      metrics: "Операционные показатели",
      recentActivity: "Последняя активность",
    },
    special: {
      scormTitle: "Заглушка SCORM-плеера",
<<<<<<< HEAD
      scormDescription:
        "Готово для сценариев запуска SCORM 1.2 / 2004 и событий прогресса.",
=======
      scormDescription: "Готово для сценариев запуска SCORM 1.2 / 2004 и событий прогресса.",
>>>>>>> feat/contracts-suppliers-actions
      videoTitle: "Заглушка защищенного видео",
      videoDescription: "Резерв под HLS-проигрывание, прогресс и защиту от перемотки.",
      eventsTitle: "Заглушка календаря мероприятий",
      assessmentTitle: "Заглушка оценки 360",
      questsTitle: "Заглушка движка квестов",
      reportsTitle: "Заглушка отчетного дашборда",
      notificationsTitle: "Заглушка центра уведомлений",
      assistantTitle: "Заглушка рабочей зоны ассистента",
    },
  },
  auth: {
    login: {
      title: "Вход в Sana",
      subtitle: "Сейчас используется mock-flow, позже сюда подключаются SSO и JWT.",
      email: "Рабочий email",
      password: "Пароль",
      role: "Роль",
      forgotPassword: "Забыли пароль?",
      submit: "Открыть рабочую зону",
    },
    forgotPassword: {
      title: "Восстановление доступа",
      subtitle: "Поток уже готов для интеграции email-токена и проверки по телефону.",
      email: "Email",
      phone: "Телефон",
      submit: "Отправить инструкции",
    },
    sso: {
      title: "SSO callback",
      subtitle: "Этот процесс подготовлен для обработки ответов SAML / OIDC.",
      progress: "Обрабатываем ответ единого входа.",
    },
  },
  navigation: {
    public: {
      login: "Вход",
      forgotPassword: "Восстановление пароля",
      ssoCallback: "SSO callback",
    },
    employee: {
      dashboard: "Дашборд",
      courses: "Курсы",
      calendar: "Календарь",
      certificates: "Сертификаты",
      notifications: "Уведомления",
      quests: "Квесты",
      assistant: "Ассистент",
    },
    hr: {
      dashboard: "Дашборд",
      applications: "Заявки",
      learners: "Слушатели",
      assignments: "Назначения",
      events: "Мероприятия",
      surveys: "Опросы",
      reports: "Отчеты",
      assessment360: "Оценка 360",
    },
    admin: {
      dashboard: "Дашборд",
      organizations: "Организации",
      providers: "Поставщики",
      contracts: "Договоры",
      users: "Пользователи",
      courses: "Курсы",
      tests: "Тесты",
      categories: "Категории",
      auditLogs: "Аудит",
      featureFlags: "Фича-флаги",
      integrations: "Интеграции",
    },
  },
  providers: {
    titles: {
      list: "Реестр поставщиков",
      create: "Создание поставщика",
      edit: "Редактирование поставщика",
      detail: "Карточка поставщика",
      import: "Массовый импорт поставщиков",
    },
    descriptions: {
      list: "Эталонный CRUD-модуль: DTO mapping, filters, widgets и mutation features.",
      create: "Используйте эту форму как эталон для следующих CRUD-сценариев команды.",
      edit: "Обновляйте карточку поставщика, сохраняя page composition тонкой.",
<<<<<<< HEAD
      detail:
        "Карточка сущности, контекст договоров и действия собраны во widget, а не в route-файле.",
      import:
        "Сюда позже можно подключить прием Excel и CSV без изменения архитектуры маршрутов.",
=======
      detail: "Карточка сущности, контекст договоров и действия собраны во widget, а не в route-файле.",
      import: "Сюда позже можно подключить прием Excel и CSV без изменения архитектуры маршрутов.",
>>>>>>> feat/contracts-suppliers-actions
    },
    labels: {
      legalName: "Юр. название",
      shortName: "Короткое название",
      type: "Тип",
      status: "Статус",
      budget: "Бюджет",
      trainingCost: "Стоимость обучения",
      location: "Локация",
      email: "Email",
      phone: "Телефон",
      contractScanUrl: "Ссылка на скан договора",
      comment: "Комментарий",
      createdAt: "Создано",
      updatedAt: "Обновлено",
    },
    filters: {
      search: "Поиск по названию или локации",
      type: "Тип поставщика",
      status: "Статус",
    },
    types: {
      internal: "Внутренняя академия",
      external: "Внешний поставщик",
      university: "Университет",
      consulting: "Консалтинг",
    },
    statuses: {
      active: "Активный",
      inactive: "Неактивный",
      draft: "Черновик",
    },
    messages: {
      created: "Поставщик успешно создан.",
      updated: "Поставщик успешно обновлен.",
      deleted: "Поставщик успешно удален.",
      deleteConfirm: "Удалить этого поставщика из mock-реестра?",
    },
  },
  courses: {
    titles: {
      catalog: "Каталог обучения",
      adminCatalog: "Администрирование курсов",
    },
    labels: {
      category: "Категория",
      format: "Формат",
      duration: "Длительность",
      provider: "Поставщик",
      status: "Статус",
      nextSession: "Ближайшая сессия",
    },
    filters: {
      search: "Поиск курсов и навыков",
      category: "Категория",
      format: "Формат",
      status: "Статус",
    },
    formats: {
      video: "Видео",
      scorm: "SCORM",
      webinar: "Вебинар",
      blended: "Смешанный",
    },
    statuses: {
      published: "Опубликован",
      draft: "Черновик",
      archived: "Архив",
    },
  },
  reports: {
    titles: {
      overview: "Аналитика обучения",
      completionRate: "Процент завершения",
      expiringCertificates: "Скоро истекают сертификаты",
      feedbackScore: "Оценка обратной связи",
    },
    labels: {
      engagement: "Вовлеченность",
      completions: "Завершения",
      overdue: "Просрочки",
      surveyCoverage: "Покрытие опросами",
    },
  },
} as const;

export default ruDictionary;
