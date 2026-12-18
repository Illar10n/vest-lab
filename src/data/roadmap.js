export const roadmapColumns = [
  {
    id: 'in-progress',
    title: 'Сейчас в работе',
    accent: 'text-lab-accent',
    items: [
      {
        title: 'Хроники Десятого Мира',
        category: 'Книга',
        note: 'Работа над структурой и подготовка к написанию первой главы.',
        progress: 20,
        to: '/books',
        state: { bookId: 'chronicles-tenth-world' },
      },
      {
        title: 'Не печатает',
        category: 'Игра',
        note: 'Активная разработка гейплея и механик, прорисовка визуальных элементов.',
        progress: 10,
        to: '/games',
        state: { gameId: 'Not Typing' }
      },
      {
        title: 'Создание телеграм-бота',
        category: 'Инструмент',
        note: 'Разработка бота для взаимодействия с пользователями и получения обратной связи.',
        progress: 25
      },
      {
        title: 'Наполнение Vest-Lab',
        category: 'Сайт',
        note: 'Добавление новых материалов, статей и обновлений на сайт лаборатории.',
        progress: 65
      },
    ],
  },
  {
    id: 'planned',
    title: 'Ближайшие планы',
    accent: 'text-lab-amber',
    items: [
      {
        title: 'Слияние активов и сердец',
        category: 'Книга',
        note: 'Прототипирование сюжета и персонажей.',
        progress: 15,
        to: '/books',
        state: { bookId: 'assets-and-hearts' },
      },
      {
        title: 'Галерея концептов',
        category: 'Арты',
        note: 'Загрузить подборку локаций и набросков персонажей.',
        to: '/gallery',
      },
    ],
  },
  {
    id: 'ideas',
    title: 'Идеи',
    accent: 'text-slate-300',
    items: [
      {
        title: 'Мини-энциклопедия лора',
        category: 'Статьи',
        note: 'Отдельная страница с карточками фракций, эпох и персонажей.'
      }
    ],
  },
];