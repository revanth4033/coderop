import { useState, useEffect } from 'react';

const Logo = () => (
  <svg width="32" height="31" viewBox="0 0 48 46" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill="#1E72B8" d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z"/>
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      height: '64px',
      background: scrolled ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.85)',
      borderBottom: scrolled ? '1px solid rgba(126,20,255,0.1)' : '1px solid transparent',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      boxShadow: scrolled ? '0 1px 20px rgba(13,5,30,0.06)' : 'none',
      transition: 'box-shadow 0.3s, border-color 0.3s, background 0.3s',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
          <Logo />
          <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '17px', color: 'var(--text)', letterSpacing: '-0.02em' }}>
            <span style={{ color: 'var(--brand-blue)' }}>Code</span><span style={{ color: 'var(--brand-navy)' }}>Repo</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '36px' }} className="hidden md:flex">
          {[['Services', '#services'], ['Who We Are', '#about'], ['Why Us', '#why'], ['Blog', '#blog'], ['Contact', '#contact']].map(([label, href]) => (
            <a key={label} href={href} className="nav-link">{label}</a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex">
          <a href="#contact" className="btn-primary" style={{ padding: '9px 20px', fontSize: '13px', borderRadius: '8px' }}>
            Get a Quote
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px' }} aria-label="Toggle menu">
          {menuOpen
            ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)', padding: '12px 40px 24px', boxShadow: 'var(--shadow-md)' }}>
          {[['Services', '#services'], ['Who We Are', '#about'], ['Why Us', '#why'], ['Blog', '#blog'], ['Contact', '#contact']].map(([label, href]) => (
            <a key={label} href={href} className="nav-link" onClick={() => setMenuOpen(false)}
              style={{ display: 'block', padding: '14px 0', borderBottom: '1px solid var(--border)', fontWeight: 500 }}>{label}</a>
          ))}
          <a href="#contact" className="btn-primary" onClick={() => setMenuOpen(false)} style={{ marginTop: '16px', justifyContent: 'center', display: 'flex' }}>Get a Quote</a>
        </div>
      )}
    </nav>
  );
}
