import { supabaseAdmin } from '../supabaseAdmin';

// The welcome email, sent once per account straight from the site as a one-off
// (transactional) email: no newsletter footer, no tracking, so it has the best
// chance of landing in the main inbox instead of Promotions.
// Uses the same SENDER_API_TOKEN as the email list. Never throws.

const FROM = { email: 'support@scriptsea.com', name: 'ScriptSea' };
const SUBJECT = 'Your first script is one line away';

function bodies(firstname) {
  const hi = firstname ? `Hi ${firstname},` : 'Hi,';
  const text = [
    hi,
    '',
    'Welcome to ScriptSea. You have 3 free generations.',
    '',
    'The fastest way to use one: open the Script Writer, type one line about your video, pick 15 or 30 seconds, and hit write. You get a script that opens with a hook and fits your length to the word.',
    '',
    'Selling something? Paste your product link into Ad Scripts and you get the ad plus 3 extra hooks to test.',
    '',
    'Write your first script: https://www.scriptsea.com/generate',
    '',
    'Quick question: what kind of videos do you make? Just hit reply and tell me. I read every reply.',
    '',
    'The ScriptSea team',
    '',
    'You are getting this because you created a ScriptSea account.',
  ].join('\n');

  const p = 'margin:0 0 16px;font-size:15px;line-height:1.6;color:#222;';
  const html = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;max-width:560px;">
<p style="${p}">${hi}</p>
<p style="${p}">Welcome to ScriptSea. You have 3 free generations.</p>
<p style="${p}">The fastest way to use one: open the Script Writer, type one line about your video, pick 15 or 30 seconds, and hit write. You get a script that opens with a hook and fits your length to the word.</p>
<p style="${p}">Selling something? Paste your product link into Ad Scripts and you get the ad plus 3 extra hooks to test.</p>
<p style="${p}">Write your first script: <a href="https://www.scriptsea.com/generate" style="color:#FF3366;">https://www.scriptsea.com/generate</a></p>
<p style="${p}">Quick question: what kind of videos do you make? Just hit reply and tell me. I read every reply.</p>
<p style="${p}">The ScriptSea team</p>
<p style="margin:24px 0 0;font-size:12px;color:#999;">You are getting this because you created a ScriptSea account.</p>
</div>`;
  return { text, html };
}

export async function sendWelcomeOnce(user, firstname) {
  const token = process.env.SENDER_API_TOKEN;
  if (!token || !user?.id || !user?.email || !supabaseAdmin) return false;
  try {
    // Already sent? (one row per account in the events table)
    const { data: sent } = await supabaseAdmin
      .from('events').select('id').eq('user_id', user.id).eq('name', 'welcome_sent').limit(1);
    if (sent && sent.length) return true;

    const { text, html } = bodies(firstname);
    const response = await fetch('https://api.sender.net/v2/message/send', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        from: FROM,
        to: { email: user.email, ...(firstname ? { name: firstname } : {}) },
        subject: SUBJECT,
        text,
        html,
      }),
    });
    if (!response.ok) {
      const body = await response.text().catch(() => '');
      console.error('Welcome email failed:', response.status, body.slice(0, 300));
      return false;
    }
    await supabaseAdmin.from('events').insert({ user_id: user.id, name: 'welcome_sent', props: {} });
    return true;
  } catch (err) {
    console.error('Welcome email error:', err?.message || err);
    return false;
  }
}
