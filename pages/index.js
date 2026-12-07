import React from 'react';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import Icon from '../components/ui/Icon';
import AudienceSwitch from '../components/home/AudienceSwitch';
import SeeWhatYouGet from '../components/home/SeeWhatYouGet';
import HeroDemo from '../components/home/HeroDemo';
import HeroInput from '../components/home/HeroInput';
import StickyCta from '../components/home/StickyCta';
import { useAuthRedirect } from '../hooks/useAuthRedirect';
import { organizationJsonLd, websiteJsonLd, softwareJsonLd, faqJsonLd } from '../lib/seo';

const TITLE = 'ScriptSea: AI Script Generator & AI Video Prompt Generator';
const DESCRIPTION =
  'Free AI script generator for TikTok, Reels and YouTube. Get viral scripts, or ads from just a product link, then video prompts for Seedance, Kling, Veo and Omni Flash.';

// Models with a dedicated page link to it; the rest are shown as plain chips.
const MODELS = [
  { name: 'Seedance 2.5', href: '/seedance-prompt-generator' },
  { name: 'Kling 4.0', href: '/kling-prompt-generator' },
  { name: 'Omni Flash', href: '/omni-flash-prompt-generator' },
  { name: 'Veo 3.1', href: '/veo-prompt-generator' },
  { name: 'Sora 2', href: '/sora-prompt-generator' },
  { name: 'Higgsfield' },
];

const FAQS = [
  { q: 'What is ScriptSea?', a: 'ScriptSea is an AI script generator, ad script writer and AI video prompt generator in one. Type an idea or paste a product link, get a viral script or an ad that sells, then turn it into clip-by-clip prompts for AI video models like Seedance, Kling, Omni Flash and Veo.' },
  { q: 'Can it write an ad from just my website?', a: 'Yes. Paste your product page link and ScriptSea reads it for the product, price, offer and real reviews, then writes the ad, the ad copy, three extra hooks to test and the on-screen text. It shows you exactly which facts it used, and it never makes up reviews or discounts.' },
  { q: 'How is this different from ChatGPT?', a: 'ChatGPT is a general chatbot. You have to tell it what to do, then fix what it gives you. ScriptSea is built only for video. Scripts open with a hook and fit your video length to the word. Video prompts keep the same character in every scene and use camera and light the way video models understand.' },
  { q: 'Which AI video models do the prompts work with?', a: 'Seedance 2.5 and 2.0, Kling 4.0, Omni Flash, Veo 3.1 and tools like Higgsfield. Pick your model and every clip is sized to the lengths it supports and timed to your voiceover. They also work in any other text-to-video model.' },
  { q: 'Do I need to know prompt engineering?', a: 'No. That is the whole point. Type your idea or paste your script, and ScriptSea handles the character, camera, lighting, style and pacing.' },
  { q: 'Can I try it for free?', a: 'Yes. You get 3 free scripts when you sign up, no card needed. After that, Pro is $4.99 a week for 15 scripts or $19.99 a month for 60, and unlocks video prompts too.' },
  { q: 'What makes the scripts go viral?', a: 'Every script opens with a hook, fits your video length to the word, and cuts anything that does not keep people watching. It is written the way people talk, not the way people write.' },
  { q: 'What can I make with it?', a: 'TikToks, Instagram Reels, YouTube Shorts, long YouTube videos up to 60 minutes, UGC and video ads up to 2 minutes, product videos and faceless channels with fully AI-generated visuals.' },
];

const STEPS = [
  { step: '01', icon: 'link', title: 'Drop In an Idea or a Link', desc: 'One line about your video, or your product page link. That’s it. We work out the rest.' },
  { step: '02', icon: 'script', title: 'Get a Script That Sells', desc: 'A viral script or an ad that converts. Hook first, no filler, the exact length, and it sounds like a real person.' },
  { step: '03', icon: 'clapper', title: 'Get Prompts Timed to the Second', desc: 'One click turns it into clip-by-clip video prompts that match your voiceover exactly. Paste, generate, post.' },
];

