const clients = ['Synechron', 'Altimetrik', 'Cognizant', 'Hays', 'Incedo', 'Nextier'];

export default function ClientLogos() {
  const doubled = [...clients, ...clients];
  return (
    <section style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '52px 0', overflow: 'hidden' }}>
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <span style={{ fontSize: '11px', color: 'var(--text-light)', fontFamily: 'var(--font-body)', letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 600 }}>Trusted by industry leaders</span>
      </div>
      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '120px', background: 'linear-gradient(to right, var(--bg), transparent)', zIndex: 1, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '120px', background: 'linear-gradient(to left, var(--bg), transparent)', zIndex: 1, pointerEvents: 'none' }} />
        <div className="logo-scroll" style={{ display: 'flex', width: 'max-content' }}>
          {doubled.map((name, i) => (
            <div key={i} style={{ padding: '8px 52px', borderRight: '1px solid var(--border)', display: 'flex', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 700, color: 'rgba(13,11,22,0.18)', letterSpacing: '0.08em', textTransform: 'uppercase', whiteSpace: 'nowrap', cursor: 'default', transition: 'color 0.25s' }}
                onMouseEnter={e => e.target.style.color = 'var(--brand-blue)'}
                onMouseLeave={e => e.target.style.color = 'rgba(13,11,22,0.18)'}
              >{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
