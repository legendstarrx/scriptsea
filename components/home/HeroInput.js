import { useState } from 'react';
import { useRouter } from 'next/router';
import Icon from '../ui/Icon';

// The hero's own input box. Whatever the visitor types is kept for after sign-up,
// so the app opens with their idea (or product link) already filled in.
// mode="auto": a link goes to Ad Scripts, anything else to the script writer.
// mode="ad": everything goes to Ad Scripts (a link, or a one-line product description).
const looksLikeLink = (v) => /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(v.trim());

export default function HeroInput({
  cta = 'Write My First Script Free',
  placeholder = 'Your video idea or product link',
  mode = 'auto',
  icon = 'sparkles',
}) {
  const router = useRouter();
  const [value, setValue] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const v = value.trim();
    const isLink = v && looksLikeLink(v);
    let next = mode === 'ad' ? '/generate?tab=ads' : '/generate';
    if (v) {
      let kind = isLink ? 'link' : 'idea';
      if (mode === 'ad' && !isLink) kind = 'product';
      if (isLink) next = '/generate?tab=ads';
      try { localStorage.setItem('ss_prefill', JSON.stringify({ kind, value: v.slice(0, 500), at: Date.now() })); } catch (_e) { /* fine */ }
    }
    router.push(`/register?next=${encodeURIComponent(next)}`);
  };

  return (
    <form onSubmit={submit} className="w-full">
      <div className="flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-[0_10px_40px_rgba(255,51,102,0.16)] ring-1 ring-brand-100 sm:flex-row sm:items-center">
        <label htmlFor={`hero-input-${mode}`} className="sr-only">{placeholder}</label>
        <div className="flex min-w-0 flex-1 items-center gap-2.5 px-3 py-2">
          <Icon name={icon} className="h-5 w-5 shrink-0 text-brand-500" />
          <input
            id={`hero-input-${mode}`}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={placeholder}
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
