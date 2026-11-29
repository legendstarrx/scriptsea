import Link from 'next/link';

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

const label = { color: '#FF3366', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 10px' };
const box = { background: '#fff', borderRadius: '20px', padding: '24px', boxShadow: '0 4px 24px rgba(0,0,0,0.05)', textAlign: 'left' };

export default function SeeWhatYouGet() {
  return (
    <section style={{ padding: 'clamp(3rem, 6vw, 5rem) 1rem', background: '#fafafa' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <p style={{ color: '#FF3366', fontWeight: 700, fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>See What You Get</p>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.2rem)', fontWeight: 800, color: '#111', margin: 0 }}>
            One Line In. A Script and Every Clip Out.
          </h2>
          <p style={{ color: '#666', fontSize: '1rem', lineHeight: 1.6, margin: '12px auto 0', maxWidth: '600px' }}>
            A real run, shortened. Each clip is sized to its words, with the same character and outfit in every one.
          </p>
        </div>

        {/* 1. Input */}
        <div style={{ ...box, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <span style={{ background: '#111', color: '#fff', borderRadius: '50px', padding: '5px 12px', fontSize: '0.75rem', fontWeight: 700 }}>YOU TYPE</span>
          <span style={{ color: '#111', fontSize: '1.05rem', fontWeight: 600 }}>{INPUT}</span>
          <span style={{ color: '#999', fontSize: '0.85rem', marginLeft: 'auto' }}>30 seconds · TikTok</span>
        </div>

        {/* 2. Script */}
        <div style={{ ...box, marginBottom: '16px', border: '2px solid #FF3366' }}>
          <p style={label}>The script</p>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#111', margin: '0 0 12px' }}>{SCRIPT_TITLE}</h3>
          {SCRIPT.map((line, i) => (
            <p key={i} style={{ margin: '0 0 10px', color: '#333', fontSize: '1rem', lineHeight: 1.7 }}>
              {i === 0 ? <span style={{ background: '#FFE5EC', borderRadius: '6px', padding: '1px 4px' }}>{line}</span> : line}
            </p>
          ))}
        </div>

        {/* 3. Two video prompts */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          {CLIPS.map((c) => (
            <div key={c.label} style={box}>
              <p style={label}>{c.label} · Video prompt</p>
              <p style={{ margin: '0 0 12px', color: '#999', fontSize: '0.82rem', fontWeight: 600 }}>{c.meta}</p>
              <div style={{ maxHeight: '260px', overflowY: 'auto', background: '#fafafa', borderRadius: '12px', padding: '14px' }}>
                <p style={{ margin: 0, color: '#444', fontSize: '0.86rem', lineHeight: 1.65, whiteSpace: 'pre-line' }}>{c.prompt}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <Link href="/register" style={{
            background: 'linear-gradient(135deg,#FF3366,#ff6b8a)', color: 'white', textDecoration: 'none',
            padding: '14px 32px', borderRadius: '14px', fontSize: '1rem', fontWeight: 700,
            boxShadow: '0 8px 30px rgba(255,51,102,0.3)', display: 'inline-block',
          }}>
            Make Yours Free →
          </Link>
          <p style={{ fontSize: '0.82rem', color: '#999', marginTop: '10px' }}>3 free scripts. No credit card.</p>
        </div>
      </div>
    </section>
  );
}
