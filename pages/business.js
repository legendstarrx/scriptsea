import React from 'react';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import Icon from '../components/ui/Icon';
import HeroDemo from '../components/home/HeroDemo';
import HeroInput from '../components/home/HeroInput';
import StickyCta from '../components/home/StickyCta';
import { organizationJsonLd, softwareJsonLd, faqJsonLd } from '../lib/seo';

// Landing page for business owners, media buyers and agencies (paid traffic goes here).
const TITLE = 'AI Ad Generator: Paste Your Link, Get a Winning Ad | ScriptSea';
const DESCRIPTION =
  'Paste your product link and get a winning video ad plus ad copy in 60 seconds. No copywriter, no creative strategist. Script, headline, 3 hooks to test and video prompts.';

const AD_SIGNUP = `/register?next=${encodeURIComponent('/generate?tab=ads')}`;

const PLATFORMS = [
  { name: 'Facebook', icon: 'facebook' },
  { name: 'Instagram', icon: 'instagram' },
  { name: 'TikTok', icon: 'tiktok' },
  { name: 'YouTube', icon: 'youtube' },
];

const PAINS = [
  { icon: 'clock', title: 'Ads die fast', desc: 'Even a winning ad gets tired. People see it too many times and stop clicking. You need fresh ads every week, not every few months.' },
  { icon: 'crown', title: 'Good creative is expensive', desc: 'A creative strategist costs $1,000+ a month. A freelance scriptwriter charges per script. And you still wait days for each one.' },
  { icon: 'ban', title: 'Guessing burns budget', desc: 'Every ad written on a hunch is ad spend you won’t get back. The hook decides if anyone watches the rest.' },
];

const STEPS = [
  { icon: 'link', title: 'Paste your link', desc: 'Your product page, store or website. No brief, no forms, no prompts to write.' },
  { icon: 'eye', title: 'We read your page', desc: 'The product, the price, your offer and real customer reviews. Nothing made up.' },
  { icon: 'script', title: 'Get your winning ad', desc: 'The full script, the ad copy and headline, 3 extra hooks to test and the on-screen text.' },
  { icon: 'clapper', title: 'Turn it into video', desc: 'One click gives you AI video prompts for every scene. Or hand the script to a creator and film it.' },
];

const GETS = [
  { icon: 'script', title: 'The full ad script', desc: 'From 15 seconds to 2 minutes, written the way real people talk on camera.' },
  { icon: 'zap', title: '3 extra hooks to test', desc: 'Different openings for the same ad, so you can split test the first 3 seconds.' },
  { icon: 'eye', title: 'On-screen text', desc: 'The words to put on screen for every beat of the ad, for people who watch with the sound off.' },
  { icon: 'user', title: 'Cold, warm or hot audiences', desc: 'Tell it who’s watching: people who never heard of you, know the problem, or know your brand.' },
  { icon: 'megaphone', title: 'Ad copy, ready to paste', desc: 'The caption and headline that run with your video on Facebook, Instagram and TikTok.' },
  { icon: 'clapper', title: 'AI video prompts', desc: 'Clip-by-clip prompts timed to the voiceover for Seedance, Kling and Omni Flash.' },
];

// The research behind every ad (proof section, lower on the page).
const RESEARCH = [
  { icon: 'eye', title: 'Searches your competitors', desc: 'Looks through the ads running in your niche on Facebook and Instagram right now.' },
  { icon: 'crown', title: 'Finds what’s winning', desc: 'Picks the ads that have run for weeks. Brands only keep paying for ads that make them money.' },
  { icon: 'wand', title: 'Builds your ad around it', desc: 'Uses the same kind of hook, angle and structure for your product. Never their words, never their brand.' },
  { icon: 'zap', title: 'Writes hook variations', desc: '4 openings, each a different type of hook, so every test tells you something new.' },
];
const EX_PATTERNS = ['Calls out the problem in the first line', 'Shows a real result before the product name', 'Price and offer at the end, then one clear action'];
const EX_REFS = [
  { page: 'A skincare brand', days: 71, line: '“I threw out my concealer after this.”' },
  { page: 'A beauty store', days: 48, line: '“Why I stopped hiding my dark spots.”' },
  { page: 'A serum brand', days: 33, line: '“Day 1 vs day 14. No filter.”' },
];

