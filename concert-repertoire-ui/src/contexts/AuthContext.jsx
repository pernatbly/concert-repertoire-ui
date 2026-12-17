// src/contexts/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [role, setRole] = useState(() => {
    return localStorage.getItem('user_role') || null;
  });

  const login = (selectedRole) => {
    setRole(selectedRole);
    localStorage.setItem('user_role', selectedRole);
  };

  const logout = () => {
    setRole(null);
    localStorage.removeItem('user_role');
  };

  return (
    <AuthContext.Provider value={{ role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);