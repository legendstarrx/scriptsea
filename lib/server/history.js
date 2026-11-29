import { supabaseAdmin } from '../supabaseAdmin';

// Saved generations (table public.generations, supabase/007_generations.sql).
// Saving is best effort: if the table isn't there yet, generation still works.

const TYPES = ['script', 'ad', 'video_prompt'];
const MAX_OUTPUT_CHARS = 400000; // ~a 60-minute script plus headroom

/** Saves one generation for the user. Returns the new row id, or null. */
export async function saveGeneration({ userId, type, title = '', inputs = {}, output = {}, model = '' }) {
  if (!supabaseAdmin || !userId || !TYPES.includes(type)) return null;
  try {
    if (JSON.stringify(output).length > MAX_OUTPUT_CHARS) return null;
    const { data, error } = await supabaseAdmin
      .from('generations')
      .insert({ user_id: userId, type, title: String(title || '').slice(0, 200), inputs, output, model: String(model || '').slice(0, 80) })
      .select('id')
      .maybeSingle();
    if (error) {
      console.warn('[history] save skipped:', error.message);
      return null;
    }
    return data?.id || null;
  } catch (err) {
    console.warn('[history] save failed:', err?.message);
    return null;
  }
}

/** A short title for the History list, from the script's own title or the input. */
export function titleFrom(text = '', fallback = '') {
  const t = String(text || '').match(/^#\s*Title\s*\n+(.+)$/im)?.[1]
    || String(fallback || '').split('\n').find((l) => l.trim())
    || '';
  return t.replace(/^["'“”]+|["'“”]+$/g, '').trim().slice(0, 120);
}
