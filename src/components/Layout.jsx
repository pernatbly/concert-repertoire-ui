import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';
import './Layout.css';

export default function Layout() {
  const { role, login, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="layout">
      <header className="topbar">
        <Link to="/" className="brand">🎸 Концертный репертуар</Link>
        <nav className="nav">
          <Link to="/">Главная</Link>
          <Link to="/profile">Личный кабинет</Link>
          {role === 'admin' && <Link to="/admin/edit">Редактирование афиш</Link>}
          <Link to="/ticket">Купить билет</Link>
        </nav>
        <div className="auth">
          {!role ? (
            <>
              <button onClick={() => login('client')}>Войти как клиент</button>
              <button onClick={() => login('admin')}>Войти как админ</button>
            </>
          ) : (
            <>
              <span className="role-badge">{role === 'admin' ? 'Администратор' : 'Клиент'}</span>
              <button onClick={() => { logout(); navigate('/'); }}>Выйти</button>
            </>
          )}
        </div>
      </header>
      <main className="content">
        <Outlet />
      </main>
      <footer className="footer">
        <p>© 2026 Концертный репертуар. Лабораторная работа 7.</p>
      </footer>
    </div>
  );
}