import { useInView } from '../hooks/useInView';

const steps = [
  {
    n: '01', title: 'Understand',
    desc: 'We listen first. Learn your goals, culture, tech stack, and gaps before recommending anything.',
    img: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=500&q=80',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
  },
  {
    n: '02', title: 'Match & Build',
    desc: 'Source the right talent or architect the right solution — tailored to your exact specifications.',
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=500&q=80',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>,
  },
  {
    n: '03', title: 'Deliver',
    desc: 'Fast, certified, accountable execution. We keep you informed and in control at every step.',
    img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=500&q=80',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
  },
  {
    n: '04', title: 'Grow Together',
    desc: 'Long-term partnership. Continuous improvement, proactive support, never a one-time transaction.',
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=500&q=80',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>,
  },
];

export default function HowWeWork() {
  const [ref, inView] = useInView();

  return (
    <section style={{
      background: 'var(--brand-navy)',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '120px 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Texture + glow */}
      <div className="pattern-grid-dark" style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '-120px', left: '50%', transform: 'translateX(-50%)', width: '700px', height: '400px', background: 'radial-gradient(ellipse, rgba(46,134,204,0.20) 0%, transparent 70%)', pointerEvents: 'none', filter: 'blur(40px)' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px', position: 'relative' }}>

        {/* Header */}
        <div ref={ref} className={`reveal ${inView ? 'visible' : ''}`} style={{ textAlign: 'center', marginBottom: '80px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brand-blue-soft)', fontFamily: 'var(--font-mono)', marginBottom: '16px' }}>
            <span style={{ width: '24px', height: '1.5px', background: 'var(--brand-blue-soft)' }} />
            Our Process
            <span style={{ width: '24px', height: '1.5px', background: 'var(--brand-blue-soft)' }} />
          </div>
          <h2 className="headline" style={{ fontSize: 'clamp(2rem, 3.8vw, 3.2rem)', marginBottom: '14px', color: '#ffffff' }}>
            Simple process.{' '}
            <span style={{ color: 'var(--brand-blue-soft)' }}>Serious results.</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '16px', maxWidth: '400px', margin: '0 auto', lineHeight: 1.7 }}>
            A proven 4-step model that puts your business outcomes first.
          </p>
        </div>

        {/* ── Connected timeline ── */}
        <div style={{ position: 'relative' }}>
          {/* The connecting line */}
          <div className="process-line" style={{
            position: 'absolute',
            top: '28px',
            left: '12.5%',
            right: '12.5%',
            height: '2px',
            background: 'linear-gradient(to right, var(--brand-blue-soft) 0%, rgba(46,134,204,0.5) 50%, rgba(255,255,255,0.12) 100%)',
            pointerEvents: 'none',
          }} />

          {/* Steps */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', position: 'relative' }} className="process-grid">
            {steps.map((s, i) => (
              <div key={s.n} className={`reveal ${inView ? 'visible' : ''} delay-${i + 1}`} style={{ textAlign: 'center', position: 'relative' }}>
                {/* Node */}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '28px' }}>
                  <div style={{
                    width: '56px', height: '56px', borderRadius: '50%',
                    background: i === 0 ? 'var(--brand-blue-soft)' : 'var(--brand-navy)',
                    border: `2px solid ${i === 0 ? 'var(--brand-blue-soft)' : 'rgba(46,134,204,0.4)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: i === 0 ? '#ffffff' : 'var(--brand-blue-soft)',
                    position: 'relative', zIndex: 2,
                    boxShadow: i === 0 ? '0 0 0 6px rgba(46,134,204,0.18)' : 'none',
                  }}>
                    {s.icon}
                  </div>
                </div>

                {/* Step number label */}
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--brand-blue-soft)', marginBottom: '10px' }}>
                  STEP {s.n}
                </div>

                {/* Title */}
                <h3 className="headline" style={{ fontSize: '20px', fontWeight: 700, color: '#ffffff', marginBottom: '12px' }}>
                  {s.title}
                </h3>

                {/* Description */}
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, maxWidth: '240px', margin: '0 auto 24px' }}>
                  {s.desc}
                </p>

                {/* Image card */}
                <div style={{
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.10)',
                  height: '150px',
                  position: 'relative',
                  boxShadow: '0 8px 28px rgba(0,0,0,0.25)',
                }}
                  onMouseEnter={e => { e.currentTarget.querySelector('img').style.transform = 'scale(1.06)'; }}
                  onMouseLeave={e => { e.currentTarget.querySelector('img').style.transform = 'scale(1)'; }}
                >
                  <img src={s.img} alt={s.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease' }} />
                  {/* Navy tint overlay to keep it cohesive */}
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(27,58,92,0.55) 0%, rgba(27,58,92,0.10) 100%)', pointerEvents: 'none' }} />
                  {/* Corner step badge */}
                  <div style={{ position: 'absolute', bottom: '10px', left: '10px', display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 9px', borderRadius: '100px', background: 'rgba(13,26,38,0.7)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.12)' }}>
                    <span style={{ color: 'var(--brand-blue-soft)', display: 'flex' }}>{s.icon}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .process-grid { grid-template-columns: 1fr 1fr !important; row-gap: 56px !important; }
          .process-line { display: none; }
        }
        @media (max-width: 500px) {
          .process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
