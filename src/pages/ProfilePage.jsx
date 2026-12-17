import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { getServerUrl, setServerUrl } from '../services/api.js';
import './ProfilePage.css';

export default function ProfilePage() {
  const { role } = useAuth();
  const [serverInput, setServerInput] = useState(getServerUrl);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setServerUrl(serverInput.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="profile">
      <h1>Личный кабинет</h1>

      <div className="profile-card">
        <h2>Адрес сервера</h2>
        <form onSubmit={handleSave} className="server-form">
          <input
            type="text"
            value={serverInput}
            onChange={(e) => setServerInput(e.target.value)}
            placeholder="http://localhost:8080"
          />
          <button type="submit">Сохранить</button>
          {saved && <span className="saved-badge">Сохранено ✓</span>}
        </form>
        <p className="muted">
          Сохраняется в localStorage и используется для запросов к API.
        </p>
      </div>

      {!role ? (
        <p className="muted">Войдите, чтобы увидеть данные профиля.</p>
      ) : (
        <>
          <div className="profile-card">
            <h2>Роль</h2>
            <p>{role === 'admin' ? 'Администратор' : 'Клиент'}</p>
          </div>

          <div className="profile-card">
            <h2>История покупок</h2>
            <ul>
              <li>2026-11-20 — «Ночной город» — 2 билета — 2000 ₽</li>
              <li>2026-10-05 — «Северный ветер» — 1 билет — 1200 ₽</li>
            </ul>
            <p className="muted">(заглушка)</p>
          </div>
        </>
      )}
    </div>
  );
}
