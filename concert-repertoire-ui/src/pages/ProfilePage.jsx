import { useAuth } from '../contexts/AuthContext.jsx';
import { getServerUrl } from '../services/api.js';
import './ProfilePage.css';

export default function ProfilePage() {
  const { role } = useAuth();

  return (
    <div className="profile">
      <h1>Личный кабинет</h1>

      {!role ? (
        <p className="muted">Войдите, чтобы увидеть данные профиля.</p>
      ) : (
        <>
          <div className="profile-card">
            <h2>Роль</h2>
            <p>{role === 'admin' ? 'Администратор' : 'Клиент'}</p>

            <h2>Сервер</h2>
            <p className="mono">{getServerUrl()}</p>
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