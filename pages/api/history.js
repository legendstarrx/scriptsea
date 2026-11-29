import { supabaseAdmin } from '../../lib/supabaseAdmin';
import { requireUser, sendUsageError } from '../../lib/server/usage';

const TYPES = ['script', 'ad', 'video_prompt'];
const LIST_COLUMNS = 'id, type, title, model, created_at';
const FULL_COLUMNS = 'id, type, title, inputs, output, model, created_at';

// Supabase returns this when supabase/007_generations.sql hasn't been run yet.
const missingTable = (error) => /relation .*generations.* does not exist|could not find the table/i.test(error?.message || '');

/**
 * GET    /api/history              → { items: [{ id, type, title, model, created_at }] } newest first
 * GET    /api/history?id=…         → { item } with inputs and output
 * GET    /api/history?latest=1     → { latest: { script, ad, video_prompt } } full rows, for restoring tabs
 * DELETE /api/history?id=…         → { ok: true }
 * Every query is filtered to the signed-in user.
 */
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const user = await requireUser(req);
    const { id, latest } = req.query;

    if (req.method === 'GET' && id) {
      const { data, error } = await supabaseAdmin.from('generations').select(FULL_COLUMNS).eq('user_id', user.id).eq('id', id).maybeSingle();
      if (error) throw error;
      if (!data) return res.status(404).json({ error: 'Not found' });
      return res.status(200).json({ item: data });
    }

    if (req.method === 'GET' && latest) {
      const rows = await Promise.all(TYPES.map((type) => supabaseAdmin
        .from('generations').select(FULL_COLUMNS).eq('user_id', user.id).eq('type', type)
        .order('created_at', { ascending: false }).limit(1).maybeSingle()));
      const firstError = rows.find((r) => r.error)?.error;
      if (firstError) throw firstError;
      return res.status(200).json({ latest: Object.fromEntries(TYPES.map((t, i) => [t, rows[i].data || null])) });
    }

    if (req.method === 'GET') {
      const { data, error } = await supabaseAdmin.from('generations').select(LIST_COLUMNS).eq('user_id', user.id)
        .order('created_at', { ascending: false }).limit(100);
      if (error) throw error;
      return res.status(200).json({ items: data || [] });
    }

    if (req.method === 'DELETE' && id) {
      const { error } = await supabaseAdmin.from('generations').delete().eq('user_id', user.id).eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    if (missingTable(err)) return res.status(503).json({ error: 'history_unavailable', message: 'History isn’t switched on yet.' });
    if (err?.status && err?.body) return sendUsageError(res, err);
    console.error('[history]', err?.message || err);
    return res.status(500).json({ error: 'Could not load your history. Please try again.' });
  }
}
