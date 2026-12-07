import Link from 'next/link';
import Icon from '../ui/Icon';

// A real ScriptSea run: one line in, the script, then the first two Omni Flash clips.
const INPUT = 'Why most people quit their side hustle in month 2';
const SCRIPT_TITLE = 'The real reason side hustles die in month two';
const SCRIPT = [
  'You didn’t quit your side hustle because it failed. You quit because month two got boring.',
  'Month one is a sugar rush. New logo. New account. Telling everyone.',
  'Month two is the same work. Zero sales. Nobody clapping.',
  'Your brain calls that failure. It’s not.',
  'The people who make it aren’t smarter. They showed up on the days that felt pointless.',
  'Month two is a filter. Every success story you follow got through it.',
];
const CLIPS = [
  {
    label: 'Clip 1',
    meta: '0-9s · Generate at 9s · Omni Flash',
    prompt: `UGC talking-head video, selfie angle at arm’s length. Single continuous shot, no scene cuts.
Character: late-twenties Black British man, deep brown skin, short twists with a neat fade, slim athletic build, thin gold hoop in his left ear.
Outfit: an olive green crewneck sweatshirt, black joggers, white socks.
The man looks directly at the viewer and says in English, word for word: "You didn't quit your side hustle because it failed. You quit because month two got boring. Month one is a sugar rush."
Delivery: a natural, conversational creator pace that fills the whole clip. He says the first word on the first frame and the last word on the final frame, with no pauses and no repeated words. Lips in sync with every word.
Shot: Medium close-up, eye level, static. The man sits at the light wood desk, leaning toward the viewer, his free left hand gesturing once, laptop and shipping boxes visible behind him.
Hands: the view comes from his extended right arm, so his right hand stays out of frame for the entire clip.
Look: natural true-to-life window daylight from the side, neither warm nor cold; olive green, off-white, light oak, kraft brown, charcoal.
Background sound: quiet room tone with faint street traffic, kept low under the voice.
No cutaways, no music. No captions, no subtitles, no on-screen text.`,
  },
  {
    label: 'Clip 2',
    meta: '9-21s · Generate at 12s · Omni Flash',
    prompt: `UGC talking-head video, static shot from just below eye level, as if set on the table in front of the creator. Single continuous shot, no scene cuts.
Character: late-twenties Black British man, deep brown skin, short twists with a neat fade, slim athletic build, thin gold hoop in his left ear.
Outfit: an olive green crewneck sweatshirt, black joggers, white socks.
The man looks directly at the viewer and says in English, word for word: "New logo. New account. Telling everyone. Month two is the same work. Zero sales. Nobody clapping. Your brain calls that failure. It's not. The people who make it aren't smarter."
Shot: Medium shot, eye level, static. He sits at the desk, both hands free, counting points on his fingers and then opening his palms flat, cork board and window behind him.
Objects: an open silver laptop on the desk in front of him, screen angled away; a white ceramic mug to his right. Both stay put the whole clip.
Look: natural true-to-life window daylight from the side, neither warm nor cold; olive green, off-white, light oak, kraft brown, charcoal.
No cutaways, no music. No captions, no subtitles, no on-screen text.`,
  },
];

export default function SeeWhatYouGet() {
  return (
    <section className="bg-zinc-950 px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-400">See What You Get</p>
          <h2 className="text-[clamp(1.6rem,4vw,2.5rem)] font-extrabold leading-[1.15] tracking-tight text-white">
            One Line In. A Script and Every Clip Out.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-zinc-400">
            A real run, shortened. Each clip is sized to its words, with the same character and outfit in every one.
          </p>
        </div>

        {/* 1. Input */}
        <div className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl bg-white/5 px-5 py-4 ring-1 ring-white/10">
          <span className="rounded-full bg-brand-500 px-3 py-1 text-[11px] font-bold text-white">YOU TYPE</span>
          <span className="text-[17px] font-semibold text-white">{INPUT}</span>
          <span className="ml-auto text-sm text-zinc-500">30 seconds · TikTok</span>
        </div>

        {/* 2. Script */}
        <div className="mb-4 rounded-2xl bg-white p-6 shadow-[0_20px_60px_rgba(255,51,102,0.15)] ring-2 ring-brand-500">
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-500"><Icon name="script" className="h-3.5 w-3.5" /> The script</p>
          <h3 className="mb-3 text-xl font-extrabold text-zinc-950">{SCRIPT_TITLE}</h3>
          {SCRIPT.map((line, i) => (
            <p key={line} className="mb-2 text-[16px] leading-relaxed text-zinc-700">
              {i === 0 ? <span className="rounded bg-brand-100 px-1 font-semibold text-zinc-950">{line}</span> : line}
            </p>
          ))}
        </div>

        {/* 3. Two video prompts */}
        <div className="grid gap-4 md:grid-cols-2">
          {CLIPS.map((c) => (
            <div key={c.label} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
              <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-400"><Icon name="video" className="h-3.5 w-3.5" /> {c.label} · Video prompt</p>
              <p className="mb-3 text-[13px] font-semibold text-zinc-500">{c.meta}</p>
              <div className="max-h-[240px] overflow-y-auto rounded-xl bg-black/40 p-4">
                <p className="whitespace-pre-line font-mono text-[12.5px] leading-relaxed text-zinc-300">{c.prompt}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/register" className="inline-block rounded-xl bg-gradient-to-br from-brand-500 to-brand-400 px-8 py-3.5 text-[15px] font-bold text-white shadow-brand transition hover:brightness-105">
            Make Yours Free →
          </Link>
          <p className="mt-3 text-sm text-zinc-500">3 free scripts. No credit card.</p>
        </div>
      </div>
    </section>
  );
}
