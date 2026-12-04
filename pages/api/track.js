import { supabaseAdmin } from '../../lib/supabaseAdmin';
import { requireUser } from '../../lib/server/usage';

// Events we record. Scripts made and payments already live in their own tables.
const EVENTS = ['upgrade_opened', 'checkout_started', 'script_copied', 'export_locked_click'];

/**
 * POST /api/track  { name, props, path }  (signed-in users only)
 * Saves one row in the "events" table (supabase/008_events.sql).
 * Always answers 204 so tracking can never break the app.
 */
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).end();
  try {
    const user = await requireUser(req);
    const { name, props, path } = req.body || {};
    if (!EVENTS.includes(name)) return res.status(204).end();
    const safeProps = props && typeof props === 'object' ? JSON.parse(JSON.stringify(props).slice(0, 500)) : {};
    await supabaseAdmin.from('events').insert({
      user_id: user.id,
      name,
      props: safeProps,
      path: typeof path === 'string' ? path.slice(0, 200) : null,
    });
  } catch (_e) { /* not signed in, table missing, bad body: ignore */ }
  return res.status(204).end();
}
