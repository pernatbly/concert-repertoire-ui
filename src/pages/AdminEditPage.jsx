import { useState } from 'react';
import { AFISHA_STORAGE_KEY, generateWeekAfisha } from '../data/mockAfisha.js';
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

  const save = () => {
    localStorage.setItem(AFISHA_STORAGE_KEY, JSON.stringify(days));
    window.dispatchEvent(new Event('afisha-updated'));
    setSaved(true);
  };

  const reset = () => {
    const fresh = generateWeekAfisha();
    setDays(fresh);
    localStorage.setItem(AFISHA_STORAGE_KEY, JSON.stringify(fresh));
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
          </div>
        ))}
      </div>
    </div>
  );
}