const TOOLS = [
  {
    badge: 'SCRIPT GENERATOR', title: 'AI Scripts That Actually Go Viral', icon: 'script',
    points: ['Stops the scroll in the first line', 'Exact length, 15 seconds up to 60 minutes', 'One line is enough. Format and tone on auto', 'Copy the style of any YouTube or TikTok video', 'Export to PDF or Word in one click'],
    href: '/ai-script-generator', link: 'See the AI script generator →',
  },
  {
    badge: 'AD SCRIPTS', title: 'Paste a Link. Get an Ad That Sells.', icon: 'megaphone', featured: true,
    points: ['We read your product page, price, offer and reviews', 'UGC and video ads from 15 seconds to 2 minutes', '3 extra hooks to test, plus on-screen text', 'Ad copy and headline, ready to paste', 'Real proof only. Never made-up reviews', 'Written like a creative strategist would'],
    href: '/ugc-ad-script-generator', link: 'See the ad script generator →',
  },
  {
    badge: 'AI VIDEO PROMPTS', title: 'Turn Any Script into AI Video', icon: 'clapper',
    points: ['Clips timed to your voiceover, second for second', 'Talking clips plus B-roll, cut like a real editor', 'Same character and look in every clip', 'Built for Seedance, Kling, Omni Flash & Veo', 'UGC, B-roll, or 5 animation styles'],
    href: '/ai-video-prompt-generator', link: 'See the AI video prompt generator →',
  },
];

const WHY = [
  { icon: 'zap', title: '60 Seconds, Not 2 Hours', desc: 'Writing a script, an ad and every prompt by hand takes hours. Here it takes a minute. Spend the time posting.' },
  { icon: 'sparkles', title: 'A Creative Strategist on Call', desc: 'Hooks, angles, proof, objections, calls to action. The thinking agencies charge thousands for, done in seconds.' },
  { icon: 'link', title: 'Just Paste Your Link', desc: 'No brief to write. Drop your product page and we pull the product, price, offer and real reviews for you.' },
  { icon: 'eye', title: 'Made to Be Watched', desc: 'Hooks that stop the scroll. Fast cuts right where viewers usually leave. Nothing that makes people swipe.' },
  { icon: 'clock', title: 'Same Face, Perfect Timing', desc: 'Every clip matches your voiceover to the second, with the same character, props and look all the way through.' },
  { icon: 'palette', title: 'Any Niche, Any Culture', desc: 'Islamic content, gaming, fitness, fashion, tech, education, product ads. It fits your world, not the other way around.' },
];

const OLD_WAY = [
  'Staring at a blank page, waiting for a good hook',
  'Rewriting the same script five times',
  'Guessing what to show in every single clip',
  'AI clips where the face changes every scene',
  'Paying a creative strategist $1,000+ a month',
];
const NEW_WAY = [
  'One line or one link in. That’s the whole brief',
  'A hook that stops the scroll, on the first try',
  'Every clip planned and timed to your voice',
  'The same character in every clip, start to finish',
  'All of it from $4.99 a week',
];

const COSTS = [
  { who: 'Creative strategist', what: 'Angles, hooks, ad ideas', price: '$1,000+', per: 'a month' },
  { who: 'Freelance scriptwriter', what: 'One script, one round of edits', price: '$50+', per: 'per script' },
  { who: 'Doing it yourself', what: 'Script, hooks and every prompt by hand', price: '2+ hours', per: 'per video' },
];

const PLANS = [
  { name: 'Free', price: '$0', per: '', note: 'See it work on your own idea.', points: ['3 scripts to try', 'Viral scripts and ad scripts', 'Copy and save everything'], cta: 'Start Free' },
  { name: 'Pro Weekly', price: '$4.99', per: '/week', note: 'For a busy week of posting.', points: ['15 scripts a week', 'AI video prompts unlocked', 'Export to PDF or Word'], cta: 'Get Pro Weekly' },
  { name: 'Pro Monthly', price: '$19.99', per: '/month', note: 'Best value. Post every single day.', points: ['60 scripts a month', 'AI video prompts unlocked', 'Export to PDF or Word'], cta: 'Get Pro Monthly', featured: true },
];

