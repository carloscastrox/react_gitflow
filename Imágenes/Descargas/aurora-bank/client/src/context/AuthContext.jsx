import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from '../api.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('aurora-token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('aurora-token')));

  const logout = useCallback(() => {
    localStorage.removeItem('aurora-token');
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    if (!token) { setLoading(false); return; }
    api('/api/auth/me', { token })
      .then((d) => setUser(d.user))
      .catch(logout)
      .finally(() => setLoading(false));
  }, [token, logout]);

  const persist = (data) => {
  localStorage.setItem('aurora-token', data.token);
  setToken(data.token);
  setUser(data.user);
  return data.user;
};

  const login = async (email, password) => persist(await api('/api/auth/login', { method: 'POST', body: { email, password } }));
  const register = async (name, email, password) => persist(await api('/api/auth/register', { method: 'POST', body: { name, email, password } }));

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
