import { useState } from 'react';
import Link from 'next/link';
import Icon from '../ui/Icon';

// Two paths: creators go to the script writer, business owners go straight to Ad Scripts.
const AD_SIGNUP = `/register?next=${encodeURIComponent('/generate?tab=ads')}`;

const PATHS = {
  content: {
    tab: 'I make content',
    icon: 'video',
    title: 'Post More Without Writing More',
    points: [
      'One line in, a script people watch to the end',
      'Hook first, exact length, sounds like a real person',
      'Then prompts for every clip, with the same face in each one',
    ],
    cta: { href: '/register', label: 'Write My First Script Free →' },
  },
  product: {
    tab: 'I sell a product',
    icon: 'megaphone',
    title: 'Paste Your Product Link. Get an Ad That Sells.',
    points: [
      'We read your page for the product, price, offer and real reviews',
      'You get the ad, the ad copy, 3 extra hooks to test and the on-screen text',
      'Then video prompts for every scene, ready for AI video',
    ],
    note: 'All for less than hiring a creative strategist for one ad.',
    cta: { href: AD_SIGNUP, label: 'Write My First Ad Free →' },
  },
};

// What the fact check looks like in the app (example product).
const FACTS = [
  'Price: $24 for a 30 ml bottle',
  'Offer: free shipping over $35 (from your page banner)',
  'Review quote: “My dark spots faded in about two weeks.”',
];

export default function AudienceSwitch() {
  const [path, setPath] = useState('content');
  const p = PATHS[path];

  return (
    <section className="bg-zinc-50/70 px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div role="tablist" aria-label="What do you need?" className="mx-auto mb-12 flex w-fit max-w-full gap-1.5 rounded-full bg-white p-1.5 shadow-card ring-1 ring-zinc-900/5">
          {Object.entries(PATHS).map(([id, item]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={path === id}
              onClick={() => setPath(id)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-bold transition sm:px-5 sm:text-[15px] ${path === id ? 'bg-brand-500 text-white shadow-brand' : 'text-zinc-600 hover:text-zinc-900'}`}
            >
              <Icon name={item.icon} className="h-4 w-4" /> {item.tab}
            </button>
          ))}
        </div>

        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="mb-5 text-[clamp(1.6rem,3.6vw,2.3rem)] font-extrabold leading-[1.15] tracking-tight text-zinc-950">{p.title}</h2>
            <ul className="mb-5 space-y-3">
              {p.points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-[16px] text-zinc-600">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white"><Icon name="check" className="h-3 w-3" strokeWidth={3.5} /></span>
                  {pt}
                </li>
              ))}
            </ul>
            {p.note && <p className="mb-6 text-[15px] font-semibold text-zinc-900">{p.note}</p>}
            <Link href={p.cta.href} className="inline-block rounded-xl bg-gradient-to-br from-brand-500 to-brand-400 px-7 py-3.5 text-[15px] font-bold text-white shadow-brand transition hover:brightness-105">
              {p.cta.label}
            </Link>
            {path === 'product' && (
              <Link href="/ugc-ad-script-generator" className="mt-4 block text-[15px] font-semibold text-brand-500 hover:text-brand-600">
                See how the ad script generator works →
              </Link>
            )}
            {path === 'product' && (
              <Link href="/business" className="mt-2 block text-[15px] font-semibold text-zinc-700 hover:text-zinc-950">
                ScriptSea for business owners →
              </Link>
            )}
          </div>

          {path === 'product' ? (
            <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-zinc-900/5">
              <p className="mb-1 flex items-center gap-2 text-base font-bold text-zinc-950"><Icon name="shield" className="h-4 w-4 text-emerald-500" /> What we used from your site</p>
              <p className="mb-4 text-sm text-zinc-500">Every ad shows the facts it took from your page, so you can check them before it runs. No made-up reviews or discounts.</p>
              <ul className="space-y-2">
                {FACTS.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 rounded-xl bg-emerald-50/60 px-3.5 py-3 text-[15px] text-zinc-700">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" strokeWidth={3} /> {f}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-zinc-400">Example product</p>
            </div>
          ) : (
            <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-zinc-900/5">
              <p className="mb-4 text-base font-bold text-zinc-950">Built for how you post</p>
              {[
                { t: 'TikTok, Reels and Shorts, 15 to 60 seconds', i: 'tiktok' },
                { t: 'Long YouTube videos up to 60 minutes', i: 'youtube' },
                { t: 'Faceless channels with AI visuals in every scene', i: 'sparkles' },
              ].map(({ t, i }) => (
                <div key={t} className="mb-2 flex items-center gap-3 rounded-xl bg-zinc-50 px-3.5 py-3 text-[15px] text-zinc-700">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-brand-500 shadow-sm"><Icon name={i} className="h-4 w-4" /></span> {t}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
