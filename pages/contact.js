import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

export default function ContactPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SEO title="Contact ScriptSea | Support & Questions" description="Questions about ScriptSea, billing or your account? Email support@scriptsea.com and we reply within 24 hours." path="/contact" />
      <Navigation />
      <main style={{
        flex: 1,
        background: 'linear-gradient(135deg, #fff5f7 0%, #ffffff 100%)',
        padding: '92px 1rem 3rem',
      }}>
        <section style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div style={{
            background: '#fff',
            borderRadius: '20px',
            boxShadow: '0 12px 40px rgba(0,0,0,0.07)',
            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
          }}>
            <p style={{ margin: 0, color: '#FF3366', fontWeight: 600, letterSpacing: '0.02em', fontSize: '0.85rem' }}>
              Contact
            </p>
            <h1 style={{ margin: '0.5rem 0 0.5rem', fontSize: 'clamp(1.6rem, 5vw, 2rem)', color: '#1a1a1a' }}>
              We&rsquo;re here to help
            </h1>
            <p style={{ color: '#666', lineHeight: 1.7, marginBottom: '2rem', fontSize: '0.95rem' }}>
              Send us a message and we&rsquo;ll get back to you as quickly as possible.
            </p>

            <div style={{ display: 'grid', gap: '12px' }}>
              {/* Email */}
              <a
                href="mailto:support@scriptsea.com"
                style={contactCardStyle}
              >
                <div style={iconWrap('#fff0f3')}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF3366" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: '#1a1a1a', fontSize: '0.95rem' }}>Email Support</div>
                  <div style={{ color: '#FF3366', marginTop: '2px', fontSize: '0.9rem' }}>support@scriptsea.com</div>
                </div>
              </a>

            </div>

            <p style={{ color: '#aaa', fontSize: '0.8rem', textAlign: 'center', marginTop: '2rem', marginBottom: 0 }}>
              Typical response time: within 24 hours
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

const contactCardStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '14px',
  textDecoration: 'none',
  border: '1.5px solid #f3d5de',
  borderRadius: '14px',
  padding: '14px 16px',
  color: '#252525',
  transition: 'all .2s ease',
  background: '#fff',
};

function iconWrap(bg) {
  return {
    width: '42px', height: '42px', borderRadius: '10px',
    background: bg, display: 'flex', alignItems: 'center',
    justifyContent: 'center', flexShrink: 0,
  };
}
