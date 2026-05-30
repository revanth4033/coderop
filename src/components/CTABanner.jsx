import { useInView } from '../hooks/useInView';

export default function CTABanner() {
  const [ref, inView] = useInView();
  return (
    <section id="contact" style={{
      background: 'linear-gradient(135deg, #0d1a26 0%, #1B3A5C 60%, #12243a 100%)',
      padding: '120px 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div className="pattern-grid-dark" style={{ position: 'absolute', inset: 0, opacity: 0.5, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '-150px', left: '20%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(30,114,184,0.20) 0%, transparent 65%)', borderRadius: '50%', pointerEvents: 'none', filter: 'blur(50px)' }} />
      <div style={{ position: 'absolute', bottom: '-120px', right: '15%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(30,114,184,0.14) 0%, transparent 65%)', borderRadius: '50%', pointerEvents: 'none', filter: 'blur(40px)' }} />

      <div ref={ref} style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '72px', alignItems: 'center' }} className="cta-grid">

          {/* Left: Headline */}
          <div className={`reveal-left ${inView ? 'visible' : ''}`}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(30,114,184,0.9)', marginBottom: '24px', padding: '5px 12px', borderRadius: '100px', background: 'rgba(30,114,184,0.15)', border: '1px solid rgba(30,114,184,0.30)' }}>
              <span style={{ display: 'inline-block', width: '5px', height: '5px', borderRadius: '50%', background: 'var(--brand-blue)', flexShrink: 0 }} className="animate-pulse" />
              Let's Work Together
            </div>
            <h2 className="headline" style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)', color: '#ffffff', marginBottom: '18px' }}>
              Ready to build{' '}
              <span style={{ color: 'var(--brand-blue-soft)' }}>something great?</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.48)', fontSize: '16px', lineHeight: 1.8, maxWidth: '480px' }}>Talk to our experts — no commitment required. We'll understand your needs and propose exactly the right solution.</p>
          </div>

          {/* Right: Actions */}
          <div className={`reveal-right ${inView ? 'visible' : ''} delay-2`} style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '240px' }}>
            <a href="mailto:info@coderepoz.com" className="btn-primary" style={{ justifyContent: 'center', padding: '15px 32px', fontSize: '15px', background: 'var(--brand-blue)' }}>
              Request a Quote
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a href="tel:+16786536513" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '13px 24px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.65)', textDecoration: 'none', fontSize: '14px', fontWeight: 500, transition: 'background 0.2s, color 0.2s, border-color 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(30,114,184,0.20)'; e.currentTarget.style.color = '#ffffff'; e.currentTarget.style.borderColor = 'rgba(30,114,184,0.40)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.65)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.06 6.06l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2z"/></svg>
              +1-678-653-6513
            </a>
            <a href="mailto:info@coderepoz.com" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(255,255,255,0.28)', textDecoration: 'none', textAlign: 'center', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.60)'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.28)'}>
              info@coderepoz.com
            </a>
          </div>
        </div>
      </div>
      <style>{"@media (max-width: 768px) { .cta-grid { grid-template-columns: 1fr !important; gap: 48px !important; } }"}</style>
    </section>
  );
}
