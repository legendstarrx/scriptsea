import { requireUser } from '../../lib/server/usage';
import { sendWelcomeOnce } from '../../lib/server/welcomeEmail';

// Adds a newly signed-up user (Google or email) to the Sender list, which starts
// the welcome emails. Needs SENDER_API_TOKEN in Vercel; without it this does nothing.
// SENDER_GROUP_ID is the "ScriptSea users" group in Sender (defaults to eVkw45).
//
// Only accounts created on or after NEWSLETTER_START are added: older users signed
// up before the sign-up page mentioned these emails.
const NEWSLETTER_START = new Date('2026-12-04T06:00:00Z');

/**
 * POST /api/subscribe   (signed-in users only, no body needed)
 * Answers 200 { done } and never an error, so it can never break sign-in.
 * done: true  = added, or nothing to do (older account) -> the browser stops asking
 * done: false = not configured or Sender failed       -> the browser tries again next visit
 */
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).end();

  const token = process.env.SENDER_API_TOKEN;
  if (!token) return res.status(200).json({ done: false });

  try {
    const user = await requireUser(req);
    if (!user?.email) return res.status(200).json({ done: true });
    if (user.created_at && new Date(user.created_at) < NEWSLETTER_START) return res.status(200).json({ done: true });

    const meta = user.user_metadata || {};
    const fullName = String(meta.display_name || meta.full_name || meta.name || '').trim();
    const firstname = fullName ? fullName.split(/\s+/)[0] : '';

    const response = await fetch('https://api.sender.net/v2/subscribers', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        email: user.email,
        ...(firstname ? { firstname } : {}),
        groups: [process.env.SENDER_GROUP_ID || 'eVkw45'],
        trigger_automation: true,
      }),
    });
    if (!response.ok) {
      const body = await response.text().catch(() => '');
      console.error('Sender subscribe failed:', response.status, body.slice(0, 300));
      return res.status(200).json({ done: false });
    }
    // Welcome email goes out from here as a one-off email (once per account).
    await sendWelcomeOnce(user, firstname);
    return res.status(200).json({ done: true });
  } catch (err) {
    console.error('Sender subscribe error:', err?.message || err);
  }
  return res.status(200).json({ done: false });
}
