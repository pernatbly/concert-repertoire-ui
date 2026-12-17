import { useEffect, useState } from 'react';
import { DEFAULT_AFISHA, DEFAULT_GROUP_INFO } from '../data/mockAfisha.js';
import {
  fetchAfisha,
  fetchGroupInfo,
  saveAfisha,
  saveGroupInfo,
} from '../services/api.js';
import './AdminEditPage.css';

export default function AdminEditPage() {
  const [days, setDays] = useState(DEFAULT_AFISHA);
  const [groupInfo, setGroupInfo] = useState(DEFAULT_GROUP_INFO);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      fetchAfisha().catch(() => DEFAULT_AFISHA),
      fetchGroupInfo().catch(() => DEFAULT_GROUP_INFO),
    ])
      .then(([afishaData, infoData]) => {
        if (Array.isArray(afishaData) && afishaData.length) setDays(afishaData);
        if (infoData) setGroupInfo((prev) => ({ ...prev, ...infoData }));
      })
      .finally(() => setLoading(false));
  }, []);

  const updateDay = (dayIndex, field, value) => {
    setDays((prev) =>
      prev.map((day, i) => (i === dayIndex ? { ...day, [field]: value } : day))
    );
    setSaved(false);
  };

  const updateTracks = (dayIndex, raw) => {
    const tracks = raw
      .split('\n')
      .map((t) => t.trim())
      .filter(Boolean);
    updateDay(dayIndex, 'tracks', tracks);
  };

  const updateGroup = (field, value) => {
    setGroupInfo((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const updateGallery = (idx, value) => {
    setGroupInfo((prev) => {
      const gallery = [...(prev.gallery || ['', '', ''])];
      gallery[idx] = value;
      return { ...prev, gallery };
    });
    setSaved(false);
  };

  const updateLink = (idx, field, value) => {
    setGroupInfo((prev) => {
      const links = [...(prev.links || [])];
      links[idx] = { ...links[idx], [field]: value };
      return { ...prev, links };
    });
    setSaved(false);
  };

  const save = async () => {
    setError('');
    try {
      await saveAfisha(days);
      await saveGroupInfo(groupInfo);
      setSaved(true);
    } catch (e) {
      console.error(e);
      setError('Не удалось сохранить на сервер. Проверьте адрес сервера в личном кабинете.');
    }
  };

  const reset = () => {
    setDays(DEFAULT_AFISHA);
    setGroupInfo(DEFAULT_GROUP_INFO);
    setSaved(false);
  };

  if (loading) return <p className="muted">Загрузка данных с сервера…</p>;

  return (
    <div className="admin-edit">
      <h1>Редактирование афиш</h1>
      <p className="muted">
        Данные сохраняются на сервере и видны всем пользователям.
      </p>

      <div className="actions">
        <button className="save-btn" onClick={save}>Сохранить</button>
        <button className="reset-btn" onClick={reset}>Сбросить</button>
        {saved && <span className="saved-badge">Сохранено ✓</span>}
        {error && <span style={{ color: '#ff6b6b' }}>{error}</span>}
      </div>

      <h2 className="section-title">Общие настройки площадки</h2>
      <div className="group-card">
        <label>
          Логотип (URL)
          <input
            type="text"
            value={groupInfo.logo || ''}
            onChange={(e) => updateGroup('logo', e.target.value)}
          />
        </label>
        <label>
          Описание площадки
          <textarea
            rows={4}
            value={groupInfo.description || ''}
            onChange={(e) => updateGroup('description', e.target.value)}
          />
        </label>
        {/* ...ссылки и галерея как раньше... */}
      </div>

      <h2 className="section-title">Афиши по дням</h2>
      <div className="days-grid">
        {days.map((day, dayIndex) => (
          <div key={day.id} className="day-card">
            <h2>{day.date}</h2>
            <label>
              Время
              <input
                type="text"
                value={day.time}
                onChange={(e) => updateDay(dayIndex, 'time', e.target.value)}
              />
            </label>
            <label>
              Возрастное ограничение
              <input
                type="text"
                value={day.ageLimit}
                onChange={(e) => updateDay(dayIndex, 'ageLimit', e.target.value)}
              />
            </label>
            <label>
              Трек-лист (по одному на строку)
              <textarea
                rows={6}
                value={day.tracks.join('\n')}
                onChange={(e) => updateTracks(dayIndex, e.target.value)}
              />
            </label>
            <label>
              Фото слева (URL)
              <input
                type="text"
                value={day.photoLeft || ''}
                onChange={(e) => updateDay(dayIndex, 'photoLeft', e.target.value)}
              />
            </label>
            {[0, 1, 2].map((g) => (
              <label key={g}>
                Галерея {g + 1} (URL)
                <input
                  type="text"
                  value={day.gallery?.[g] || ''}
                  onChange={(e) => {
                    const gallery = [...(day.gallery || ['', '', ''])];
                    gallery[g] = e.target.value;
                    updateDay(dayIndex, 'gallery', gallery);
                  }}
                />
              </label>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
