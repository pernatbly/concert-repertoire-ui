import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import { AdminGuard } from './components/RoleGuard.jsx';
import HomePage from './pages/HomePage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import AdminEditPage from './pages/AdminEditPage.jsx';
import TicketPage from './pages/TicketPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route
          path="/admin/edit"
          element={
            <AdminGuard>
              <AdminEditPage />
            </AdminGuard>
          }
        />
        <Route path="/ticket" element={<TicketPage />} />
      </Route>
    </Routes>
  );
}