const ANGLES = ['Problem → solution', 'Customer story', 'Before & after', 'Us vs the usual way', 'Show it working', 'Founder story', 'Myth-busting'];

// Example output (made-up product) shown in the "see it" section.
const EX_FACTS = ['Price: $24 for a 30 ml bottle', 'Offer: free shipping over $35', 'Review: “My dark spots faded in about two weeks.”'];
const EX_SCRIPT = [
  'I stopped covering my dark spots with makeup. Here’s why.',
  'For years I bought concealer after concealer. It hid the spots. It never fixed them.',
  'Then I tried this vitamin C serum. One drop every morning, that’s it.',
  'One reviewer said her dark spots faded in about two weeks. That’s why I tried it.',
  'It’s $24 for a full bottle, and shipping is free over $35.',
  'Tap the link and try it before you buy another concealer.',
];
const EX_HOOKS = [
  'Stop buying concealer for your dark spots.',
  'This $24 serum is the reason I stopped wearing foundation.',
  'Dark spots? Read this before you buy another cream.',
];
const EX_TEXT = ['Hiding dark spots?', 'One drop a day', '$24 · free shipping over $35'];
const EX_COPY = {
  primary: 'Still hiding dark spots under concealer?\nOne drop of this vitamin C serum every morning. One reviewer saw her spots fade in about two weeks.\n$24 a bottle, free shipping over $35. Tap Shop Now.',
  headline: 'Fade dark spots, skip the concealer',
};

const ROLES = [
  { icon: 'sparkles', role: 'Creative strategist', does: 'Finds the angle and the hook that makes people stop.', cost: '$1,000+', per: 'a month', instead: 'ScriptSea picks from 7 proven angles and writes 4 hooks for every ad.' },
  { icon: 'script', role: 'Copywriter', does: 'Writes the script, the caption and the headline.', cost: '$50+', per: 'per ad', instead: 'ScriptSea writes the script, ad copy and headline in one go.' },
  { icon: 'clapper', role: 'Video director', does: 'Plans every scene so the video matches the words.', cost: '$300+', per: 'per video', instead: 'ScriptSea writes AI video prompts for every scene, timed to the voice.' },
];

const WHO = [
  { icon: 'rocket', title: 'E-commerce & Shopify brands', desc: 'Fresh ads for every product, every week, without waiting on anyone.' },
  { icon: 'zap', title: 'Media buyers', desc: 'Keep your tests full. New hooks and angles the moment an ad gets tired.' },
  { icon: 'sparkles', title: 'Agencies', desc: 'Ad scripts for every client in minutes, not a week of back and forth.' },
  { icon: 'megaphone', title: 'Local & service businesses', desc: 'Turn your website into video ads that bring customers through the door.' },
];

const COSTS = [
  { who: 'Creative strategist', what: 'Angles, hooks and ad ideas', price: '$1,000+', per: 'a month' },
  { who: 'Freelance copywriter', what: 'Script, caption and headline for one ad', price: '$50+', per: 'per ad' },
  { who: 'Doing it yourself', what: 'Research, script, hooks and prompts', price: '2+ hours', per: 'per ad' },
];

const PLANS = [
  { name: 'Free', price: '$0', per: '', note: 'Test it on your own product.', points: ['3 ads to try', 'Script, ad copy, hooks and on-screen text', 'Copy and save everything'], cta: 'Get My Free Ads' },
  { name: 'Pro Weekly', price: '$4.99', per: '/week', note: 'For a week of testing.', points: ['15 ads a week', 'AI video prompts for every scene', 'Export to PDF or Word'], cta: 'Get Pro Weekly' },
  { name: 'Pro Monthly', price: '$19.99', per: '/month', note: 'Best value. New ads every day.', points: ['60 ads a month', 'AI video prompts for every scene', 'Export to PDF or Word'], cta: 'Get Pro Monthly', featured: true },
];

