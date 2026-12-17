const pad = (n) => String(n).padStart(2, '0');

const toISO = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const GROUP_INFO_STORAGE_KEY = 'concert_group_info';
export const AFISHA_STORAGE_KEY = 'concert_afisha_data';

const DEFAULT_GROUP_INFO = {
  logo: '',
  photoLeft: '',
  photoRight: '',
  gallery: ['', '', ''],
  description:
    'Музыкальный коллектив, исполняющий авторские композиции в жанре инди-рок. В репертуаре — как проверенные хиты, так и новые экспериментальные треки.',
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
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_GROUP_INFO, ...parsed };
    }
  } catch {
    // ignore
  }
  return { ...DEFAULT_GROUP_INFO };
}

export function saveGroupInfo(info) {
  localStorage.setItem(GROUP_INFO_STORAGE_KEY, JSON.stringify(info));
  window.dispatchEvent(new Event('group-info-updated'));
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
      // Фото и логотип для конкретного дня (если пусто — используется общий из groupInfo)
      logo: '',
      photoLeft: '',
      photoRight: '',
    });
  }
  return days;
}
