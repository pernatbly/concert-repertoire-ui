import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../../contexts/AuthContext.jsx';
import { AdminGuard } from '../RoleGuard.jsx';

function renderWithRole(role) {
  if (role) localStorage.setItem('user_role', role);
  return render(
    <MemoryRouter>
      <AuthProvider>
        <AdminGuard>
          <div>Админ-контент</div>
        </AdminGuard>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('AdminGuard', () => {
  it('пропускает администратора', () => {
    renderWithRole('admin');
    expect(screen.getByText('Админ-контент')).toBeInTheDocument();
  });

  it('редиректит клиента на главную', () => {
    renderWithRole('client');
    expect(screen.queryByText('Админ-контент')).not.toBeInTheDocument();
  });

  it('редиректит неавторизованного пользователя', () => {
    renderWithRole(null);
    expect(screen.queryByText('Админ-контент')).not.toBeInTheDocument();
  });
});