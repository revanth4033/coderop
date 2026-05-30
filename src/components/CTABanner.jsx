import { useInView } from '../hooks/useInView';

const Logo = () => (
  <svg width="22" height="21" viewBox="0 0 48 46" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill="#ffffff" d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z"/>
  </svg>
);

export default function CTABanner() {
  const [ref, inView] = useInView();
  return (
    <section id="contact" style={{ background: '#ffffff', padding: '120px 0 100px', position: 'relative', overflow: 'hidden' }}>

      {/* Big soft arc ring emanating from the top */}
      <div style={{
        position: 'absolute', top: '-1180px', left: '50%', transform: 'translateX(-50%)',
        width: '1600px', height: '1600px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(71,191,255,0) 58%, rgba(71,191,255,0.16) 70%, rgba(71,191,255,0.04) 78%, transparent 84%)',
        pointerEvents: 'none',
      }} />

      <div ref={ref} style={{ maxWidth: '720px', margin: '0 auto', padding: '0 40px', position: 'relative', textAlign: 'center' }}>

        {/* Orbiting logo badge */}
        <div className={`reveal ${inView ? 'visible' : ''}`} style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
          <div style={{ position: 'relative', width: '120px', height: '120px' }}>
            {/* Orbit ring */}
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1px solid rgba(13,5,30,0.10)' }} />
            {/* Orbit dots */}
            <div style={{ position: 'absolute', left: '-3px', top: '50%', transform: 'translateY(-50%)', width: '7px', height: '7px', borderRadius: '50%', background: 'var(--brand-blue)' }} />
            <div style={{ position: 'absolute', right: '-3px', top: '50%', transform: 'translateY(-50%)', width: '7px', height: '7px', borderRadius: '50%', background: 'var(--brand-blue)' }} />
            {/* Center logo */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '56px', height: '56px', borderRadius: '50%', background: 'var(--brand-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 20px rgba(30,114,184,0.30)' }}>
              <Logo />
            </div>
          </div>
        </div>

        {/* Headline */}
        <h2 className={`headline reveal ${inView ? 'visible' : ''} delay-1`} style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', color: 'var(--text)', marginBottom: '18px', lineHeight: 1.1 }}>
          Ready to build<br />
          <span style={{ color: 'var(--brand-blue)', fontStyle: 'italic' }}>something great?</span>
        </h2>

        {/* Subtitle */}
        <p className={`reveal ${inView ? 'visible' : ''} delay-2`} style={{ fontSize: '16px', color: 'var(--text-muted)', lineHeight: 1.75, maxWidth: '480px', margin: '0 auto 36px' }}>
          Talk to our experts — no commitment required. We'll understand your needs and propose exactly the right solution.
        </p>

        {/* CTA button */}
        <div className={`reveal ${inView ? 'visible' : ''} delay-3`} style={{ display: 'flex', justifyContent: 'center' }}>
          <a href="mailto:info@coderepoz.com" className="btn-primary" style={{ padding: '15px 32px', fontSize: '15px' }}>
            Request a Quote
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