const FAQS = [
  { q: 'Do I still need a copywriter or a creative strategist?', a: 'Not for your video ads. Every ad comes with the angle, the script, the ad copy, the headline, 3 extra hooks to test and the on-screen text. That is the work a copywriter and a creative strategist charge you for every month.' },
  { q: 'Does it work for my product?', a: 'If you have a product page, store or website, yes. Physical products, apps, services and local businesses. No page yet? Describe your product in one line instead.' },
  { q: 'How is this different from ChatGPT?', a: 'ChatGPT writes what you ask for, then you fix it. ScriptSea is built to sell: it reads your page, checks what’s winning in your niche, pulls your real proof, opens with a hook made to stop the scroll, and writes the ad copy, extra hooks and on-screen text for you. No prompting.' },
  { q: 'Does it copy my competitors’ ads?', a: 'No. It finds the ads that have been running longest in your niche and learns why they work: the type of hook, the angle and how the ad is built. Then it writes a new ad for your product with your own facts. It never copies their words, their claims or their brand.' },
  { q: 'Will it make up reviews or claims?', a: 'No. It only uses facts from your own page and shows you every one it used. Made-up reviews and fake discounts get ads rejected, so it never writes them.' },
  { q: 'Which platforms are the ads for?', a: 'Facebook, Instagram, TikTok and YouTube. Pick the platform and the length, from 15 seconds to 2 minutes.' },
  { q: 'Can I make the actual video too?', a: 'Yes. One click turns the ad into AI video prompts for every scene, timed to the voiceover, for Seedance, Kling and Omni Flash. Or give the script to a creator to film.' },
  { q: 'How many ads can I make?', a: 'Your first 3 are free. Pro Weekly gives you 15 a week for $4.99. Pro Monthly gives you 60 a month for $19.99. Cancel anytime.' },
  { q: 'Do I need a credit card to start?', a: 'No. Sign up with Google in one click and your first 3 ads are free.' },
];

function Eyebrow({ children, dark }) {
  return <p className={`mb-3 text-xs font-bold uppercase tracking-[0.14em] ${dark ? 'text-brand-400' : 'text-brand-500'}`}>{children}</p>;
}

function H2({ children, className = '' }) {
  return <h2 className={`text-[clamp(1.6rem,4vw,2.5rem)] font-extrabold leading-[1.15] tracking-tight text-zinc-950 ${className}`}>{children}</h2>;
}

