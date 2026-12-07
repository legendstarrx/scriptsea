import { claudeConfigured, generate, GenerationError, MODEL } from '../../../lib/server/claude';
import { saveGeneration, titleFrom } from '../../../lib/server/history';
import { refundCredit, requireUser, reserveCredit, sendUsageError } from '../../../lib/server/usage';
import { buildBriefRequest, buildScriptRequest, parseBrief } from '../../../lib/server/prompts/script';
import { adsForPrompt, builtFromSection, findWinningAds, keywordFromUrl, researchConfigured } from '../../../lib/server/adResearch';

export const config = { maxDuration: 300 };

const FREE_DURATIONS = ['15 sec', '30 sec'];
const UNREADABLE = 'We couldn’t read that page (some sites block automatic reading). Add a short description of your product and try again. This one didn’t use a credit.';

const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

/**
 * Ads, in three steps:
 * 1. A quick, low-effort read of the product page: the facts (brief) and what to search for.
 * 2. The Meta Ad Library search for the longest-running ads in that niche. When the link
 *    itself names the product, this starts at the same time as step 1.
 * 3. The ad itself, written with full effort from the brief plus the winning ads.
 * Any step that fails falls back gracefully, so the user still gets an ad.
 */
async function writeAd(body) {
  const started = Date.now();
  const briefReq = buildBriefRequest(body);
  const excludeHost = briefReq.url ? hostOf(briefReq.url) : '';
  const urlPhrase = briefReq.url ? keywordFromUrl(briefReq.url) : null;
  const early = researchConfigured && urlPhrase
    ? findWinningAds({ phrases: [urlPhrase], excludeHost })
    : Promise.resolve([]);

  let brief = '';
  let phrases = [];
  try {
    const parsed = parseBrief(await generate({
      system: briefReq.system,
      user: briefReq.user,
      tools: briefReq.tools,
      effort: 'low',
      maxTokens: 6000,
    }));
    if (parsed.unreadable) {
      if (!String(body.product || '').trim()) return { unreadable: true };
    } else {
      brief = parsed.brief;
      phrases = parsed.phrases;
    }
  } catch (err) {
    if (err instanceof GenerationError && err.code === 'refusal') throw err;
    console.warn('[script] brief step failed, writing without it:', err?.message);
  }

  let ads = await early.catch(() => []);
  if (researchConfigured && ads.length < 3 && phrases.length && Date.now() - started < 75000) {
    const more = await findWinningAds({ phrases, excludeHost }).catch(() => []);
    const seen = new Set(ads.map((a) => a.url || a.text));
    ads = [...ads, ...more.filter((a) => !seen.has(a.url || a.text))]
      .sort((a, b) => b.days - a.days)
      .slice(0, 6);
  }

  const request = buildScriptRequest(body, {
    brief,
    winningAds: ads.length ? adsForPrompt(ads) : '',
  });
  const text = await generate({
    system: request.system,
    user: request.user,
    tools: request.tools,
    effort: 'high',
    maxTokens: 16000,
  });
  if (/^\s*SITE_UNREADABLE\s*$/.test(text)) return { unreadable: true };
  console.log('[script] ad written', { ms: Date.now() - started, winningAds: ads.length, brief: Boolean(brief) });
  return { text: text + builtFromSection(ads) };
}

/**
 * POST /api/ai/script
 * Body: { mode: 'viral' | 'ad', duration, platform, tone, ...mode fields }
 * The prompt is built here from validated settings, never taken from the client.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!claudeConfigured) return res.status(500).json({ error: 'AI is not configured.' });

  const b = req.body || {};
  const isAd = b.mode === 'ad';
  let request = null;
  try {
    // Validates the settings up front (throws a readable message on bad input).
    request = isAd ? (buildBriefRequest(b), null) : buildScriptRequest(b);
  } catch (message) {
    return res.status(400).json({ error: typeof message === 'string' ? message : 'Invalid request.' });
  }

  let ticket = null;
  try {
    const user = await requireUser(req);
    ticket = await reserveCredit(user, {
      freeAllowed: FREE_DURATIONS.includes(b.duration),
      proMessage: 'The free plan covers 15 and 30 second scripts. Go Pro for every length.',
    });

    let text;
    if (isAd) {
      const result = await writeAd(b);
      if (result.unreadable) {
        await refundCredit(ticket);
        ticket = null;
        return res.status(422).json({ error: UNREADABLE });
      }
      text = result.text;
    } else {
      text = await generate({
        system: request.system,
        user: request.user,
        tools: request.tools,
        // Long scripts are mostly output; medium keeps 60-minute scripts well inside the time limit.
        effort: request.longForm ? 'medium' : 'high',
        maxTokens: request.longForm ? 48000 : 16000,
      });
    }

    // Save to the user's History (best effort; never blocks the result).
    const inputs = isAd
      ? { mode: 'ad', url: b.url || '', product: b.product || '', audience: b.audience || '', proof: b.proof || '', angle: b.angle || 'auto', awareness: b.awareness || 'cold' }
      : { mode: 'viral', topic: b.topic || '', format: b.format || 'auto', creator: b.creator?.name || '', reference: b.reference || null };
    Object.assign(inputs, { duration: b.duration || '', platform: b.platform || '', tone: b.tone || 'auto' });
    const generationId = await saveGeneration({
      userId: user.id,
      type: isAd ? 'ad' : 'script',
      title: titleFrom(text, isAd ? (b.product || b.url) : b.topic),
      inputs,
      output: { text },
      model: MODEL,
    });
    return res.status(200).json({ text, generationId });
  } catch (err) {
    if (ticket) await refundCredit(ticket);
    if (err instanceof GenerationError) {
      console.error('[script]', err.code, err.message);
      return res.status(err.code === 'refusal' ? 422 : 502).json({ error: err.message });
    }
    if (err?.status && err?.body) return sendUsageError(res, err);
    console.error('[script] Claude API error:', err?.status, err?.message);
    return res.status(500).json({ error: 'Generation failed. Please try again.' });
  }
}
