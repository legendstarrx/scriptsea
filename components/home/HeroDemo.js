import { useEffect, useState } from 'react';
import Icon from '../ui/Icon';

// A looping, made-up example of the app at work: paste a link, the page gets read,
// the ad gets written, then the clips. Pure CSS/JS, no video file to load.
const URL_TEXT = 'yourstore.com/vitamin-c-serum';
const FACTS = ['$24 · 30 ml bottle', 'Free shipping over $35', '1 real review found'];
const LINES = [
  'I stopped covering my dark spots with makeup. Here’s why.',
  'One drop of this vitamin C serum every morning. That’s it.',
  'A reviewer said her spots faded in about two weeks.',
  'It’s $24, and shipping is free over $35. Link below.',
];
const CLIPS = [
  { label: 'Clip 1', meta: '8s · Omni Flash' },
  { label: 'Clip 2', meta: '10s · Omni Flash' },
  { label: 'Clip 3', meta: '7s · Omni Flash' },
];

// Timeline in ms: typing, reading the page, writing lines, clips, hold.
const T_TYPE = 1600;
const T_READ = 1500;
const T_LINE = 750;
const T_CLIPS = 1400;
const T_HOLD = 3200;
const TOTAL = T_TYPE + T_READ + LINES.length * T_LINE + T_CLIPS + T_HOLD;

export default function HeroDemo() {
  const [t, setT] = useState(TOTAL - T_HOLD); // first paint shows the finished result
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) return undefined;
    setReduced(false);
    setT(0);
    const start = Date.now();
    const id = setInterval(() => setT((Date.now() - start) % TOTAL), 60);
    return () => clearInterval(id);
  }, []);

  const typed = reduced ? URL_TEXT.length : Math.min(URL_TEXT.length, Math.floor((t / T_TYPE) * URL_TEXT.length));
  const afterType = t - T_TYPE;
  const reading = afterType >= 0 && afterType < T_READ;
  const factsShown = afterType < 0 ? 0 : Math.min(FACTS.length, Math.floor(afterType / (T_READ / FACTS.length)) + 1);
  const afterRead = afterType - T_READ;
  const linesShown = afterRead < 0 ? 0 : Math.min(LINES.length, Math.floor(afterRead / T_LINE) + 1);
  const afterLines = afterRead - LINES.length * T_LINE;
  const clipsShown = afterLines < 0 ? 0 : Math.min(CLIPS.length, Math.floor(afterLines / (T_CLIPS / CLIPS.length)) + 1);
  const writing = afterRead >= 0 && linesShown < LINES.length;

  return (
    <div className="relative mx-auto w-full min-w-0 max-w-[540px]" aria-hidden="true">
      {/* glow behind the window */}
      <div className="absolute -inset-6 -z-10 rounded-[40px] bg-gradient-to-tr from-brand-400/30 via-brand-200/20 to-transparent blur-2xl" />

      <div className="overflow-hidden rounded-[22px] bg-white shadow-[0_24px_70px_rgba(15,15,20,0.16)] ring-1 ring-zinc-900/5">
        {/* window bar */}
        <div className="flex items-center gap-2 border-b border-zinc-100 bg-zinc-50/80 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 flex items-center gap-1.5 text-xs font-semibold text-zinc-500">
            <img src="/favicon.svg" alt="" width={14} height={14} className="rounded" /> ScriptSea · Ad Scripts
          </span>
        </div>

        <div className="space-y-4 p-5">
          {/* input */}
          <div className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 shadow-sm">
            <Icon name="link" className="h-4 w-4 shrink-0 text-brand-500" />
            <span className="min-w-0 flex-1 truncate font-mono text-[13px] text-zinc-800">
              {URL_TEXT.slice(0, typed)}
              {typed < URL_TEXT.length && <span className="ml-px inline-block h-4 w-[2px] translate-y-[3px] animate-pulse bg-brand-500" />}
            </span>
            <span className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold text-white transition ${typed >= URL_TEXT.length ? 'bg-brand-500' : 'bg-brand-300'}`}>
              Write my ad
            </span>
          </div>

          {/* facts read from the page */}
          <div className="min-h-[30px]">
            {(reading || afterRead >= 0 || reduced) && (
              <div className="flex flex-wrap gap-1.5">
                {FACTS.slice(0, reduced ? FACTS.length : factsShown).map((f) => (
                  <span key={f} className="inline-flex animate-fade-up items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    <Icon name="check" className="h-3 w-3" strokeWidth={3} /> {f}
                  </span>
                ))}
                {reading && <span className="px-1 py-1 text-[11px] font-medium text-zinc-400">Reading your page…</span>}
              </div>
            )}
          </div>

          {/* the ad */}
          <div className="rounded-2xl border border-brand-100 bg-brand-50/40 p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600">Your ad · 30s · TikTok</span>
              {writing && <span className="text-[11px] font-medium text-zinc-400">Writing…</span>}
            </div>
            <div className="min-h-[124px] space-y-1.5">
              {LINES.slice(0, reduced ? LINES.length : linesShown).map((line, i) => (
                <p key={line} className={`animate-fade-up text-[13.5px] leading-relaxed ${i === 0 ? 'font-semibold text-zinc-950' : 'text-zinc-700'}`}>
                  {i === 0 ? <span className="rounded bg-brand-100 px-1">{line}</span> : line}
                </p>
              ))}
            </div>
          </div>

          {/* clips */}
          <div className="grid min-h-[58px] grid-cols-3 gap-2">
            {CLIPS.slice(0, reduced ? CLIPS.length : clipsShown).map((c) => (
              <div key={c.label} className="animate-fade-up rounded-xl bg-zinc-950 px-3 py-2.5 text-white">
                <div className="flex items-center gap-1.5 text-[11px] font-bold"><Icon name="video" className="h-3.5 w-3.5 text-brand-400" /> {c.label}</div>
                <div className="mt-0.5 text-[10.5px] text-zinc-400">{c.meta}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* floating badges */}
      <div className="absolute -top-4 right-10 hidden rotate-[3deg] items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs font-bold text-zinc-800 shadow-lift ring-1 ring-zinc-900/5 sm:flex">
        <Icon name="zap" className="h-4 w-4 text-amber-500" /> Done in under 60s
      </div>
      <div className="absolute -bottom-4 left-10 hidden rotate-[-2deg] items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs font-bold text-zinc-800 shadow-lift ring-1 ring-zinc-900/5 sm:flex">
        <Icon name="sparkles" className="h-4 w-4 text-brand-500" /> 3 extra hooks to test
      </div>
    </div>
  );
}
