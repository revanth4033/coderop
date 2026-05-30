import { useInView } from '../hooks/useInView';

const talentRows = [
  { n: '01', title: 'Direct Hire', desc: 'Permanent placements with precision. Candidates who stay and deliver from day one.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
  { n: '02', title: 'Contract Staffing', desc: 'Flexible workforce augmentation for projects, sprints, and peak demand.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 14l2 2 4-4"/></svg> },
  { n: '03', title: 'Contract-to-Hire', desc: 'Evaluate talent in action before committing. Reduce risk in every hire.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg> },
];

const itRows = [
  { n: '04', title: 'Managed IT', desc: '24/7 infrastructure management, helpdesk support, and operational continuity.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg> },
  { n: '05', title: 'Cloud Services', desc: 'Migration, architecture, and optimization across AWS, Azure, and GCP.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg> },
  { n: '06', title: 'Cybersecurity', desc: 'Risk assessments, compliance frameworks, and real-time threat monitoring.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
  { n: '07', title: 'IT Consulting', desc: 'Strategic guidance on modernization, digital transformation, and roadmaps.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg> },
  { n: '08', title: 'Software Development', desc: 'Custom applications built to your exact workflow and business goals.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg> },
];

const ServiceCard = ({ row, inView, delay, accent, lightAccent, borderAccent }) => (
  <a href="#contact" style={{ textDecoration: 'none', display: 'block' }}>
    <div
      className={`reveal ${inView ? 'visible' : ''} delay-${delay}`}
      style={{
        display: 'grid',
        gridTemplateColumns: '48px 1fr',
        gap: '16px',
        alignItems: 'flex-start',
        padding: '24px',
        borderRadius: '14px',
        border: '1px solid var(--border)',
        background: '#ffffff',
        transition: 'border-color 0.2s, box-shadow 0.2s, transform 0.2s',
        cursor: 'pointer',
        height: '100%',
        position: 'relative',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = borderAccent;
        e.currentTarget.style.boxShadow = '0 8px 28px rgba(27,58,92,0.10)';
        e.currentTarget.style.transform = 'translateY(-3px)';
        e.currentTarget.querySelector('.sc-icon').style.background = accent;
        e.currentTarget.querySelector('.sc-icon').style.color = '#ffffff';
        e.currentTarget.querySelector('.sc-arrow').style.opacity = '1';
        e.currentTarget.querySelector('.sc-arrow').style.transform = 'translateX(3px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.querySelector('.sc-icon').style.background = lightAccent;
        e.currentTarget.querySelector('.sc-icon').style.color = accent;
        e.currentTarget.querySelector('.sc-arrow').style.opacity = '0';
        e.currentTarget.querySelector('.sc-arrow').style.transform = 'translateX(0)';
      }}
    >
      {/* Icon */}
      <div className="sc-icon" style={{
        width: '48px', height: '48px', borderRadius: '12px',
        background: lightAccent, border: `1px solid ${borderAccent}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: accent, transition: 'background 0.2s, color 0.2s', flexShrink: 0,
      }}>
        {row.icon}
      </div>

      {/* Text */}
      <div style={{ minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 700, color: 'var(--text-light)', letterSpacing: '0.06em' }}>{row.n}</span>
          <span style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.015em' }}>{row.title}</span>
          <span className="sc-arrow" style={{ marginLeft: 'auto', color: accent, opacity: 0, transition: 'opacity 0.2s, transform 0.2s', flexShrink: 0 }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </span>
        </div>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6 }}>{row.desc}</p>
      </div>
    </div>
  </a>
);

const CategoryHeader = ({ label, count, accent, inView }) => (
  <div className={`reveal ${inView ? 'visible' : ''}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <div style={{ width: '28px', height: '3px', background: accent, borderRadius: '2px' }} />
      <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: accent, fontFamily: 'var(--font-mono)' }}>{label}</span>
    </div>
    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-subtle)', letterSpacing: '0.06em' }}>{count} services</span>
  </div>
);

export default function ServicesOverview() {
  const [ref, inView] = useInView(0.05);

  return (
    <section id="services" style={{ background: '#ffffff', borderTop: '1px solid var(--border)', padding: '120px 0' }}>
      <div ref={ref} style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px' }}>

        {/* Header */}
        <div className={`reveal ${inView ? 'visible' : ''}`} style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '64px', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: '16px' }}><span className="eyebrow-line" />What We Do</div>
            <h2 className="headline" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.8rem)' }}>
              End-to-end support.<br />
              <span style={{ color: 'var(--brand-blue)' }}>Two pillars. One team.</span>
            </h2>
          </div>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', maxWidth: '300px', lineHeight: 1.8 }}>
            From finding your next hire to securing your cloud infrastructure — we do it all.
          </p>
        </div>

        {/* Talent block */}
        <div style={{ marginBottom: '56px' }}>
          <CategoryHeader label="Talent Solutions" count={3} accent="var(--brand-blue)" inView={inView} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }} className="svc-grid">
            {talentRows.map((row, i) => (
              <ServiceCard key={row.n} row={row} inView={inView} delay={Math.min(i + 1, 4)}
                accent="var(--brand-blue)" lightAccent="var(--brand-blue-light)" borderAccent="var(--brand-blue-border)" />
            ))}
          </div>
        </div>

        {/* IT block */}
        <div>
          <CategoryHeader label="IT & Technology" count={5} accent="var(--brand-navy)" inView={inView} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }} className="svc-grid">
            {itRows.map((row, i) => (
              <ServiceCard key={row.n} row={row} inView={inView} delay={Math.min(i + 1, 5)}
                accent="var(--brand-navy)" lightAccent="var(--brand-blue-light)" borderAccent="var(--brand-blue-border)" />
            ))}
          </div>
        </div>

      </div>
      <style>{"@media (max-width: 700px) { .svc-grid { grid-template-columns: 1fr !important; } }"}</style>
    </section>
  );
}
