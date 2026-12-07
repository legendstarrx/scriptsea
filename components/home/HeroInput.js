import { useState } from 'react';
import { useRouter } from 'next/router';
import Icon from '../ui/Icon';

// The hero's own input box. Whatever the visitor types is kept for after sign-up,
// so the app opens with their idea (or product link) already filled in.
const looksLikeLink = (v) => /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(v.trim());

export default function HeroInput({ cta = 'Write My First Script Free' }) {
  const router = useRouter();
  const [value, setValue] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const v = value.trim();
    let next = '/generate';
    if (v) {
      const kind = looksLikeLink(v) ? 'link' : 'idea';
      if (kind === 'link') next = '/generate?tab=ads';
      try { localStorage.setItem('ss_prefill', JSON.stringify({ kind, value: v.slice(0, 500), at: Date.now() })); } catch (_e) { /* fine */ }
    }
    router.push(`/register?next=${encodeURIComponent(next)}`);
  };

  return (
    <form onSubmit={submit} className="w-full">
      <div className="flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-[0_10px_40px_rgba(255,51,102,0.16)] ring-1 ring-brand-100 sm:flex-row sm:items-center">
        <label htmlFor="hero-idea" className="sr-only">Your video idea or product link</label>
        <div className="flex min-w-0 flex-1 items-center gap-2.5 px-3 py-2">
          <Icon name="sparkles" className="h-5 w-5 shrink-0 text-brand-500" />
          <input
            id="hero-idea"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Your video idea or product link"
            className="w-full min-w-0 border-0 bg-transparent text-[15px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-0"
            style={{ boxShadow: 'none' }}
            autoComplete="off"
          />
        </div>
        <button
          type="submit"
          className="flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-br from-brand-500 to-brand-400 px-6 py-3.5 text-[15px] font-bold text-white shadow-brand transition hover:brightness-105"
        >
          {cta} <Icon name="arrowRight" className="h-4 w-4" strokeWidth={2.5} />
        </button>
      </div>
    </form>
  );
}
