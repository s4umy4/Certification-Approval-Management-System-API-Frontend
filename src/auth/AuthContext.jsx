import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../api/endpoints.js';
import { setSessionExpiredHandler, tokenStore } from '../api/client.js';
import { useToast } from '../components/Toast.jsx';

const AuthContext = createContext(null);

/**
 * Who is logged in?
 *   page load -> if a token is stored, GET /api/auth/me (200 = still valid, 401 = expired)
 *   login     -> POST /api/auth/login, store the token, keep the user
 *   logout    -> forget the token
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const toast = useToast();

  useEffect(() => {
    if (!tokenStore.get()) {
      setLoading(false);
      return;
    }
    auth.me()
      .then((res) => setUser(res.data))
      .catch(() => { tokenStore.clear(); setUser(null); })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setSessionExpiredHandler((message) => {
      setUser(null);
      toast.show(`${message.replace(/\.$/, '')}. Please log in again.`, 'error');
      navigate('/login', { replace: true });
    });
  }, [navigate, toast]);

  const login = useCallback(async (email, password) => {
    const res = await auth.login(email, password);
    tokenStore.set(res.data.accessToken);
    setUser(res.data.user);
    return res.data.user;
  }, []);

  const logout = useCallback(() => {
    tokenStore.clear();
    setUser(null);
    navigate('/login', { replace: true });
  }, [navigate]);

  const value = useMemo(() => ({ user, loading, login, logout }), [user, loading, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
