import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

const TOKEN_KEY = 'nextgen_auth_token';
const USER_KEY = 'nextgen_auth_user';

function getApiBase() {
  return import.meta.env.VITE_API_URL?.replace(/\/$/, '') || '';
}

function getStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function createApiError(data, fallback) {
  const error = new Error(data?.message || fallback);
  error.data = data;
  return error;
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem(TOKEN_KEY) || '');
  const [user, setUser] = useState(getStoredUser());
  const [loading, setLoading] = useState(Boolean(localStorage.getItem(TOKEN_KEY)));

  const apiBase = getApiBase();

  function saveAuth(nextUser, nextToken) {
    localStorage.setItem(TOKEN_KEY, nextToken);
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser));

    setToken(nextToken);
    setUser(nextUser);
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);

    setToken('');
    setUser(null);

    window.location.href = '/login';
  }

  async function login(payload) {
    const response = await fetch(`${apiBase}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) throw createApiError(data, 'Login failed.');

    saveAuth(data.user, data.token);
    return data;
  }

  async function adminLogin(payload) {
    const response = await fetch(`${apiBase}/api/auth/admin-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) throw createApiError(data, 'Admin login failed.');

    saveAuth(data.user, data.token);
    return data;
  }

  async function register(payload) {
    const response = await fetch(`${apiBase}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) throw createApiError(data, 'Registration failed.');

    return data;
  }

  async function verifyEmail(payload) {
    const response = await fetch(`${apiBase}/api/auth/verify-email`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) throw createApiError(data, 'Email verification failed.');

    saveAuth(data.user, data.token);
    return data;
  }

  async function resendVerification(email) {
    const response = await fetch(`${apiBase}/api/auth/resend-verification`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();

    if (!response.ok) throw createApiError(data, 'Could not resend verification code.');

    return data;
  }

  useEffect(() => {
    async function loadProfile() {
      if (!token || !apiBase) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${apiBase}/api/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          logout();
          return;
        }

        localStorage.setItem(USER_KEY, JSON.stringify(data.user));
        setUser(data.user);
      } catch {
        logout();
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isLoggedIn: Boolean(user && token),
      isAdmin: user?.role === 'admin',
      login,
      adminLogin,
      register,
      verifyEmail,
      resendVerification,
      logout,
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}