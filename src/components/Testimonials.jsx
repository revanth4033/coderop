import { useInView } from '../hooks/useInView';

const testimonials = [
  { quote: "Working with CodeRepo has been a game-changer. Their industry expertise and personalized approach made all the difference — we connected with top talent that truly matched our culture.", name: "Duncan", title: "HR Manager", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" },
  { quote: "We've been partnering with CodeRepo for two years. Their service consistently exceeds expectations. They understand our culture, our values — truly instrumental to our company's growth.", name: "Sean Morris", title: "Senior Operations Manager", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" },
];

export default function Testimonials() {
  const [ref, inView] = useInView();
  return (
    <section style={{ background: '#ffffff', borderTop: '1px solid var(--border)', padding: '120px 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px' }}>

        {/* Header */}
        <div ref={ref} className={`reveal ${inView ? 'visible' : ''}`} style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="eyebrow" style={{ marginBottom: '16px', justifyContent: 'center' }}><span className="eyebrow-line" />Client Stories</div>
          <h2 className="headline" style={{ fontSize: 'clamp(2rem, 3.8vw, 3.2rem)', marginBottom: '16px' }}>What our partners say.</h2>
          {/* Stars */}
          <div style={{ display: 'flex', gap: '4px', justifyContent: 'center' }}>
            {[1,2,3,4,5].map(i => (
              <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="var(--brand-blue)" stroke="none">
                <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
              </svg>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }} className="testi-grid">
          {testimonials.map((t, i) => (
            <div key={t.name} className={`reveal ${inView ? 'visible' : ''} delay-${i + 1}`}
              style={{
                background: '#ffffff',
                border: '1px solid var(--border)',
                borderRadius: '20px',
                padding: '48px',
                boxShadow: 'var(--shadow-sm)',
                transition: 'box-shadow 0.3s, transform 0.3s, border-color 0.3s',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-v)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = 'var(--brand-blue-border)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'var(--brand-blue)', borderRadius: '20px 20px 0 0' }} />

              {/* Quote mark */}
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '80px', lineHeight: '0.65', color: 'var(--brand-blue)', opacity: 0.12, marginBottom: '24px', userSelect: 'none' }}>"</div>

              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', color: 'var(--text)', lineHeight: 1.8, marginBottom: '36px', fontStyle: 'italic' }}>"{t.quote}"</p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
                <img src={t.avatar} alt={t.name} className="avatar-ring" style={{ width: '48px', height: '48px' }} />
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)' }}>{t.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>{t.title}</div>
                </div>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: '3px' }}>
                  {[1,2,3,4,5].map(j => <svg key={j} width="12" height="12" viewBox="0 0 24 24" fill="var(--brand-blue)" stroke="none"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{"@media (max-width: 768px) { .testi-grid { grid-template-columns: 1fr !important; } }"}</style>
    </section>
  );
}