function Eyebrow({ children, dark }) {
  return (
    <p className={`mb-3 text-xs font-bold uppercase tracking-[0.14em] ${dark ? 'text-brand-400' : 'text-brand-500'}`}>{children}</p>
  );
}

function H2({ children, className = '' }) {
  return <h2 className={`text-[clamp(1.6rem,4vw,2.5rem)] font-extrabold leading-[1.15] tracking-tight text-zinc-950 ${className}`}>{children}</h2>;
}

export default function Home() {
  useAuthRedirect();
  const [openFaq, setOpenFaq] = React.useState(0);

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-zinc-800">
      <SEO
        title={TITLE}
        description={DESCRIPTION}
        path="/"
        jsonLd={[
          organizationJsonLd,
          websiteJsonLd,
          softwareJsonLd({ name: 'ScriptSea', description: DESCRIPTION, path: '/' }),
          faqJsonLd(FAQS),
        ]}
      />
      <Navigation />

      <main className="flex flex-1 flex-col pt-16">

        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden px-4 pb-16 pt-10 sm:pb-24 sm:pt-16">
          {/* soft background: brand glows + faint grid */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-brand-200/50 blur-3xl" />
            <div className="absolute -right-32 top-20 h-[460px] w-[460px] rounded-full bg-brand-100/70 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.35]"
              style={{ backgroundImage: 'linear-gradient(rgba(255,51,102,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,51,102,0.07) 1px, transparent 1px)', backgroundSize: '44px 44px', maskImage: 'radial-gradient(ellipse at top, black 30%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse at top, black 30%, transparent 75%)' }}
            />
          </div>

          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
            <div className="min-w-0 text-center lg:text-left">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-[13px] font-semibold text-brand-600 shadow-sm ring-1 ring-brand-100 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
                </span>
                AI Scripts · Ad Scripts · AI Video Prompts
              </div>

              <h1 className="text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold leading-[1.08] tracking-tight text-zinc-950">
                From Idea to <span className="whitespace-nowrap bg-gradient-to-r from-brand-500 to-brand-400 bg-clip-text text-transparent">Viral Video</span>
                <br />in Under 60 Seconds
              </h1>

              <p className="mx-auto mt-6 max-w-[600px] text-[clamp(1rem,2.1vw,1.15rem)] leading-relaxed text-zinc-600 lg:mx-0">
                Type one line, or just paste your product link. Get a script or an ad people can&apos;t scroll past, then video prompts timed to every word for Seedance, Kling, Veo and Omni Flash. A creative strategist, copywriter and video director for less than a coffee a week.
              </p>

              <div className="mx-auto mt-8 max-w-[600px] lg:mx-0">
                <HeroInput />
                <p className="mt-3 text-[13px] text-zinc-500">3 free scripts. No credit card. Sign up with Google in one click.</p>
              </div>

              {/* proof right under the button */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] font-semibold text-zinc-600 lg:justify-start">
                <span className="inline-flex items-center gap-1.5"><Icon name="shield" className="h-4 w-4 text-emerald-500" /> Powered by an AI engine trusted by millions</span>
                <span className="inline-flex items-center gap-1.5"><Icon name="megaphone" className="h-4 w-4 text-brand-500" /> Built by a media buyer with $500K+ in ad spend</span>
              </div>
            </div>

            <HeroDemo />
          </div>
        </section>

        {/* ── MODELS STRIP ────────────────────────────────────────── */}
        <section className="border-y border-zinc-100 bg-zinc-50/60 px-4 py-7">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-zinc-400">
              Prompts ready for the models everyone&apos;s using
            </h2>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
              {MODELS.map((m) => {
                const cls = 'text-lg font-extrabold tracking-tight text-zinc-400 transition hover:text-brand-500';
                return m.href
                  ? <Link key={m.name} href={m.href} className={cls}>{m.name}</Link>
                  : <span key={m.name} className={cls}>{m.name}</span>;
              })}
            </div>
          </div>
        </section>

        {/* ── OLD WAY vs SCRIPTSEA ────────────────────────────────── */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <Eyebrow>The Difference</Eyebrow>
              <H2>Two Hours of Work. Or One Line.</H2>
              <p className="mt-4 text-lg text-zinc-600">Every video you don&apos;t post is a video someone else in your niche posts instead.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-3xl bg-zinc-50 p-7 ring-1 ring-zinc-200/70">
                <p className="mb-5 text-sm font-bold uppercase tracking-wider text-zinc-400">Without ScriptSea</p>
                <ul className="space-y-3.5">
                  {OLD_WAY.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-[15px] text-zinc-500">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-200 text-zinc-500"><Icon name="x" className="h-3 w-3" strokeWidth={3} /></span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative rounded-3xl bg-gradient-to-br from-brand-500 to-brand-400 p-7 text-white shadow-[0_20px_60px_rgba(255,51,102,0.3)]">
                <p className="mb-5 text-sm font-bold uppercase tracking-wider text-white/80">With ScriptSea</p>
                <ul className="space-y-3.5">
                  {NEW_WAY.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-[15px] font-medium">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-brand-500"><Icon name="check" className="h-3 w-3" strokeWidth={3.5} /></span>
                      {t}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-[15px] font-bold text-brand-600 shadow-lg transition hover:bg-brand-50">
                  Try It Free <Icon name="arrowRight" className="h-4 w-4" strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── WHO IT'S FOR: creators or business owners ───────────── */}
        <AudienceSwitch />

        {/* ── HOW IT WORKS (3 steps) ──────────────────────────────── */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl text-center">
            <Eyebrow>How It Works</Eyebrow>
            <H2 className="mb-14">Idea → Script → Video Prompt</H2>
            <div className="relative grid gap-6 text-left md:grid-cols-3">
              <div className="absolute left-[16%] right-[16%] top-[28px] hidden h-[2px] bg-gradient-to-r from-brand-200 via-brand-400 to-brand-200 md:block" />
              {STEPS.map((s) => (
                <div key={s.step} className="relative rounded-3xl bg-white p-7 pt-8 shadow-card ring-1 ring-zinc-900/5 transition hover:-translate-y-1 hover:shadow-lift">
                  <div className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-400 text-white shadow-brand">
                    <Icon name={s.icon} className="h-6 w-6" />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-zinc-950 text-[10px] font-bold text-white">{s.step}</span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-zinc-950">{s.title}</h3>
                  <p className="text-[15px] leading-relaxed text-zinc-600">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SEE WHAT YOU GET (a real example) ───────────────────── */}
        <SeeWhatYouGet />

        {/* ── FREE TOOLS (for visitors not ready to sign up) ──────── */}
        <section className="border-y border-zinc-100 px-4 py-5">
          <p className="mx-auto max-w-5xl text-center text-[15px] text-zinc-600">
            Not ready to sign up?{' '}
            <Link href="/tools" className="font-bold text-brand-500 hover:text-brand-600">
              Try a free prompt generator, no signup →
            </Link>
          </p>
        </section>

        {/* ── SCRIPT + PROMPT FEATURES ────────────────────────────── */}
        <section className="bg-zinc-50/70 px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 text-center">
              <Eyebrow>Three Tools, One Click Each</Eyebrow>
              <H2>Your Whole Content Team in One Place</H2>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {TOOLS.map((t) => (
                <div
                  key={t.badge}
                  className={`relative flex flex-col rounded-3xl bg-white p-7 transition hover:-translate-y-1 ${t.featured ? 'shadow-[0_20px_60px_rgba(255,51,102,0.18)] ring-2 ring-brand-500' : 'shadow-card ring-1 ring-zinc-900/5 hover:shadow-lift'}`}
                >
                  {t.featured && <span className="absolute right-5 top-5 rounded-full bg-brand-500 px-2.5 py-0.5 text-[11px] font-bold text-white">NEW</span>}
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500"><Icon name={t.icon} className="h-5 w-5" /></span>
                    <span className="rounded-full bg-brand-50 px-3 py-1 text-[11px] font-bold tracking-wide text-brand-600">{t.badge}</span>
                  </div>
                  <h3 className="mb-4 text-xl font-bold text-zinc-950">{t.title}</h3>
                  <ul className="mb-6 space-y-2.5">
                    {t.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[15px] leading-snug text-zinc-600">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" strokeWidth={3} /><span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={t.href} className="mt-auto text-[15px] font-semibold text-brand-500 hover:text-brand-600">{t.link}</Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── COST ANCHOR ─────────────────────────────────────────── */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <Eyebrow>Do the Math</Eyebrow>
              <H2>Hire a Team. Or Hire ScriptSea.</H2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-zinc-600">The same thinking agencies charge thousands for, for less than you spend on coffee.</p>
            </div>
            <div className="overflow-hidden rounded-3xl ring-1 ring-zinc-200">
              {COSTS.map((c) => (
                <div key={c.who} className="flex items-center justify-between gap-4 border-b border-zinc-100 bg-white px-6 py-5">
                  <div>
                    <p className="font-bold text-zinc-900">{c.who}</p>
                    <p className="text-sm text-zinc-500">{c.what}</p>
                  </div>
                  <p className="shrink-0 text-right"><span className="text-xl font-extrabold text-zinc-400 line-through decoration-zinc-300 decoration-2">{c.price}</span> <span className="block text-xs text-zinc-400 sm:inline">{c.per}</span></p>
                </div>
              ))}
              <div className="flex flex-col items-start justify-between gap-4 bg-zinc-950 px-6 py-6 sm:flex-row sm:items-center">
                <div>
                  <p className="flex items-center gap-2 font-bold text-white"><img src="/favicon.svg" alt="" width={22} height={22} className="rounded-md" /> ScriptSea</p>
                  <p className="text-sm text-zinc-400">Scripts, ads, hooks and every video prompt</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-right"><span className="text-3xl font-extrabold text-brand-400">$4.99</span> <span className="text-sm text-zinc-400">a week</span></p>
                  <Link href="/register" className="rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-white shadow-brand transition hover:bg-brand-600">Start Free</Link>
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-zinc-400">Typical freelance rates. Your first 3 scripts are free.</p>
          </div>
        </section>

        {/* ── WHY SCRIPTSEA ──────────────────────────────────────── */}
        <section className="bg-zinc-50/70 px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl text-center">
            <Eyebrow>Why ScriptSea</Eyebrow>
            <H2 className="mb-14">Why Creators Switch to ScriptSea</H2>
            <div className="grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
              {WHY.map((f) => (
                <div key={f.title} className="rounded-3xl bg-white p-7 shadow-card ring-1 ring-zinc-900/5 transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500"><Icon name={f.icon} className="h-5 w-5" /></span>
                  <h3 className="mb-1.5 text-base font-bold text-zinc-950">{f.title}</h3>
                  <p className="text-[15px] leading-relaxed text-zinc-600">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SOCIAL PROOF / STATS ────────────────────────────────── */}
        <section className="relative overflow-hidden bg-zinc-950 px-4 py-20 text-center text-white">
          <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[700px] -translate-x-1/2 rounded-full bg-brand-500/25 blur-3xl" />
          <div className="relative mx-auto max-w-4xl">
            <H2 className="mb-3 !text-white">Creators Are Already Using ScriptSea to Win</H2>
            <p className="mb-12 flex items-center justify-center gap-2 text-sm font-semibold text-zinc-400"><Icon name="shield" className="h-4 w-4 text-emerald-400" /> Powered by an AI engine trusted by millions</p>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {[
                { num: '1 Link', label: 'To a full ad' },
                { num: '1-Click', label: 'Script to video prompts' },
                { num: '7+', label: 'Top AI video models' },
                { num: '∞', label: 'Niches & languages' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="mb-1.5 text-[clamp(2rem,4.5vw,2.8rem)] font-extrabold text-brand-400">{s.num}</div>
                  <div className="text-sm text-zinc-400">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PRICING TEASER ──────────────────────────────────────── */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <Eyebrow>Pricing</Eyebrow>
              <H2>Start Free. Upgrade When You&apos;re Hooked.</H2>
              <p className="mt-4 text-lg text-zinc-600">No contracts. Cancel anytime.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {PLANS.map((p) => (
                <div key={p.name} className={`relative flex flex-col rounded-3xl p-7 ${p.featured ? 'bg-zinc-950 text-white shadow-[0_20px_60px_rgba(15,15,20,0.25)]' : 'bg-white shadow-card ring-1 ring-zinc-900/5'}`}>
                  {p.featured && <span className="absolute -top-3 left-7 rounded-full bg-brand-500 px-3 py-1 text-[11px] font-bold text-white shadow-brand">MOST POPULAR</span>}
                  <p className={`text-sm font-bold ${p.featured ? 'text-brand-400' : 'text-zinc-500'}`}>{p.name}</p>
                  <p className="mt-2"><span className="text-4xl font-extrabold">{p.price}</span><span className={p.featured ? 'text-zinc-400' : 'text-zinc-500'}>{p.per}</span></p>
                  <p className={`mt-1 text-sm ${p.featured ? 'text-zinc-400' : 'text-zinc-500'}`}>{p.note}</p>
                  <ul className="my-6 space-y-2.5">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-[15px]">
                        <Icon name="check" className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? 'text-brand-400' : 'text-brand-500'}`} strokeWidth={3} /> {pt}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={p.price === '$0' ? '/register' : `/register?next=${encodeURIComponent('/generate?upgrade=1')}`}
                    className={`mt-auto rounded-xl py-3 text-center text-[15px] font-bold transition ${p.featured ? 'bg-brand-500 text-white shadow-brand hover:bg-brand-600' : 'bg-brand-50 text-brand-600 hover:bg-brand-100'}`}
                  >
                    {p.cta}
                  </Link>
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-zinc-500">
              <Icon name="shield" className="mr-1 inline h-4 w-4 text-emerald-500" /> Secure checkout · 7-day refund policy · Cancel anytime ·{' '}
              <Link href="/pricing" className="font-semibold text-brand-500 hover:text-brand-600">Compare plans →</Link>
            </p>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────────── */}
        <section id="faq" className="bg-zinc-50/70 px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <H2 className="mb-10 text-center">Questions? We Got You.</H2>
            <div className="space-y-3">
              {FAQS.map((faq, i) => {
                const open = openFaq === i;
                return (
                  <div key={faq.q} className={`rounded-2xl bg-white ring-1 transition ${open ? 'shadow-card ring-brand-200' : 'ring-zinc-900/5'}`}>
                    <button type="button" onClick={() => setOpenFaq(open ? null : i)} aria-expanded={open} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
                      <h3 className="text-base font-semibold text-zinc-900">{faq.q}</h3>
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}><Icon name="chevronDown" className="h-4 w-4" strokeWidth={2.5} /></span>
                    </button>
                    <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-[15px] leading-relaxed text-zinc-600">{faq.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ──────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-brand-500 to-brand-400 px-4 py-20 text-center sm:py-24">
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
          <div className="relative mx-auto max-w-3xl">
            <h2 className="mb-5 text-[clamp(1.8rem,4.5vw,3rem)] font-extrabold leading-[1.1] tracking-tight text-white">
              Stop Scripting. Stop Prompting.
              <br />Start Posting.
            </h2>
            <p className="mb-9 text-lg leading-relaxed text-white/90">
              Right now, someone in your niche is posting the video you&apos;ve been planning for weeks. Make yours today. Your first 3 scripts are on us.
            </p>
            <Link href="/register" className="inline-flex items-center gap-2 rounded-2xl bg-white px-10 py-4 text-lg font-bold text-brand-600 shadow-[0_12px_40px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5">
              Get My 3 Free Scripts →
            </Link>
            <p className="mt-4 text-sm text-white/80">No credit card required · Cancel anytime · 7-day refund policy</p>
          </div>
        </section>

      </main>
      <Footer />
      <StickyCta />
    </div>
  );
}
