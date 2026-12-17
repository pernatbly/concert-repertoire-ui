import { useState } from 'react';
import {
  AFISHA_STORAGE_KEY,
  generateWeekAfisha,
  GROUP_INFO_STORAGE_KEY,
  loadGroupInfo,
} from '../data/mockAfisha.js';
import './AdminEditPage.css';

function loadAfisha() {
  try {
    const raw = localStorage.getItem(AFISHA_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length === 7) return parsed;
    }
  } catch {
    // ignore
  }
  return generateWeekAfisha();
}

export default function AdminEditPage() {
  const [days, setDays] = useState(loadAfisha);
  const [groupInfo, setGroupInfo] = useState(loadGroupInfo);
  const [saved, setSaved] = useState(false);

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

  const save = () => {
    localStorage.setItem(AFISHA_STORAGE_KEY, JSON.stringify(days));
    localStorage.setItem(GROUP_INFO_STORAGE_KEY, JSON.stringify(groupInfo));
    window.dispatchEvent(new Event('afisha-updated'));
    window.dispatchEvent(new Event('group-info-updated'));
    setSaved(true);
  };

  const reset = () => {
    const freshDays = generateWeekAfisha();
    const freshGroup = loadGroupInfo();
    setDays(freshDays);
    localStorage.setItem(AFISHA_STORAGE_KEY, JSON.stringify(freshDays));
    window.dispatchEvent(new Event('afisha-updated'));
    setSaved(false);
  };

  return (
    <div className="admin-edit">
      <h1>Редактирование афиш</h1>
      <p className="muted">
        Изменения сохраняются в localStorage и сразу отображаются на главной странице.
      </p>

      <div className="actions">
        <button className="save-btn" onClick={save}>Сохранить</button>
        <button className="reset-btn" onClick={reset}>Сбросить</button>
        {saved && <span className="saved-badge">Сохранено ✓</span>}
      </div>

      {/* Общие настройки группы */}
      <h2 className="section-title">Общие настройки группы</h2>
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
          Фото слева от трек-листа (URL)
          <input
            type="text"
            value={groupInfo.photoLeft || ''}
            onChange={(e) => updateGroup('photoLeft', e.target.value)}
            placeholder="https://.../photo1.jpg"
          />
        </label>
        <label>
          Фото справа от трек-листа (URL)
          <input
            type="text"
            value={groupInfo.photoRight || ''}
            onChange={(e) => updateGroup('photoRight', e.target.value)}
            placeholder="https://.../photo2.jpg"
          />
        </label>

        <label>
          Фото в галерее 1 (URL)
          <input
            type="text"
            value={groupInfo.gallery?.[0] || ''}
            onChange={(e) => updateGallery(0, e.target.value)}
          />
        </label>
        <label>
          Фото в галерее 2 (URL)
          <input
            type="text"
            value={groupInfo.gallery?.[1] || ''}
            onChange={(e) => updateGallery(1, e.target.value)}
          />
        </label>
        <label>
          Фото в галерее 3 (URL)
          <input
            type="text"
            value={groupInfo.gallery?.[2] || ''}
            onChange={(e) => updateGallery(2, e.target.value)}
          />
        </label>

        <label>
          Описание группы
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

      {/* Афиши по дням */}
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
              />
            </label>

            <label>
              Логотип на этот день (URL, необязательно)
              <input
                type="text"
                value={day.logo || ''}
                onChange={(e) => updateDay(dayIndex, 'logo', e.target.value)}
              />
            </label>

            <label>
              Фото слева на этот день (URL, необязательно)
              <input
                type="text"
                value={day.photoLeft || ''}
                onChange={(e) => updateDay(dayIndex, 'photoLeft', e.target.value)}
              />
            </label>

            <label>
              Фото справа на этот день (URL, необязательно)
              <input
                type="text"
                value={day.photoRight || ''}
                onChange={(e) => updateDay(dayIndex, 'photoRight', e.target.value)}
              />
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
