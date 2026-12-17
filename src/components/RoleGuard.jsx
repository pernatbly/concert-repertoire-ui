// src/components/RoleGuard.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function AdminGuard({ children }) {
  const { role } = useAuth();
  if (role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  return children;
}