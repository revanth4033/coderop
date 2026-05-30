const Logo = () => (
  <svg width="28" height="27" viewBox="0 0 48 46" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill="#1E72B8" d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z"/>
  </svg>
);

export default function Footer() {
  const talentLinks  = ['Direct Hire Staffing', 'Contract Staffing', 'Contract-to-Hire'];
  const techLinks    = ['Managed IT Services', 'Cloud Services', 'Cybersecurity', 'IT Consulting', 'Software Dev'];
  const companyLinks = ['Who We Are', 'Why CodeRepo', 'Client Stories', 'Blog & Insights', 'Jobs'];

  const linkStyle = { fontSize: '13px', color: 'rgba(255,255,255,0.35)', textDecoration: 'none', display: 'block', padding: '5px 0', transition: 'color 0.2s' };

  return (
    <footer style={{ background: 'var(--bg-dark)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '72px 40px 44px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '52px', marginBottom: '56px' }} className="footer-grid">

          {/* Brand column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
              <Logo />
              <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '17px', color: '#ffffff', letterSpacing: '-0.02em' }}>
                <span style={{ color: 'var(--brand-blue)' }}>Code</span><span style={{ color: '#ffffff' }}>Repo</span>
              </span>
            </div>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', lineHeight: 1.85, maxWidth: '260px', marginBottom: '28px' }}>Global technology and talent solutions firm. Delivering impactful results across the US, UK, and India.</p>
            <div style={{ display: 'flex', gap: '8px' }}>
              {[
                { label: 'LinkedIn', href: 'https://linkedin.com/company/coderepo-llc', icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg> },
                { label: 'Facebook', href: 'https://facebook.com/CodeRepoLLC', icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  style={{ width: '36px', height: '36px', border: '1px solid rgba(255,255,255,0.10)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.35)', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(126,20,255,0.5)'; e.currentTarget.style.color = 'var(--brand-blue-soft)'; e.currentTarget.style.background = 'rgba(126,20,255,0.08)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'; e.currentTarget.style.color = 'rgba(255,255,255,0.35)'; e.currentTarget.style.background = 'transparent'; }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginBottom: '18px', fontFamily: 'var(--font-mono)' }}>Company</div>
            {companyLinks.map(l => (
              <a key={l} href="#" style={linkStyle}
                onMouseEnter={e => e.target.style.color = '#ffffff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}>{l}</a>
            ))}
          </div>

          {/* Services */}
          <div>
            <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginBottom: '18px', fontFamily: 'var(--font-mono)' }}>Talent</div>
            {talentLinks.map(l => (
              <a key={l} href="#" style={linkStyle}
                onMouseEnter={e => e.target.style.color = '#ffffff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}>{l}</a>
            ))}
            <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginBottom: '18px', marginTop: '28px', fontFamily: 'var(--font-mono)' }}>IT Services</div>
            {techLinks.map(l => (
              <a key={l} href="#" style={linkStyle}
                onMouseEnter={e => e.target.style.color = '#ffffff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}>{l}</a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginBottom: '18px', fontFamily: 'var(--font-mono)' }}>Contact</div>
            <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', lineHeight: 2 }}>
              <div style={{ marginBottom: '14px' }}>106 Colony Park Dr Suite #100B,<br />Cumming, GA 30040, USA</div>
              <a href="tel:+16786536513" style={{ display: 'block', color: 'rgba(255,255,255,0.35)', textDecoration: 'none', marginBottom: '3px', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--brand-blue-soft)'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}>+1-678-653-6513</a>
              <a href="tel:+918008882087" style={{ display: 'block', color: 'rgba(255,255,255,0.35)', textDecoration: 'none', marginBottom: '16px', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--brand-blue-soft)'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}>+91-8008882087</a>
              <a href="mailto:info@coderepoz.com" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--brand-blue-soft)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#ffffff'}
                onMouseLeave={e => e.target.style.color = 'var(--brand-blue-soft)'}>info@coderepoz.com</a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(255,255,255,0.20)' }}>© 2025 CodeRepo LLC. All Rights Reserved.</span>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Privacy Policy', 'Terms of Service'].map(l => (
              <a key={l} href="#" style={{ fontSize: '11px', color: 'rgba(255,255,255,0.20)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.55)'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.20)'}>{l}</a>
            ))}
          </div>
        </div>
      </div>
      <style>{"@media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } } @media (max-width: 500px) { .footer-grid { grid-template-columns: 1fr !important; } }"}</style>
    </footer>
  );
}
