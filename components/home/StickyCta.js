import { useEffect, useState } from 'react';
import Link from 'next/link';

// Phones only: once the visitor scrolls past the hero, keep the main button in reach.
export default function StickyCta({ href = '/register', label = 'Write My First Script Free →', note = '3 free scripts · No credit card' }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 700;
      setShow(window.scrollY > 650 && !nearEnd);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`fixed inset-x-0 bottom-0 z-[900] border-t border-zinc-100 bg-white/95 px-3 pb-2 pt-3 backdrop-blur transition-transform duration-300 md:hidden ${show ? 'translate-y-0' : 'pointer-events-none translate-y-full opacity-0'}`}>
      <Link href={href} className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-400 py-3.5 text-[15px] font-bold text-white shadow-brand">
        {label}
      </Link>
      <p className="mt-1.5 text-center text-[11px] font-medium text-zinc-500">{note}</p>
    </div>
  );
}
