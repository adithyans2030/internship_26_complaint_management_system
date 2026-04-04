import React, { createContext, useContext, useState, useCallback } from 'react';
import { USERS } from '../data/store';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const login = useCallback((email, password) => {
    const user = USERS.find(u => u.email === email);
    if (user && password === 'campus123') {
      setCurrentUser(user);
      return { ok: true, user };
    }
    return { ok: false, error: 'Invalid credentials' };
  }, []);

  const logout = useCallback(() => setCurrentUser(null), []);

  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts(t => [...t, { id, message, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  }, []);

  return (
    <AppContext.Provider value={{ currentUser, login, logout, toasts, showToast, sidebarOpen, setSidebarOpen }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
