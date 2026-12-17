const pad = (n) => String(n).padStart(2, '0');

const toISO = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/**
 * Генерирует расписание на 7 дней, начиная с сегодняшнего дня.
 * Для каждого дня — трек-лист, время, возрастное ограничение.
 */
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
    });
  }
  return days;
}

export const AFISHA_STORAGE_KEY = 'concert_afisha_data';