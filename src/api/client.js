// Base URL of the GameIQ API (the Render service in production). Empty in development: Vite proxies /api.
export const API_URL = (import.meta.env?.VITE_API_URL || '').replace(/\/+$/, '');
const TOKEN_KEY = 'gameiq.token';

export const getToken = () => { try { return localStorage.getItem(TOKEN_KEY); } catch { return null; } };
export const setToken = token => { try { token ? localStorage.setItem(TOKEN_KEY, token) : localStorage.removeItem(TOKEN_KEY); } catch { /* private mode */ } };

export class ApiError extends Error {
  constructor(message, status, code) { super(message); this.status = status; this.code = code; }
}

export async function api(path, { method = 'GET', body, signal } = {}) {
  const token = getToken();
  let response;
  try {
    response = await fetch(API_URL + path, {
      method, signal,
      headers: { ...(body !== undefined && { 'Content-Type': 'application/json' }), ...(token && { Authorization: `Bearer ${token}` }) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError('Could not reach the GameIQ server. Check your connection and try again.', 0, 'NETWORK');
  }
  if (response.status === 204) return null;
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new ApiError(data?.error?.message || 'Something went wrong. Please try again.', response.status, data?.error?.code);
  return data;
}

export async function signUp(values) {
  const { token, user } = await api('/api/auth/signup', { method: 'POST', body: values });
  setToken(token);
  return user;
}
export async function signIn(email, password) {
  const { token, user } = await api('/api/auth/login', { method: 'POST', body: { email, password } });
  setToken(token);
  return user;
}
export async function signOut() {
  try { if (getToken()) await api('/api/auth/logout', { method: 'POST' }); }
  finally { setToken(null); }
}
export const fetchMe = async () => (await api('/api/me')).user;
export const updateMe = async changes => (await api('/api/me', { method: 'PATCH', body: changes })).user;
export async function deleteMe() { await api('/api/me', { method: 'DELETE' }); setToken(null); }

export const listLevels = async () => (await api('/api/levels')).levels;
export const getLevel = async id => (await api(`/api/levels/${encodeURIComponent(id)}`)).level;
export const deleteLevel = id => api(`/api/levels/${encodeURIComponent(id)}`, { method: 'DELETE' });

// Profile fields the server stores; everything else on the user object is local-only.
export const SYNCED_FIELDS = ['username', 'firstName', 'lastName', 'photo', 'bio', 'position', 'jersey', 'role', 'onboarded', 'completed', 'progress', 'rulebooks', 'privacy', 'notifications'];
