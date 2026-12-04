import { useState } from 'react';
import Link from 'next/link';
import Icon from '../ui/Icon';

// Two paths: creators go to the script writer, business owners go straight to Ad Scripts.
const AD_SIGNUP = `/register?next=${encodeURIComponent('/generate?tab=ads')}`;

const PATHS = {
  content: {
    tab: 'I make content',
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
    title: 'Paste Your Product Link. Get an Ad That Sells.',
    points: [
      'We read your page for the product, price, offer and real reviews',
      'You get the ad, 3 extra hooks to test and the on-screen text',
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
    <section style={{ padding: 'clamp(2.5rem, 5vw, 4rem) 1rem', background: '#fff' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div role="tablist" aria-label="What do you need?" style={{
          display: 'flex', gap: '6px', background: '#f4f4f5', borderRadius: '50px', padding: '5px',
          width: 'fit-content', maxWidth: '100%', margin: '0 auto 32px',
        }}>
          {Object.entries(PATHS).map(([id, item]) => (
            <button key={id} type="button" role="tab" aria-selected={path === id} onClick={() => setPath(id)} style={{
              border: 'none', cursor: 'pointer', borderRadius: '50px', padding: '10px 20px',
              fontSize: '0.95rem', fontWeight: 700,
              background: path === id ? '#FF3366' : 'transparent', color: path === id ? '#fff' : '#555',
              boxShadow: path === id ? '0 4px 14px rgba(255,51,102,0.3)' : 'none',
            }}>
              {item.tab}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2rem)', fontWeight: 800, color: '#111', margin: '0 0 16px', lineHeight: 1.2 }}>{p.title}</h2>
            <ul style={{ color: '#555', lineHeight: 2, fontSize: '0.98rem', paddingLeft: '18px', margin: '0 0 16px' }}>
              {p.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
            {p.note && <p style={{ color: '#111', fontWeight: 600, fontSize: '0.95rem', margin: '0 0 20px' }}>{p.note}</p>}
            <Link href={p.cta.href} style={{
              background: 'linear-gradient(135deg,#FF3366,#ff6b8a)', color: 'white', textDecoration: 'none',
              padding: '14px 28px', borderRadius: '14px', fontSize: '1rem', fontWeight: 700,
              boxShadow: '0 8px 30px rgba(255,51,102,0.3)', display: 'inline-block',
            }}>
              {p.cta.label}
            </Link>
            {path === 'product' && (
              <Link href="/ugc-ad-script-generator" style={{ display: 'block', marginTop: '14px', color: '#FF3366', fontWeight: 600, fontSize: '0.92rem', textDecoration: 'none' }}>
                See how the ad script generator works →
              </Link>
            )}
          </div>

          {path === 'product' ? (
            <div style={{ background: '#fafafa', borderRadius: '20px', padding: '24px', border: '2px solid #f0f0f0' }}>
              <p style={{ margin: '0 0 4px', fontWeight: 700, color: '#111', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}><Icon name="shield" className="h-4 w-4 text-emerald-500" /> What we used from your site</p>
              <p style={{ margin: '0 0 16px', color: '#888', fontSize: '0.85rem' }}>Every ad shows the facts it took from your page, so you can check them before it runs. No made-up reviews or discounts.</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {FACTS.map((f) => (
                  <li key={f} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '10px 12px', background: '#fff', borderRadius: '12px', marginBottom: '8px', fontSize: '0.92rem', color: '#333' }}>
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" strokeWidth={3} /> {f}
                  </li>
                ))}
              </ul>
              <p style={{ margin: '8px 0 0', color: '#bbb', fontSize: '0.75rem' }}>Example product</p>
            </div>
          ) : (
            <div style={{ background: '#fafafa', borderRadius: '20px', padding: '24px', border: '2px solid #f0f0f0' }}>
              <p style={{ margin: '0 0 12px', fontWeight: 700, color: '#111', fontSize: '1rem' }}>Built for how you post</p>
              {['TikTok, Reels and Shorts, 15 to 60 seconds', 'Long YouTube videos up to 60 minutes', 'Faceless channels with AI visuals in every scene'].map((t) => (
                <div key={t} style={{ display: 'flex', gap: '10px', padding: '10px 12px', background: '#fff', borderRadius: '12px', marginBottom: '8px', fontSize: '0.92rem', color: '#333' }}>
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" strokeWidth={3} /> {t}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
