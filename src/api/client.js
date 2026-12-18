import axios from 'axios';

const TOKEN_KEY = 'cams_access_token';

/** The JWT returned by POST /api/auth/login is kept in localStorage and sent as a Bearer header. */
export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

/** Every failed call becomes an Error with the backend's ApiErrorResponse fields. */
export function createApiError(message, status, errors = {}) {
  const apiError = new Error(message);
  apiError.status = status;          // 0 = server not reachable
  apiError.errors = errors || {};    // 400 validation: { fieldName: "message" }
  return apiError;
}

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || 'http://localhost:8080'}/api`,
});

// Attach the JWT to every request.
api.interceptors.request.use((config) => {
  const token = tokenStore.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// client.js is not a component, so AuthContext gives it a function to call when the session is over.
let onSessionExpired = () => {};
export function setSessionExpiredHandler(handler) {
  onSessionExpired = handler;
}

// A 401 from these URLs is a wrong password / "not logged in yet", not an expired session.
const AUTH_URLS = ['/auth/'];

api.interceptors.response.use(
  (response) => response.data, // callers receive { success, message, data, timestamp }
  (error) => {
    const status = error.response?.status ?? 0;
    const body = error.response?.data;
    const message = body?.message
      ?? (status === 0
        ? 'Cannot reach the server. The backend may be waking up - wait a minute and try again.'
        : `Unexpected error (${status})`);
    const url = error.config?.url ?? '';
    if (status === 401 && !AUTH_URLS.some((u) => url.startsWith(u))) {
      tokenStore.clear();
      onSessionExpired(message);
    }
    return Promise.reject(createApiError(message, status, body?.errors));
  },
);

export default api;
