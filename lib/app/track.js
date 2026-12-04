import { getAccessToken } from './aiClient';

// Records what signed-in users do on the way to paying (see /api/track).
// Fire and forget: tracking must never slow down or break the app.
export function track(name, props = {}) {
  if (typeof window === 'undefined') return;
  (async () => {
    try {
      const token = await getAccessToken();
      if (!token) return;
      await fetch('/api/track', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name, props, path: window.location.pathname }),
      });
    } catch (_e) { /* ignore */ }
  })();
}