export default function Business() {
  const [openFaq, setOpenFaq] = React.useState(0);

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-zinc-800">
      <SEO
        title={TITLE}
        description={DESCRIPTION}
        path="/business"
        jsonLd={[
          organizationJsonLd,
          softwareJsonLd({ name: 'ScriptSea AI Ad Generator', description: DESCRIPTION, path: '/business' }),
          faqJsonLd(FAQS),
        ]}
      />
      <Navigation />

      <main className="flex flex-1 flex-col pt-16">

        {/* ── HERO (dark) ─────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-zinc-950 px-4 pb-20 pt-12 sm:pb-28 sm:pt-16">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-40 -top-32 h-[560px] w-[560px] rounded-full bg-brand-500/25 blur-3xl" />
            <div className="absolute -right-40 bottom-0 h-[480px] w-[480px] rounded-full bg-brand-400/15 blur-3xl" />
            <div
              className="absolute inset-0 opacity-40"
              style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '44px 44px', maskImage: 'radial-gradient(ellipse at top, black 30%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse at top, black 30%, transparent 75%)' }}
            />
          </div>

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
            <div className="min-w-0 text-center lg:text-left">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[13px] font-semibold text-white ring-1 ring-white/15 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
                </span>
                Winning ad + ad copy in 60 seconds
              </div>

              <h1 className="text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold leading-[1.05] tracking-tight text-white">
                Paste Your Link.
                <br />
                <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">Get a Winning Ad.</span>
              </h1>

              <p className="mx-auto mt-6 max-w-[580px] text-[clamp(1rem,2.1vw,1.15rem)] leading-relaxed text-zinc-300 lg:mx-0">
                Paste your product link. In under 60 seconds you get a scroll-stopping video ad <span className="font-semibold text-white">plus the ad copy to run with it</span>: the script, the caption, the headline, 3 extra hooks to test and the on-screen text. No copywriter. No creative strategist. No $1,000+ monthly retainer.
              </p>

              <div className="mx-auto mt-8 max-w-[600px] lg:mx-0">
                <HeroInput mode="ad" icon="link" placeholder="Paste your product or website link" cta="Get My Winning Ad" />
                <p className="mt-3 text-[13px] text-zinc-400">Your first 3 ads are free. No credit card. Sign up with Google in one click.</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] font-semibold text-zinc-300 lg:justify-start">
                <span className="inline-flex items-center gap-1.5"><Icon name="shield" className="h-4 w-4 text-emerald-400" /> Powered by an AI engine trusted by millions</span>
                <span className="inline-flex items-center gap-1.5"><Icon name="megaphone" className="h-4 w-4 text-brand-400" /> Built by a media buyer with $500K+ in ad spend</span>
              </div>
            </div>

            <HeroDemo />
          </div>
        </section>

        {/* ── PLATFORMS ───────────────────────────────────────────── */}
        <section className="border-b border-zinc-100 bg-white px-4 py-7">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-zinc-400">Ads ready for</span>
            {PLATFORMS.map((p) => (
              <span key={p.name} className="inline-flex items-center gap-2 text-lg font-extrabold tracking-tight text-zinc-400">
                <Icon name={p.icon} className="h-5 w-5" /> {p.name}
              </span>
            ))}
          </div>
        </section>

        {/* ── REPLACE THE TEAM (hard sell) ────────────────────────── */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <Eyebrow>Stop Overpaying for Ads</Eyebrow>
              <H2>You Don&apos;t Need a Copywriter. You Don&apos;t Need a Creative Strategist.</H2>
              <p className="mt-4 text-lg text-zinc-600">ScriptSea does both jobs, plus the video planning, for less than one lunch a week. It&apos;s the cheapest creative team you&apos;ll ever hire.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {ROLES.map((r) => (
                <div key={r.role} className="flex flex-col rounded-3xl bg-white p-7 shadow-card ring-1 ring-zinc-900/5">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500"><Icon name={r.icon} className="h-5 w-5" /></span>
                    <span className="text-right text-sm"><span className="font-extrabold text-zinc-400 line-through decoration-2">{r.cost}</span><span className="block text-xs text-zinc-400">{r.per}</span></span>
                  </div>
                  <h3 className="text-lg font-bold text-zinc-950">{r.role}</h3>
                  <p className="mb-4 mt-1 text-[15px] text-zinc-500">{r.does}</p>
                  <p className="mt-auto flex items-start gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-[14.5px] font-semibold text-emerald-800">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={3} /> {r.instead}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl bg-zinc-950 px-7 py-6 text-center sm:flex-row sm:text-left">
              <p className="text-lg font-bold text-white">All three jobs, done in 60 seconds. <span className="text-brand-400">From $4.99 a week.</span></p>
              <Link href={AD_SIGNUP} className="rounded-xl bg-brand-500 px-6 py-3.5 text-[15px] font-bold text-white shadow-brand transition hover:bg-brand-600">Get My Winning Ad →</Link>
            </div>
            <p className="mt-3 text-center text-xs text-zinc-400">Typical freelance rates.</p>
          </div>
        </section>

        {/* ── THE PROBLEM ─────────────────────────────────────────── */}
        <section className="bg-zinc-50/70 px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <Eyebrow>The Real Problem</Eyebrow>
              <H2>Your Product Isn&apos;t the Problem. Your First 3 Seconds Are.</H2>
              <p className="mt-4 text-lg text-zinc-600">If the opening doesn&apos;t stop the scroll, nobody sees how good your product is.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {PAINS.map((p) => (
                <div key={p.title} className="rounded-3xl bg-white p-7 ring-1 ring-zinc-200/70">
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 text-zinc-500"><Icon name={p.icon} className="h-5 w-5" /></span>
                  <h3 className="mb-2 text-lg font-bold text-zinc-950">{p.title}</h3>
                  <p className="text-[15px] leading-relaxed text-zinc-600">{p.desc}</p>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-10 max-w-2xl text-center text-lg font-semibold text-zinc-900">
              ScriptSea fixes the part that decides everything: <span className="text-brand-500">what your ad says and how it opens.</span>
            </p>
          </div>
        </section>

        {/* ── HOW IT WORKS ────────────────────────────────────────── */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl text-center">
            <Eyebrow>How It Works</Eyebrow>
            <H2 className="mb-14">From Link to Ad in Four Steps</H2>
            <div className="relative grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-4">
              <div className="absolute left-[12%] right-[12%] top-[28px] hidden h-[2px] bg-gradient-to-r from-brand-200 via-brand-400 to-brand-200 lg:block" />
              {STEPS.map((s, i) => (
                <div key={s.title} className="relative rounded-3xl bg-white p-6 pt-7 shadow-card ring-1 ring-zinc-900/5 transition hover:-translate-y-1 hover:shadow-lift">
                  <div className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-400 text-white shadow-brand">
                    <Icon name={s.icon} className="h-6 w-6" />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-zinc-950 text-[10px] font-bold text-white">0{i + 1}</span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-zinc-950">{s.title}</h3>
                  <p className="text-[15px] leading-relaxed text-zinc-600">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHAT YOU GET ────────────────────────────────────────── */}
        <section className="bg-zinc-50/70 px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <Eyebrow>What You Get</Eyebrow>
              <H2>Everything a Copywriter and Strategist Hand You. In 60 Seconds.</H2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {GETS.map((g) => (
                <div key={g.title} className="rounded-3xl bg-white p-7 shadow-card ring-1 ring-zinc-900/5 transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500"><Icon name={g.icon} className="h-5 w-5" /></span>
                  <h3 className="mb-1.5 text-base font-bold text-zinc-950">{g.title}</h3>
                  <p className="text-[15px] leading-relaxed text-zinc-600">{g.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-3xl bg-zinc-950 p-7 text-center">
              <p className="mb-4 text-sm font-bold text-white">7 proven ad angles. Pick one, or let ScriptSea choose the best for your product.</p>
              <div className="flex flex-wrap justify-center gap-2">
                {ANGLES.map((a) => (
                  <span key={a} className="rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold text-zinc-200 ring-1 ring-white/10">{a}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── SEE A REAL AD ───────────────────────────────────────── */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <Eyebrow>See It Work</Eyebrow>
              <H2>One Link In. A Ready-to-Run Ad Out.</H2>
              <p className="mt-4 text-lg text-zinc-600">What a 30-second TikTok ad looks like for an example skincare product.</p>
            </div>

            <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="space-y-5">
                <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-card ring-1 ring-zinc-900/5">
                  <span className="rounded-full bg-zinc-950 px-3 py-1 text-[11px] font-bold text-white">YOU PASTE</span>
                  <span className="truncate font-mono text-[14px] text-zinc-800">yourstore.com/vitamin-c-serum</span>
                </div>
                <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-zinc-900/5">
                  <p className="mb-1 flex items-center gap-2 font-bold text-zinc-950"><Icon name="shield" className="h-4 w-4 text-emerald-500" /> What we used from your page</p>
                  <p className="mb-4 text-sm text-zinc-500">Every ad shows its facts, so you can check them before it runs.</p>
                  <ul className="space-y-2">
                    {EX_FACTS.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 rounded-xl bg-emerald-50/60 px-3.5 py-3 text-[14.5px] text-zinc-700">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" strokeWidth={3} /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-zinc-900/5">
                  <p className="mb-3 font-bold text-zinc-950">On-screen text</p>
                  <div className="flex flex-wrap gap-2">
                    {EX_TEXT.map((t) => <span key={t} className="rounded-lg bg-zinc-950 px-3 py-1.5 text-[13px] font-bold text-white">{t}</span>)}
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div className="rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(255,51,102,0.15)] ring-2 ring-brand-500">
                  <p className="mb-3 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-500"><Icon name="script" className="h-3.5 w-3.5" /> Your ad · 30s · TikTok · Problem → solution</p>
                  {EX_SCRIPT.map((line, i) => (
                    <p key={line} className="mb-2 text-[16px] leading-relaxed text-zinc-700">
                      {i === 0 ? <span className="rounded bg-brand-100 px-1 font-semibold text-zinc-950">{line}</span> : line}
                    </p>
                  ))}
                </div>
                <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-zinc-900/5">
                  <p className="mb-3 flex items-center gap-2 font-bold text-zinc-950"><Icon name="megaphone" className="h-4 w-4 text-brand-500" /> Ad copy, ready to paste</p>
                  <p className="mb-1 text-xs font-bold uppercase tracking-wide text-zinc-400">Primary text</p>
                  <p className="mb-4 whitespace-pre-line rounded-xl bg-zinc-50 p-3.5 text-[14.5px] leading-relaxed text-zinc-800">{EX_COPY.primary}</p>
                  <p className="mb-1 text-xs font-bold uppercase tracking-wide text-zinc-400">Headline</p>
                  <p className="rounded-xl bg-zinc-50 p-3.5 text-[15px] font-bold text-zinc-900">{EX_COPY.headline}</p>
                </div>
                <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-zinc-900/5">
                  <p className="mb-3 flex items-center gap-2 font-bold text-zinc-950"><Icon name="zap" className="h-4 w-4 text-amber-500" /> 3 extra hooks to test</p>
                  <ol className="space-y-2">
                    {EX_HOOKS.map((h, i) => (
                      <li key={h} className="flex items-start gap-3 text-[15px] text-zinc-700">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-600">{String.fromCharCode(66 + i)}</span> {h}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-zinc-400">Example product. Your ad uses only the facts on your own page.</p>
          </div>
        </section>

        {/* ── THE RESEARCH (proof) ────────────────────────────────── */}
        <section className="bg-zinc-950 px-4 py-20 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
            <div>
              <Eyebrow dark>Why It Works</Eyebrow>
              <H2 className="!text-white">One Link In. Deep Research Behind Every Ad.</H2>
              <p className="mt-5 text-lg leading-relaxed text-zinc-400">
                Before it writes a word, ScriptSea does the research a creative strategist spends hours on. It checks what&apos;s winning in your niche right now and builds your ad around it.
              </p>
              <div className="mt-8 space-y-5">
                {RESEARCH.map((r) => (
                  <div key={r.title} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400"><Icon name={r.icon} className="h-5 w-5" /></span>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-white">{r.title}</h3>
                      <p className="mt-0.5 text-[15px] leading-relaxed text-zinc-400">{r.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="min-w-0 rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(255,51,102,0.2)] sm:p-7">
              <p className="mb-1 flex items-center gap-2 font-bold text-zinc-950"><Icon name="crown" className="h-4 w-4 text-brand-500" /> Built from what&apos;s winning in your niche</p>
              <p className="mb-5 text-sm text-zinc-500">You see the winning ads it learned from, with a link to each one.</p>
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-zinc-400">Patterns used in your ad</p>
              <ul className="mb-5 space-y-2">
                {EX_PATTERNS.map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-[14.5px] text-zinc-700">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" strokeWidth={3} /> {t}
                  </li>
                ))}
              </ul>
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-zinc-400">Ads it learned from</p>
              <div className="space-y-2">
                {EX_REFS.map((r) => (
                  <div key={r.page} className="rounded-xl bg-zinc-50 px-3.5 py-3">
                    <div className="mb-1 flex items-center justify-between gap-3 text-[12px]">
                      <span className="truncate font-semibold text-zinc-500">{r.page}</span>
                      <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 font-bold text-emerald-600">Running {r.days} days</span>
                    </div>
                    <p className="text-[14.5px] font-medium text-zinc-800">{r.line}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-center text-xs text-zinc-400">Example. Your ad shows the real ads it found.</p>
            </div>
          </div>
        </section>

        {/* ── SAFE FOR YOUR AD ACCOUNT ────────────────────────────── */}
        <section className="bg-zinc-50/70 px-4 py-20 sm:py-24">
          <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
            <div>
              <Eyebrow>Real Proof Only</Eyebrow>
              <H2>Ads That Won&apos;t Get Your Account in Trouble.</H2>
              <p className="mt-5 text-lg leading-relaxed text-zinc-600">
                Made-up reviews and fake discounts get ads rejected and accounts flagged. ScriptSea only uses facts from your own page, and shows you every one before you run the ad.
              </p>
            </div>
            <div className="rounded-3xl bg-emerald-50/70 p-7 ring-1 ring-emerald-100">
              {['Never invents reviews or testimonials', 'Never invents discounts, prices or offers', 'Shows every fact it used from your page', 'You check it before a single dollar is spent'].map((t) => (
                <div key={t} className="mb-3 flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 text-[15px] font-medium text-zinc-800 shadow-sm last:mb-0">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><Icon name="check" className="h-3.5 w-3.5" strokeWidth={3.5} /></span> {t}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHO IT'S FOR ────────────────────────────────────────── */}
        <section className="bg-zinc-950 px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl text-center">
            <Eyebrow dark>Who It&apos;s For</Eyebrow>
            <H2 className="mb-14 !text-white">Built for Anyone Who Pays for Ads</H2>
            <div className="grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-4">
              {WHO.map((w) => (
                <div key={w.title} className="rounded-3xl bg-white/5 p-7 ring-1 ring-white/10 transition hover:bg-white/10">
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400"><Icon name={w.icon} className="h-5 w-5" /></span>
                  <h3 className="mb-1.5 text-base font-bold text-white">{w.title}</h3>
                  <p className="text-[15px] leading-relaxed text-zinc-400">{w.desc}</p>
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
              <H2>The Cheapest Creative Team You&apos;ll Ever Hire.</H2>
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
                  <p className="text-sm text-zinc-400">Winning ads, ad copy, hooks and every video prompt</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-right"><span className="text-3xl font-extrabold text-brand-400">$4.99</span> <span className="text-sm text-zinc-400">a week</span></p>
                  <Link href={AD_SIGNUP} className="rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-white shadow-brand transition hover:bg-brand-600">Start Free</Link>
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-zinc-400">Typical freelance rates. Your first 3 ads are free.</p>
          </div>
        </section>

        {/* ── PRICING ─────────────────────────────────────────────── */}
        <section className="bg-zinc-50/70 px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <Eyebrow>Pricing</Eyebrow>
              <H2>Start Free. Scale When It Works.</H2>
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
                    href={p.price === '$0' ? AD_SIGNUP : `/register?next=${encodeURIComponent('/generate?tab=ads&upgrade=1')}`}
                    className={`mt-auto rounded-xl py-3 text-center text-[15px] font-bold transition ${p.featured ? 'bg-brand-500 text-white shadow-brand hover:bg-brand-600' : 'bg-brand-50 text-brand-600 hover:bg-brand-100'}`}
                  >
                    {p.cta}
                  </Link>
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-zinc-500">
              <Icon name="shield" className="mr-1 inline h-4 w-4 text-emerald-500" /> Secure checkout · 7-day refund policy · Cancel anytime
            </p>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────────── */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <H2 className="mb-10 text-center">Questions Business Owners Ask</H2>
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
              Your Competitors Are Testing New Ads This Week.
            </h2>
            <p className="mx-auto mb-9 max-w-2xl text-lg leading-relaxed text-white/90">
              Every week you run the same tired ad, someone else is winning your customers with a fresh one. Paste your link and get your next winning ad in 60 seconds.
            </p>
            <div className="mx-auto max-w-[600px]">
              <HeroInput mode="ad" icon="link" placeholder="Paste your product or website link" cta="Get My Winning Ad" />
            </div>
            <p className="mt-4 text-sm text-white/85">3 free ads · No credit card · Cancel anytime</p>
          </div>
        </section>

      </main>
      <Footer />
      <StickyCta href={AD_SIGNUP} label="Get My Winning Ad →" note="3 free ads · No credit card" />
    </div>
  );
}
