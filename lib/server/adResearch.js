import { supabaseAdmin } from '../supabaseAdmin';

// Finds the longest-running ads in a niche from the Meta Ad Library (through Apify's
// official Facebook Ads scraper). An ad that has run for weeks is very likely paying
// for itself, so "days running" is the signal for what's winning.
// Server-only. Every failure returns [] so the ad still gets written without research.

const ACTOR = 'apify~facebook-ads-scraper';
const TOKEN = process.env.APIFY_TOKEN || '';
const CACHE_DAYS = 3;
const DAY = 86400000;

export const researchConfigured = Boolean(TOKEN);

const STOP = new Set(['the', 'and', 'for', 'with', 'new', 'best', 'buy', 'shop', 'product', 'products', 'item', 'collections', 'collection', 'p', 'dp', 'pd', 'html', 'htm', 'php', 'aspx', 'index', 'en', 'us', 'uk', 'pack', 'set', 'kit', 'ml', 'oz', 'pcs', 'size', 'color', 'colour', 'variant', 'sale', 'official', 'store']);

/** A search phrase from the product URL itself ("/products/vitamin-c-serum-30ml" -> "vitamin c serum"), or null. */
export function keywordFromUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    const parts = url.pathname.split('/').filter(Boolean).reverse();
    for (const part of parts) {
      const words = decodeURIComponent(part)
        .toLowerCase()
        .replace(/\.[a-z]{2,5}$/, '')
        .split(/[-_+\s]+/)
        .filter((w) => w && !/\d/.test(w) && !STOP.has(w));
      if (words.length >= 2) return words.slice(0, 4).join(' ');
    }
  } catch (_e) { /* not a URL */ }
  return null;
}

const libraryUrl = (q, country) => `https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=${country}&is_targeted_country=false&media_type=all&q=${encodeURIComponent(q)}&search_type=keyword_unordered`;

const norm = (s = '') => String(s).toLowerCase().replace(/\s+/g, ' ').trim();
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

function bodyText(ad) {
  const b = ad?.snapshot?.body;
  const text = typeof b === 'string' ? b : b?.text || ad?.snapshot?.cards?.[0]?.body || '';
  return String(text || '').trim();
}

function daysRunning(ad, now) {
  let start = Number(ad?.startDate || 0);
  if (!start && ad?.startDateFormatted) start = Date.parse(ad.startDateFormatted);
  else if (start && start < 1e12) start *= 1000; // seconds -> ms
  if (!start || Number.isNaN(start)) return 0;
  return Math.max(0, Math.floor((now - start) / DAY));
}

/** Turns raw scraper items into the top few winning ads, best first. */
export function rankAds(items, { excludeHost = '', max = 6 } = {}) {
  const now = Date.now();
  const seenText = new Set();
  const perPage = {};
  const ads = [];
  (items || []).forEach((ad) => {
    const text = bodyText(ad);
    // Skip empty ads and catalog templates like "{{product.name}}".
    if (text.length < 25 || /\{\{.*\}\}/.test(text)) return;
    const link = ad?.snapshot?.linkUrl || '';
    if (excludeHost && host(link) && host(link).endsWith(excludeHost)) return; // the customer's own ads
    const key = norm(text).slice(0, 90);
    if (seenText.has(key)) return;
    const page = String(ad?.pageName || ad?.snapshot?.pageName || 'An advertiser').slice(0, 80);
    if ((perPage[page] || 0) >= 2) return;
    seenText.add(key);
    perPage[page] = (perPage[page] || 0) + 1;
    const days = daysRunning(ad, now);
    const hasVideo = Boolean(ad?.snapshot?.videos?.length || ad?.snapshot?.cards?.some?.((c) => c.videoHdUrl || c.videoSdUrl));
    ads.push({
      page,
      days,
      hasVideo,
      text: text.slice(0, 700),
      title: String(ad?.snapshot?.title || '').slice(0, 140),
      cta: String(ad?.snapshot?.ctaText || '').slice(0, 40),
      url: ad?.adArchiveID ? `https://www.facebook.com/ads/library/?id=${ad.adArchiveID}` : '',
    });
  });
  // Longest running first; video ads get a small boost since we write video ads.
  return ads
    .sort((a, b) => (b.days + (b.hasVideo ? 10 : 0)) - (a.days + (a.hasVideo ? 10 : 0)))
    .slice(0, max);
}

