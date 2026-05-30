const Logo = () => (
  <svg width="28" height="27" viewBox="0 0 48 46" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill="#1E72B8" d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z"/>
  </svg>
);

const columns = [
  { title: 'Company', links: ['Who We Are', 'Why CodeRepo', 'Client Stories', 'Blog & Insights', 'Careers'] },
  { title: 'Services', links: ['Direct Hire', 'Contract Staffing', 'Managed IT', 'Cloud Services', 'Cybersecurity'] },
  { title: 'Support', links: ['Contact Us', 'Request a Quote', 'Request Talent', 'Help Center', 'IT Support'] },
  { title: 'Follow us at', links: ['LinkedIn', 'Facebook', 'Twitter', 'Instagram', 'YouTube'] },
];

export default function Footer() {
  const linkStyle = { fontSize: '14px', color: 'var(--text-muted)', textDecoration: 'none', display: 'block', padding: '7px 0', transition: 'color 0.2s' };
  return (
    <footer style={{ background: '#ffffff', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '64px 40px 40px' }}>

        {/* Columns */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '40px', marginBottom: '56px' }} className="footer-grid">
          {columns.map(col => (
            <div key={col.title}>
              <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text)', marginBottom: '18px', letterSpacing: '-0.01em' }}>{col.title}</div>
              {col.links.map(l => (
                <a key={l} href="#" style={linkStyle}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--brand-blue)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>{l}</a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Logo />
            <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '16px', color: 'var(--text)', letterSpacing: '-0.02em' }}>
              <span style={{ color: 'var(--brand-blue)' }}>Code</span><span style={{ color: 'var(--brand-navy)' }}>Repo</span>
            </span>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-subtle)' }}>© 2026 CodeRepo LLC. All Rights Reserved.</span>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Privacy Policy', 'Terms of Service'].map(l => (
              <a key={l} href="#" style={{ fontSize: '12px', color: 'var(--text-subtle)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--brand-blue)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-subtle)'}>{l}</a>
            ))}
          </div>
        </div>
      </div>
      <style>{"@media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } } @media (max-width: 500px) { .footer-grid { grid-template-columns: 1fr !important; } }"}</style>
    </footer>
  );
}
