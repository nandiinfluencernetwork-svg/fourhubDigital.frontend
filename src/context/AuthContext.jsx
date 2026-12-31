import React, { createContext, useContext, useState } from 'react';
import { api, getToken } from '../services/api';

const C = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('fhd_admin') || 'null');
    } catch {
      return null;
    }
  });

  async function login(email, password) {
    const d = await api('/auth/login', {
      method: 'POST',
      body: { email, password },
      auth: false,
    });
    localStorage.setItem('fhd_token', d.token);
    localStorage.setItem('fhd_admin', JSON.stringify(d.admin));
    setAdmin(d.admin);
    return d.admin;
  }

  function logout() {
    localStorage.removeItem('fhd_token');
    localStorage.removeItem('fhd_admin');
    setAdmin(null);
  }

  return (
    <C.Provider value={{ admin, login, logout, authenticated: !!getToken() && !!admin }}>
      {children}
    </C.Provider>
  );
}

export function useAuth() {
  return useContext(C);
}