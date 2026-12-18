export const games = [
  {
    id: 'Not Typing',
    title: 'Не Печатает...',
    status: 'В разработке',
    genre: 'Психологический триллер',
    year: '2027',
    platform: 'Mobile',
    shortDescription: 'Психологический триллер',
    fullDescription:
      'Погрузись в эту мрачную вселенную и постарайся раскрыть тайну. В игре сочетаются элементы хоррора и детектива, создавая напряжённую атмосферу, которая держит в напряжении до самого конца.',
    features: [
      '4 уникальные концовки, зависящие только от ваших выборов',
      'Несколько веток прохождения',
      'Целая вселенная с мрачной атмосферой и психологическим напряжением',
    ],
    tags: ['detective', 'horror', 'psychological thriller'],
    cover: '/images/games/Not_Typing/main.png',
    screenshots: [
      '/images/games/Not_Typing/scr_1.png',
      '/images/games/Not_Typing/scr_2.png'
    ],
    progress: {
      story: 39,
      visuals: 28,
      gameplay: 37,
      programming: 14,
    },
    links: {
      play: '#',
      download: '',
    },
  },
];

export const gameStatuses = ['Все', 'Релиз', 'Демо', 'В разработке', 'В планах', 'Приостановлено'];