import { useInView } from '../hooks/useInView';

const TEAM_PHOTO = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85';

const stats = [
  { n: '50+',    l: 'Active Clients'   },
  { n: '1,000+', l: 'Positions Filled' },
  { n: '400+',   l: 'Vendor Network'   },
  { n: '24/7',   l: 'IT Support'       },
];

export default function Hero() {
  const [ref, inView] = useInView(0.05);

  return (
    <section style={{
      background: 'linear-gradient(to bottom, #72c3e6 0%, #a8daf0 15%, #c8eaf8 38%, #e0f4fc 60%, #f3fafd 80%, #ffffff 100%)',
      paddingTop: '64px',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
    }}>
      {/* Max-width container */}
      <div ref={ref} style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '64px 48px 64px 64px',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr 460px',
        gap: '56px',
        alignItems: 'center',
      }} className="hero-grid">

        {/* ── LEFT: Copy ── */}
        <div>
          {/* Eyebrow */}
          <div className={`reveal ${inView ? 'visible' : ''}`} style={{ marginBottom: '28px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--brand-navy)', fontFamily: 'var(--font-mono)', opacity: 0.75 }}>
              <span style={{ width: '24px', height: '1.5px', background: 'var(--brand-navy)', display: 'inline-block' }} />
              CodeRepo LLC · Est. 2018
            </div>
          </div>

          {/* Headline */}
          <h1 className={`headline reveal ${inView ? 'visible' : ''} delay-1`} style={{
            fontSize: 'clamp(2.6rem, 4.2vw, 4rem)',
            lineHeight: 1.06,
            marginBottom: '24px',
            color: 'var(--text)',
            letterSpacing: '-0.03em',
          }}>
            Talent &amp; Technology,<br />
            <span style={{ color: 'var(--brand-blue)', fontStyle: 'italic' }}>One Trusted Partner.</span>
          </h1>

          {/* Description */}
          <p className={`reveal ${inView ? 'visible' : ''} delay-2`} style={{
            fontSize: '16px',
            color: 'var(--text-muted)',
            lineHeight: 1.8,
            maxWidth: '440px',
            marginBottom: '40px',
            fontWeight: 400,
          }}>
            We staff your teams and build your IT infrastructure — so your business never stops moving. From direct hire to cybersecurity, we're the only call you need to make.
          </p>

          {/* CTAs */}
          <div className={`reveal ${inView ? 'visible' : ''} delay-3`} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '10px' }}>
            <a href="#contact" className="btn-primary" style={{ padding: '13px 28px', fontSize: '14px' }}>
              Request a Quote
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a href="#services" className="btn-secondary" style={{ fontSize: '14px' }}>Explore Services</a>
          </div>
          <p className={`reveal ${inView ? 'visible' : ''} delay-3`} style={{ fontSize: '11px', color: 'rgba(27,58,92,0.45)', fontFamily: 'var(--font-mono)', letterSpacing: '0.04em', marginBottom: '52px' }}>
            No commitment required · Response within 24 hrs
          </p>

          {/* Stats row */}
          <div className={`reveal ${inView ? 'visible' : ''} delay-4`} style={{ borderTop: '1px solid rgba(27,58,92,0.15)', paddingTop: '28px', display: 'grid', gridTemplateColumns: 'repeat(4, auto)', gap: '0', justifyContent: 'start' }}>
            {stats.map((s, i) => (
              <div key={s.l} style={{ paddingRight: i < stats.length - 1 ? '32px' : 0, borderRight: i < stats.length - 1 ? '1px solid rgba(27,58,92,0.15)' : 'none', paddingLeft: i > 0 ? '32px' : 0 }}>
                <div style={{ fontSize: 'clamp(1.4rem, 2vw, 1.8rem)', fontWeight: 700, color: 'var(--brand-blue)', letterSpacing: '-0.03em', lineHeight: 1, fontFamily: 'var(--font-body)' }}>{s.n}</div>
                <div style={{ fontSize: '10px', color: 'var(--brand-navy)', textTransform: 'uppercase', letterSpacing: '0.09em', fontFamily: 'var(--font-mono)', marginTop: '5px', opacity: 0.55 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Contained image card ── */}
        <div className={`reveal-right ${inView ? 'visible' : ''} delay-1`} style={{ position: 'relative' }}>
          {/* The image card */}
          <div style={{
            borderRadius: '20px',
            overflow: 'hidden',
            height: '560px',
            position: 'relative',
            boxShadow: '0 16px 56px rgba(13,26,38,0.20)',
          }}>
            <img
              src={TEAM_PHOTO}
              alt="Professional team at work"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
            />

            {/* Bottom gradient overlay */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%', background: 'linear-gradient(to top, rgba(13,26,38,0.75) 0%, rgba(13,26,38,0.25) 60%, transparent 100%)', pointerEvents: 'none' }} />

            {/* Status badge — top right */}
            <div className={`reveal ${inView ? 'visible' : ''} delay-3`} style={{
              position: 'absolute', top: '16px', right: '16px',
              display: 'flex', alignItems: 'center', gap: '7px',
              background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.6)', borderRadius: '100px',
              padding: '6px 14px',
            }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22c55e', flexShrink: 0 }} className="animate-pulse" />
              <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--brand-navy)', letterSpacing: '0.06em', fontFamily: 'var(--font-mono)' }}>ACTIVE · 3 COUNTRIES</span>
            </div>

            {/* Country flags — top left */}
            <div className={`reveal ${inView ? 'visible' : ''} delay-3`} style={{ position: 'absolute', top: '16px', left: '16px', display: 'flex', gap: '6px' }}>
              {[['🇺🇸', 'USA'], ['🇬🇧', 'UK'], ['🇮🇳', 'India']].map(([flag, label]) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '5px 10px', borderRadius: '100px', background: 'rgba(255,255,255,0.88)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.5)' }}>
                  <span style={{ fontSize: '12px' }}>{flag}</span>
                  <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--brand-navy)', letterSpacing: '0.03em' }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Floating card — overlaps below the image */}
          <div className={`reveal ${inView ? 'visible' : ''} delay-4`} style={{
            position: 'absolute',
            bottom: '-24px',
            left: '24px',
            right: '24px',
            background: 'rgba(255,255,255,0.96)',
            backdropFilter: 'blur(16px)',
            borderRadius: '14px',
            padding: '18px 22px',
            border: '1px solid rgba(255,255,255,0.8)',
            boxShadow: '0 8px 32px rgba(13,26,38,0.14)',
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            alignItems: 'center',
            gap: '12px',
          }}>
            <div>
              <div style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brand-blue)', fontFamily: 'var(--font-mono)', marginBottom: '5px' }}>Latest Placement</div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.01em', marginBottom: '3px' }}>Senior Cloud Architect</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Fortune 500 · Atlanta, GA · Direct Hire</div>
            </div>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--brand-blue-light)', border: '1px solid var(--brand-blue-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue)" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 1024px) {
          .hero-grid { grid-template-columns: 1fr !important; padding: 48px 32px !important; }
          .hero-grid > div:last-child { display: none; }
        }
      `}</style>
    </section>
  );
}