async function readCache(key) {
  if (!supabaseAdmin) return null;
  try {
    const { data } = await supabaseAdmin.from('ad_research_cache').select('ads, created_at').eq('key', key).maybeSingle();
    if (data && Date.now() - Date.parse(data.created_at) < CACHE_DAYS * DAY) return data.ads;
  } catch (_e) { /* table missing or offline: just skip the cache */ }
  return null;
}

async function writeCache(key, ads) {
  if (!supabaseAdmin || !ads?.length) return;
  try {
    await supabaseAdmin.from('ad_research_cache').upsert({ key, ads, created_at: new Date().toISOString() });
  } catch (_e) { /* best effort */ }
}

/**
 * Searches the Ad Library for each phrase (max 2) and returns the top winning ads.
 * Cached for a few days per search, so regenerating an ad doesn't pay for the same search.
 */
export async function findWinningAds({ phrases, country = 'US', excludeHost = '', limit = 24, timeoutSecs = 60 }) {
  const list = [...new Set((phrases || []).map((p) => norm(p).slice(0, 60)).filter((p) => p.length > 2))].slice(0, 2);
  if (!TOKEN || !list.length) return [];
  const key = `${country}:${list.join('|')}`;

  const cached = await readCache(key);
  if (cached) return rankAds(cached, { excludeHost });

  try {
    const res = await fetch(
      `https://api.apify.com/v2/acts/${ACTOR}/run-sync-get-dataset-items?timeout=${timeoutSecs}&maxItems=${limit}&clean=true`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${TOKEN}` },
        body: JSON.stringify({
          startUrls: list.map((q) => ({ url: libraryUrl(q, country) })),
          resultsLimit: Math.ceil(limit / list.length),
          activeStatus: 'active',
        }),
        signal: AbortSignal.timeout((timeoutSecs + 15) * 1000),
      },
    );
    if (!res.ok) {
      console.warn('[adResearch] apify status', res.status);
      return [];
    }
    const items = await res.json();
    if (!Array.isArray(items) || !items.length) return [];
    // Keep only what ranking needs, so the cache row stays small.
    const slim = items.map((ad) => ({
      adArchiveID: ad.adArchiveID,
      pageName: ad.pageName,
      startDate: ad.startDate,
      startDateFormatted: ad.startDateFormatted,
      snapshot: {
        body: { text: bodyText(ad) },
        title: ad?.snapshot?.title,
        ctaText: ad?.snapshot?.ctaText,
        linkUrl: ad?.snapshot?.linkUrl,
        pageName: ad?.snapshot?.pageName,
        videos: (ad?.snapshot?.videos || []).length ? [{ v: 1 }] : [],
      },
    }));
    await writeCache(key, slim);
    return rankAds(slim, { excludeHost });
  } catch (err) {
    console.warn('[adResearch] failed', err?.name, err?.message);
    return [];
  }
}

/** The research as a block for the writing prompt. */
export function adsForPrompt(ads) {
  return ads.map((a, i) => [
    `Ad ${i + 1}: ${a.page}, running ${a.days} days${a.hasVideo ? ', video' : ''}${a.cta ? `, button "${a.cta}"` : ''}`,
    a.title ? `Headline: ${a.title}` : null,
    `Text: ${a.text.replace(/\s+/g, ' ')}`,
  ].filter(Boolean).join('\n')).join('\n\n');
}

/** The research as the "## Built from" section appended to the saved ad. */
export function builtFromSection(ads) {
  if (!ads?.length) return '';
  const lines = ads.map((a) => {
    const first = a.text.replace(/\s+/g, ' ').split(/(?<=[.!?])\s/)[0].slice(0, 120);
    return `- ${a.page.replace(/[|·]/g, ' ')} · ${a.days} days · ${first.replace(/\|/g, ' ')}${a.url ? ` | ${a.url}` : ''}`;
  });
  return `\n\n## Built from\n${lines.join('\n')}`;
}
