import { getAccessToken } from './aiClient';

// History of generations (server: /api/history) plus a local copy of the last
// result per tab, so a refresh brings it straight back even before History loads.

async function call(url, options = {}) {
  const token = await getAccessToken();
  const res = await fetch(url, { ...options, headers: { ...(options.headers || {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) } });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(payload?.message || payload?.error || 'Could not load your history.');
    err.code = payload?.error;
    throw err;
  }
  return payload;
}

export const listHistory = async () => (await call('/api/history')).items || [];
export const getHistoryItem = async (id) => (await call(`/api/history?id=${encodeURIComponent(id)}`)).item;
export const getLatestPerType = async () => (await call('/api/history?latest=1')).latest || {};
export const deleteHistoryItem = (id) => call(`/api/history?id=${encodeURIComponent(id)}`, { method: 'DELETE' });

// ── Last result per tab, kept in this browser ─────────────────────────────────
const key = (userId, type) => `ss_last_${userId}_${type}`;

export function saveLastResult(userId, type, item) {
  if (!userId) return;
  try { localStorage.setItem(key(userId, type), JSON.stringify({ ...item, type, savedAt: Date.now() })); } catch { /* storage full or blocked */ }
}

export function loadLastResult(userId, type) {
  if (!userId) return null;
  try {
    const raw = localStorage.getItem(key(userId, type));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearLastResult(userId, type) {
  if (!userId) return;
  try { localStorage.removeItem(key(userId, type)); } catch { /* ignore */ }
}

export const TYPE_LABELS = { script: 'Script', ad: 'Ad', video_prompt: 'Video prompts' };
export const TAB_FOR_TYPE = { script: 'script', ad: 'ad', video_prompt: 'video-prompt' };
