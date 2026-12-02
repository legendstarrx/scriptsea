// Google AdSense settings. The publisher ID is public (it appears in every ad tag), so it is
// the default here; NEXT_PUBLIC_ADSENSE_CLIENT in Vercel overrides it if it is ever set.
export const ADSENSE_CLIENT = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT || 'ca-pub-8799967984826970').trim();

/** "ca-pub-123" → "pub-123" (the form ads.txt uses). */
export const ADSENSE_PUB_ID = ADSENSE_CLIENT.replace(/^ca-/, '');
