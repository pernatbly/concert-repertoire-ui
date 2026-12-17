import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { AuthProvider, useAuth } from '../AuthContext.jsx';

describe('AuthContext', () => {
  it('login("admin") устанавливает роль администратора', () => {
    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
    act(() => result.current.login('admin'));
    expect(result.current.role).toBe('admin');
    expect(localStorage.getItem('user_role')).toBe('admin');
  });

  it('logout очищает роль', () => {
    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
    act(() => result.current.login('client'));
    act(() => result.current.logout());
    expect(result.current.role).toBeNull();
    expect(localStorage.getItem('user_role')).toBeNull();
  });
});