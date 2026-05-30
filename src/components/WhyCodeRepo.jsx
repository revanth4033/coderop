import { useInView } from '../hooks/useInView';

const reasons = [
  {
    n: '01', title: 'Speed & Scale',
    desc: 'Rapid sourcing and IT deployment. We fill roles and deliver solutions faster than the competition.',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>,
    featured: true,
  },
  {
    n: '02', title: 'Global + Local',
    desc: 'US, UK, and India presence. World-class capabilities with personalized, localized attention.',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>,
  },
  {
    n: '03', title: 'Certified Experts',
    desc: 'Every professional is vetted — certified in cloud, security, software, and enterprise IT.',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>,
  },
  {
    n: '04', title: 'Flexible Engagement',
    desc: 'Full-time, part-time, project-based, or managed. Remote, hybrid, or onsite. You define the model.',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/></svg>,
  },
  {
    n: '05', title: '24/7 Support',
    desc: 'Around-the-clock coverage across all time zones. No downtime windows, no gaps.',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  },
  {
    n: '06', title: 'Outcomes-First',
    desc: 'We measure success by your results — agility gained, risk reduced, time-to-market shortened.',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
  },
];

const Card = ({ r, inView, delay }) => {
  if (r.featured) {
    return (
      <div className={`reveal ${inView ? 'visible' : ''} delay-${delay}`} style={{
        background: 'var(--brand-navy)',
        borderRadius: '18px',
        padding: '36px',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '240px',
        boxShadow: '0 12px 40px rgba(27,58,92,0.22)',
      }}>
        <div className="pattern-grid-dark" style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '180px', height: '180px', background: 'radial-gradient(circle, rgba(46,134,204,0.30) 0%, transparent 70%)', pointerEvents: 'none' }} />
        {/* Ghost number */}
        <div style={{ position: 'absolute', top: '20px', right: '28px', fontWeight: 700, fontSize: '60px', color: 'rgba(255,255,255,0.05)', lineHeight: 1, letterSpacing: '-0.03em' }}>{r.n}</div>

        <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ width: '52px', height: '52px', borderRadius: '13px', background: 'var(--brand-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', marginBottom: '24px', boxShadow: '0 0 0 6px rgba(46,134,204,0.18)' }}>
            {r.icon}
          </div>
          <h3 className="headline" style={{ fontSize: '22px', fontWeight: 700, color: '#ffffff', marginBottom: '12px', marginTop: 'auto' }}>{r.title}</h3>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>{r.desc}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`reveal ${inView ? 'visible' : ''} delay-${delay}`}
      style={{
        background: '#ffffff',
        border: '1px solid var(--border)',
        borderRadius: '18px',
        padding: '32px',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '240px',
        display: 'flex',
        flexDirection: 'column',
        transition: 'border-color 0.25s, box-shadow 0.25s, transform 0.25s',
        cursor: 'default',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'var(--brand-blue-border)';
        e.currentTarget.style.boxShadow = '0 12px 32px rgba(27,58,92,0.10)';
        e.currentTarget.style.transform = 'translateY(-4px)';
        const ic = e.currentTarget.querySelector('.why-icon');
        ic.style.background = 'var(--brand-blue)';
        ic.style.color = '#ffffff';
        ic.style.borderColor = 'var(--brand-blue)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.transform = 'translateY(0)';
        const ic = e.currentTarget.querySelector('.why-icon');
        ic.style.background = 'var(--brand-blue-light)';
        ic.style.color = 'var(--brand-blue)';
        ic.style.borderColor = 'var(--brand-blue-border)';
      }}
    >
      {/* Ghost number */}
      <div style={{ position: 'absolute', top: '18px', right: '26px', fontWeight: 700, fontSize: '52px', color: 'rgba(27,58,92,0.04)', lineHeight: 1, letterSpacing: '-0.03em' }}>{r.n}</div>

      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div className="why-icon" style={{
          width: '52px', height: '52px', borderRadius: '13px',
          background: 'var(--brand-blue-light)', border: '1px solid var(--brand-blue-border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--brand-blue)', marginBottom: '24px',
          transition: 'background 0.25s, color 0.25s, border-color 0.25s',
        }}>
          {r.icon}
        </div>
        <h3 className="headline" style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text)', marginBottom: '10px', marginTop: 'auto' }}>{r.title}</h3>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.7 }}>{r.desc}</p>
      </div>
    </div>
  );
};

export default function WhyCodeRepo() {
  const [ref, inView] = useInView();
  return (
    <section id="why" style={{ background: '#ffffff', borderTop: '1px solid var(--border)', padding: '120px 0', position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px', position: 'relative' }}>

        {/* Header */}
        <div ref={ref} className={`reveal ${inView ? 'visible' : ''}`} style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="eyebrow" style={{ marginBottom: '16px', justifyContent: 'center' }}><span className="eyebrow-line" />Why CodeRepo</div>
          <h2 className="headline" style={{ fontSize: 'clamp(2rem, 3.8vw, 3.2rem)', maxWidth: '620px', margin: '0 auto' }}>
            Not a vendor —{' '}
            <span style={{ color: 'var(--brand-blue)' }}>a true extension of your business.</span>
          </h2>
        </div>

        {/* Bento grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }} className="why-grid">
          {reasons.map((r, i) => (
            <Card key={r.n} r={r} inView={inView} delay={Math.min(i + 1, 6)} />
          ))}
        </div>
      </div>
      <style>{"@media (max-width: 900px) { .why-grid { grid-template-columns: 1fr 1fr !important; } } @media (max-width: 560px) { .why-grid { grid-template-columns: 1fr !important; } }"}</style>
    </section>
  );
}
