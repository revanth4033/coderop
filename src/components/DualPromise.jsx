import { useInView } from '../hooks/useInView';

const talentServices = [
  { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>, label: 'Direct Hire Placement', desc: 'Permanent roles, filled with precision.' },
  { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>, label: 'Contract Staffing', desc: 'Flexible teams, deployed fast.' },
  { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>, label: 'Contract-to-Hire', desc: 'Try the talent before you commit.' },
];

const techServices = [
  { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/></svg>, label: 'Managed IT & Support', desc: '24/7 infrastructure, fully handled.' },
  { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>, label: 'Cloud & Cybersecurity', desc: 'Secure, scalable, compliant.' },
  { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>, label: 'Software Development', desc: 'Custom apps, built to spec.' },
  { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>, label: 'IT Consulting', desc: 'Strategy for modern infrastructure.' },
];

export default function DualPromise() {
  const [ref, inView] = useInView(0.1);

  const ServiceItem = ({ s, dark, last }) => (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: '14px',
      padding: '16px 0',
      borderBottom: last ? 'none' : `1px solid ${dark ? 'rgba(255,255,255,0.08)' : 'var(--border)'}`,
    }}>
      <span style={{
        width: '38px', height: '38px', borderRadius: '10px', flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: dark ? 'rgba(46,134,204,0.16)' : 'var(--brand-blue-light)',
        border: `1px solid ${dark ? 'rgba(46,134,204,0.28)' : 'var(--brand-blue-border)'}`,
        color: dark ? 'var(--brand-blue-soft)' : 'var(--brand-blue)',
      }}>{s.icon}</span>
      <div>
        <div style={{ fontSize: '15px', fontWeight: 600, color: dark ? '#ffffff' : 'var(--text)', marginBottom: '2px', letterSpacing: '-0.01em' }}>{s.label}</div>
        <div style={{ fontSize: '13px', color: dark ? 'rgba(255,255,255,0.45)' : 'var(--text-muted)' }}>{s.desc}</div>
      </div>
    </div>
  );

  return (
    <section style={{ background: '#fafafa', padding: '120px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px' }}>

        {/* Header */}
        <div className={`reveal ${inView ? 'visible' : ''}`} ref={ref} style={{ marginBottom: '52px' }}>
          <div className="eyebrow" style={{ marginBottom: '16px' }}><span className="eyebrow-line" />Our Two Pillars</div>
          <h2 className="headline" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.8rem)', maxWidth: '560px' }}>
            Everything your business needs —{' '}
            <span style={{ color: 'var(--brand-blue)' }}>under one roof.</span>
          </h2>
        </div>

        {/* ── ONE connected split panel ── */}
        <div className={`reveal ${inView ? 'visible' : ''} delay-1`} style={{
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 12px 48px rgba(27,58,92,0.14)',
          border: '1px solid var(--border)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          alignItems: 'stretch',
        }} className="dual-panel">

          {/* ════ LEFT — Talent (white) ════ */}
          <div style={{ background: '#ffffff', display: 'flex', flexDirection: 'column' }}>
            <div style={{ height: '4px', background: 'var(--brand-blue)' }} />
            <div style={{ padding: '48px', flex: 1, display: 'flex', flexDirection: 'column' }}>
              {/* Label */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--brand-blue)' }} />
                  <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brand-blue)', fontFamily: 'var(--font-mono)' }}>Talent Solutions</span>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, color: 'rgba(13,5,30,0.13)' }}>01</div>
              </div>

              {/* Headline + desc */}
              <h3 className="headline" style={{ fontSize: 'clamp(1.4rem, 2vw, 1.85rem)', marginBottom: '14px', lineHeight: 1.15 }}>
                The right people, right when you need them.
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '24px', maxWidth: '400px' }}>
                Pre-vetted professionals matched to your culture, timeline, and budget — placed faster than the competition.
              </p>

              {/* Highlight chip — single metric, not a wall */}
              <div style={{ display: 'inline-flex', alignSelf: 'flex-start', alignItems: 'center', gap: '8px', padding: '7px 14px', borderRadius: '100px', background: 'var(--brand-blue-light)', border: '1px solid var(--brand-blue-border)', marginBottom: '32px' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--brand-blue)' }}>1,000+ placements</span>
                <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--brand-blue)', opacity: 0.5 }} />
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>400+ vendor network</span>
              </div>

              {/* Rich service items */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {talentServices.map((s, i) => (
                  <ServiceItem key={s.label} s={s} dark={false} last={i === talentServices.length - 1} />
                ))}
              </div>

              {/* CTA */}
              <a href="#contact" style={{ marginTop: 'auto', paddingTop: '32px', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 700, color: 'var(--brand-blue)', textDecoration: 'none' }}
                onMouseEnter={e => e.currentTarget.style.gap = '10px'}
                onMouseLeave={e => e.currentTarget.style.gap = '6px'}>
                Explore Talent Solutions
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </div>

          {/* ════ RIGHT — IT & Technology (navy) ════ */}
          <div style={{ background: 'var(--brand-navy)', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
            <div className="pattern-grid-dark" style={{ position: 'absolute', inset: 0, opacity: 0.35, pointerEvents: 'none' }} />
            <div style={{ height: '4px', background: 'var(--brand-blue-soft)', position: 'relative' }} />
            <div style={{ padding: '48px', flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
              {/* Label */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--brand-blue-soft)' }} />
                  <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brand-blue-soft)', fontFamily: 'var(--font-mono)' }}>IT &amp; Technology</span>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.13)' }}>02</div>
              </div>

              {/* Headline + desc */}
              <h3 className="headline" style={{ fontSize: 'clamp(1.4rem, 2vw, 1.85rem)', marginBottom: '14px', color: '#ffffff', lineHeight: 1.15 }}>
                The right technology, built to scale with you.
              </h3>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginBottom: '24px', maxWidth: '400px' }}>
                End-to-end IT — cloud, security, managed services, and custom software, run by certified experts.
              </p>

              {/* Highlight chip */}
              <div style={{ display: 'inline-flex', alignSelf: 'flex-start', alignItems: 'center', gap: '8px', padding: '7px 14px', borderRadius: '100px', background: 'rgba(46,134,204,0.16)', border: '1px solid rgba(46,134,204,0.28)', marginBottom: '32px' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--brand-blue-soft)' }}>99.9% uptime SLA</span>
                <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--brand-blue-soft)', opacity: 0.5 }} />
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.55)' }}>24/7 support</span>
              </div>

              {/* Rich service items */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {techServices.map((s, i) => (
                  <ServiceItem key={s.label} s={s} dark={true} last={i === techServices.length - 1} />
                ))}
              </div>

              {/* CTA */}
              <a href="#contact" style={{ marginTop: 'auto', paddingTop: '32px', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 700, color: 'var(--brand-blue-soft)', textDecoration: 'none' }}
                onMouseEnter={e => e.currentTarget.style.gap = '10px'}
                onMouseLeave={e => e.currentTarget.style.gap = '6px'}>
                Explore IT Services
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      <style>{"@media (max-width: 900px) { .dual-panel { grid-template-columns: 1fr !important; } }"}</style>
    </section>
  );
}
