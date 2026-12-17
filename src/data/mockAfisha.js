const pad = (n) => String(n).padStart(2, '0');
const toISO = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const AFISHA_STORAGE_KEY = 'concert_afisha_data';
export const GROUP_INFO_STORAGE_KEY = 'concert_group_info';

const DEFAULT_GROUP_INFO = {
  logo: '',
  description:
    '«Крутая Афиша» — легендарная концертная площадка города. Здесь выступают лучшие группы, проходят квартирники, фестивали и акустические вечера. Вместимость зала — 500 человек, есть бар, гардероб и зона отдыха. Двери открываются за час до начала концерта.',
  links: [
    { label: 'VK', url: '#' },
    { label: 'Telegram', url: '#' },
    { label: 'YouTube', url: '#' },
    { label: 'Spotify', url: '#' },
  ],
};

export function loadGroupInfo() {
  try {
    const raw = localStorage.getItem(GROUP_INFO_STORAGE_KEY);
    if (raw) return { ...DEFAULT_GROUP_INFO, ...JSON.parse(raw) };
  } catch {
    // ignore
  }
  return { ...DEFAULT_GROUP_INFO };
}

export function generateWeekAfisha(startDate = new Date()) {
  const ages = ['6+', '12+', '16+', '18+'];
  const times = ['18:00', '19:00', '19:30', '20:00', '20:30', '21:00'];

  const baseTracks = [
    'Ночной город',
    'Северный ветер',
    'Тишина',
    'Огонь и лёд',
    'Последний поезд',
    'Эхо',
    'Небо в алмазах',
  ];

  const bands = [
    'Группа 1',
    'Группа 2',
    'Группа 3',
    'Группа 4',
    'Группа 5',
    'Группа 6',
    'Группа 7',
  ];

  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(startDate);
    d.setDate(startDate.getDate() + i);

    const tracks = [...baseTracks]
      .sort(() => Math.random() - 0.5)
      .slice(0, 5 + (i % 3));

    days.push({
      id: toISO(d),
      date: d.toLocaleDateString('ru-RU', {
        weekday: 'short',
        day: 'numeric',
        month: 'long',
      }),
      iso: toISO(d),
      time: times[i % times.length],
      ageLimit: ages[i % ages.length],
      tracks,
      bandName: bands[i % bands.length],
      // Фото по бокам для центральной карточки (рок-клуб, концерт)
      photoLeft: '',
      photoRight: '',
      // Фото для нижней части (галерея этого дня)
      gallery: ['', '', ''],
    });
  }
  return days;
}
