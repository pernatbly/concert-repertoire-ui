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
            placeholder="https://.../logo.png"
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

        <label>
          Ссылка 1 — название
          <input
            type="text"
            value={groupInfo.links?.[0]?.label || ''}
            onChange={(e) => updateLink(0, 'label', e.target.value)}
          />
        </label>
        <label>
          Ссылка 1 — URL
          <input
            type="text"
            value={groupInfo.links?.[0]?.url || ''}
            onChange={(e) => updateLink(0, 'url', e.target.value)}
          />
        </label>

        <label>
          Ссылка 2 — название
          <input
            type="text"
            value={groupInfo.links?.[1]?.label || ''}
            onChange={(e) => updateLink(1, 'label', e.target.value)}
          />
        </label>
        <label>
          Ссылка 2 — URL
          <input
            type="text"
            value={groupInfo.links?.[1]?.url || ''}
            onChange={(e) => updateLink(1, 'url', e.target.value)}
          />
        </label>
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
              Трек-лист (по одному треку на строку)
              <textarea
                rows={6}
                value={day.tracks.join('\n')}
                onChange={(e) => updateTracks(dayIndex, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.stopPropagation(); // не даём форме/родителю перехватить
                  }
                }}
                />
            </label>

            <label>
              Фото слева (URL)
              <input
                type="text"
                value={day.photoLeft || ''}
                onChange={(e) => updateDay(dayIndex, 'photoLeft', e.target.value)}
                placeholder="https://.../photo.jpg"
              />
            </label>

            <label>
              Логотип на этот день (URL, необязательно)
              <input
                type="text"
                value={day.logo || ''}
                onChange={(e) => updateDay(dayIndex, 'logo', e.target.value)}
                placeholder="Оставьте пустым — будет общий логотип"
              />
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
