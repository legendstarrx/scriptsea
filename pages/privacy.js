import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

const SUPPORT_EMAIL = 'support@scriptsea.com';
const LAST_UPDATED = 'November 2026';

export default function PrivacyPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SEO title="Privacy Policy | ScriptSea" description="How ScriptSea collects, uses and protects your data." path="/privacy" />
      <Navigation />
      <main style={{
        flex: 1,
        background: 'linear-gradient(135deg, #fff5f7 0%, #ffffff 100%)',
        padding: '92px 1rem 3rem',
      }}>
        <section style={{ maxWidth: '760px', margin: '0 auto' }}>
          <div style={{
            background: '#fff',
            borderRadius: '20px',
            boxShadow: '0 12px 40px rgba(0,0,0,0.07)',
            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
          }}>
            <p style={{ margin: 0, color: '#FF3366', fontWeight: 600, letterSpacing: '0.02em', fontSize: '0.85rem' }}>
              Legal
            </p>
            <h1 style={{ margin: '0.5rem 0 0.4rem', fontSize: 'clamp(1.6rem, 5vw, 2.2rem)', fontWeight: 800, color: '#1a1a1a' }}>
              Privacy Policy
            </h1>
            <p style={{ color: '#888', fontSize: '0.85rem', margin: '0 0 2rem' }}>
              Last updated: {LAST_UPDATED}
            </p>

            <Section title="1. Introduction">
              ScriptSea (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to protecting your personal information.
              This Privacy Policy explains what data we collect, how we use it, and the choices you have.
              By using ScriptSea, you agree to the practices described here.
            </Section>

            <Section title="2. Information We Collect">
              <p style={pStyle}>We collect only the data needed to provide and improve our service:</p>
              <ul style={ulStyle}>
                <li><strong>Account information</strong> — your email address and display name when you register.</li>
                <li><strong>Authentication data</strong> — managed securely via Supabase. We never store your raw password.</li>
                <li><strong>Usage data</strong> — the scripts you generate, platform and tone preferences, and feature usage patterns to help us improve ScriptSea.</li>
                <li><strong>Payment information</strong> — processed exclusively by Polar.sh. We do not store card numbers or billing details on our servers.</li>
                <li><strong>Device and log data</strong> — browser type, IP address, pages visited, and timestamps, collected automatically for security and performance monitoring.</li>
              </ul>
            </Section>

            <Section title="3. How We Use Your Information">
              <ul style={ulStyle}>
                <li>To create and manage your ScriptSea account.</li>
                <li>To generate AI-powered scripts on your behalf using the inputs you provide.</li>
                <li>To process subscription payments and manage your plan.</li>
                <li>To send you important service communications (e.g., billing receipts, account security alerts).</li>
                <li>To send you a few emails after you sign up that help you get started, and occasional product updates and tips. Every one of these emails has an unsubscribe link, and you can stop them at any time.</li>
                <li>To analyse aggregate usage and improve the product.</li>
                <li>To comply with legal obligations and protect our rights.</li>
              </ul>
            </Section>

            <Section title="4. Data Sharing">
              <p style={pStyle}>We do not sell your personal data. We share limited information only with:</p>
              <ul style={ulStyle}>
                <li><strong>Supabase</strong> — authentication and database hosting.</li>
                <li><strong>Polar.sh</strong> — payment processing.</li>
                <li><strong>Anthropic</strong> — to process your prompts and generate scripts and video prompts. Your inputs are sent to Anthropic&rsquo;s API in line with its usage policies.</li>
                <li><strong>Google</strong> — website analytics (Google Analytics) and, on our blog, advertising (Google AdSense). See sections 5 and 6.</li>
                <li><strong>Cloudflare</strong> — bot protection (Turnstile) on our free tools.</li>
                <li><strong>Vercel</strong> — application hosting and edge delivery.</li>
                <li><strong>Legal authorities</strong> — if required by law or to protect the safety of our users.</li>
              </ul>
            </Section>

            <Section title="5. Cookies and Local Storage">
              <p style={pStyle}>
                ScriptSea uses browser local storage to remember your session and cache your profile for a faster
                experience. We use analytics tools (Google Analytics and Vercel Analytics) to understand how people use the
                site, such as which pages are visited and for how long. These tools may set cookies or use similar technology.
              </p>
              <p style={pStyle}>
                You can block or delete cookies in your browser settings. Some parts of the site, like staying logged in,
                may not work properly without them.
              </p>
            </Section>

            <Section title="6. Advertising">
              <p style={pStyle}>
                We may show ads on our blog pages through Google AdSense. We do not show ads inside the ScriptSea app.
              </p>
              <ul style={ulStyle}>
                <li>Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this website or other websites.</li>
                <li>Google&rsquo;s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the Internet.</li>
                <li>
                  You can opt out of personalised advertising by visiting{' '}
                  <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" style={linkStyle}>Google Ads Settings</a>.
                  You can also opt out of some third-party vendors&rsquo; use of cookies for personalised advertising at{' '}
                  <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" style={linkStyle}>www.aboutads.info</a>.
                </li>
                <li>
                  To learn more, see{' '}
                  <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" style={linkStyle}>how Google uses information from sites that use its services</a>.
                </li>
                <li>Visitors in the European Economic Area, the UK and Switzerland are asked for consent before personalised ads are shown, where the law requires it.</li>
              </ul>
            </Section>

            <Section title="7. Data Retention">
              We retain your account and usage data for as long as your account is active. If you delete your account,
              we will remove your personal data within 30 days, except where retention is required by law.
            </Section>

            <Section title="8. Your Rights">
              <p style={pStyle}>Depending on your location, you may have the right to:</p>
              <ul style={ulStyle}>
                <li>Access the personal data we hold about you.</li>
                <li>Request correction of inaccurate data.</li>
                <li>Request deletion of your account and associated data.</li>
                <li>Object to or restrict how we process your data.</li>
                <li>Export your data in a machine-readable format.</li>
              </ul>
              <p style={pStyle}>
                To exercise these rights, email us at{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} style={linkStyle}>{SUPPORT_EMAIL}</a>.
              </p>
            </Section>

            <Section title="9. Data Security">
              We use industry-standard measures including encryption in transit (TLS), row-level security on our database,
              and server-side-only admin credentials for any privileged operations. No system is completely secure,
              so we encourage you to use a strong, unique password for your account.
            </Section>

            <Section title="10. Children's Privacy">
              ScriptSea is not directed at children under 13. We do not knowingly collect personal data from anyone
              under 13. If you believe we have done so inadvertently, please contact us and we will delete that data immediately.
            </Section>

            <Section title="11. Changes to This Policy">
              We may update this Privacy Policy from time to time. We will notify you of significant changes via email
              or a prominent notice on our website. Your continued use of ScriptSea after changes are posted
              constitutes acceptance of the updated policy.
            </Section>

            <Section title="12. Contact">
              <p style={pStyle}>
                If you have questions or concerns about this policy or how we handle your data, please contact us:
              </p>
              <p style={{ ...pStyle, marginBottom: 0 }}>
                📧{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} style={linkStyle}>{SUPPORT_EMAIL}</a>
              </p>
            </Section>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: '1.8rem' }}>
      <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1a1a1a', margin: '0 0 0.6rem' }}>
        {title}
      </h2>
      {typeof children === 'string' ? (
        <p style={pStyle}>{children}</p>
      ) : (
        children
      )}
    </div>
  );
}

const pStyle = { color: '#555', lineHeight: 1.75, margin: '0 0 0.6rem', fontSize: '0.95rem' };
const ulStyle = { color: '#555', lineHeight: 1.75, listStyle: 'disc', paddingLeft: '1.4rem', margin: '0.3rem 0 0.6rem', fontSize: '0.95rem' };
const linkStyle = { color: '#FF3366', textDecoration: 'none' };
