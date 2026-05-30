import { useInView } from '../hooks/useInView';

const offices = [
  {
    flag: '🇺🇸', code: 'USA', city: 'Cumming, Georgia', role: 'Headquarters', phone: '+1-678-653-6513',
    img: 'https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?auto=format&fit=crop&w=400&q=80',
  },
  {
    flag: '🇬🇧', code: 'GBR', city: 'United Kingdom', role: 'Regional Office', phone: null,
    img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=400&q=80',
  },
  {
    flag: '🇮🇳', code: 'IND', city: 'Hyderabad, India', role: 'Delivery Center', phone: '+91-8008882087',
    img: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=400&q=80',
  },
];

export default function GlobalPresence() {
  const [ref, inView] = useInView();
  return (
    <section id="about" style={{ background: '#fafafa', borderTop: '1px solid var(--border)', padding: '120px 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px' }}>
        <div ref={ref} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }} className="global-grid">

          {/* Left */}
          <div className={`reveal-left ${inView ? 'visible' : ''}`}>
            <div className="eyebrow" style={{ marginBottom: '16px' }}><span className="eyebrow-line" />Global Presence</div>
            <h2 className="headline" style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', marginBottom: '20px' }}>
              Global reach.{' '}
              <span style={{ color: 'var(--brand-blue)' }}>Local touch.</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.85, fontSize: '15px', marginBottom: '36px' }}>Operating across three continents, we deliver 24/7 support without gaps. Your business doesn't sleep — neither do we.</p>

            {/* Pull quote */}
            <div style={{ padding: '24px 28px', background: 'var(--bg)', border: '1px solid var(--border)', borderLeft: '3px solid var(--brand-blue)', borderRadius: '0 14px 14px 0', boxShadow: 'var(--shadow-xs)' }}>
              <p style={{ fontSize: '17px', color: 'var(--text)', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '14px' }}>"Organizations expect to solve business challenges — not just implement feature-rich technology."</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <div>
                  <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--brand-blue)', lineHeight: 1, letterSpacing: '-0.03em' }}>3</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-subtle)', fontFamily: 'var(--font-mono)', letterSpacing: '0.06em', marginTop: '4px' }}>CONTINENTS</div>
                </div>
                <div style={{ width: '1px', height: '36px', background: 'var(--border)' }} />
                <div>
                  <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--brand-blue)', lineHeight: 1, letterSpacing: '-0.03em' }}>24/7</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-subtle)', fontFamily: 'var(--font-mono)', letterSpacing: '0.06em', marginTop: '4px' }}>COVERAGE</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — location cards with images */}
          <div className={`reveal-right ${inView ? 'visible' : ''} delay-2`} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {offices.map((o, i) => (
              <div key={o.code} className={`reveal ${inView ? 'visible' : ''} delay-${i + 2}`} style={{
                display: 'grid',
                gridTemplateColumns: '120px 1fr',
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-sm)',
                transition: 'border-color 0.25s, box-shadow 0.25s, transform 0.25s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--brand-blue-border)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(27,58,92,0.10)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.querySelector('img').style.transform = 'scale(1.08)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.querySelector('img').style.transform = 'scale(1)'; }}
              >
                {/* City image */}
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  <img src={o.img} alt={o.city} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent 60%, var(--bg))', pointerEvents: 'none' }} />
                  {/* Flag badge */}
                  <div style={{ position: 'absolute', top: '10px', left: '10px', fontSize: '20px', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' }}>{o.flag}</div>
                </div>

                {/* Details */}
                <div style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700, color: 'var(--brand-blue)', letterSpacing: '0.1em' }}>{o.code}</span>
                    <span style={{ fontSize: '10px', padding: '2px 8px', borderRadius: '4px', background: 'var(--brand-blue-light)', color: 'var(--brand-blue-soft)', fontFamily: 'var(--font-mono)', letterSpacing: '0.06em', border: '1px solid var(--brand-blue-border)' }}>{o.role}</span>
                  </div>
                  <div style={{ fontSize: '16px', color: 'var(--text)', fontWeight: 700, letterSpacing: '-0.01em', marginBottom: o.phone ? '6px' : 0 }}>{o.city}</div>
                  {o.phone && (
                    <a href={`tel:${o.phone}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-subtle)', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.color = 'var(--brand-blue)'}
                      onMouseLeave={e => e.currentTarget.style.color = 'var(--text-subtle)'}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.06 6.06l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2z"/></svg>
                      {o.phone}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{"@media (max-width: 768px) { .global-grid { grid-template-columns: 1fr !important; gap: 48px !important; } }"}</style>
    </section>
  );
}
