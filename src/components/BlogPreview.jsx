import { useInView } from '../hooks/useInView';

const posts = [
  { tag: 'Staffing', image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=600&q=80', title: 'Navigating the Contract-to-Hire Staffing Process', excerpt: "Here's how our contract-to-hire model bridges risk and reward for your long-term hiring.", read: '4 min read' },
  { tag: 'Talent', image: 'https://images.unsplash.com/photo-1551836022-4c4c79ecde51?auto=format&fit=crop&w=600&q=80', title: 'Elevate Your Team with Precision Contract Hire Staffing', excerpt: 'Agility and flexibility are keys to modern workforce strategy. Learn how specialized staffing drives results.', read: '3 min read' },
  { tag: 'Recruiting', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80', title: 'Unlocking Success: The Direct Hire Staffing Process', excerpt: "Finding the right talent in a competitive market requires strategy. Here's how we approach it differently.", read: '5 min read' },
];

export default function BlogPreview() {
  const [ref, inView] = useInView();
  return (
    <section id="blog" style={{ background: '#fafafa', borderTop: '1px solid var(--border)', padding: '120px 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px' }}>

        {/* Header */}
        <div ref={ref} className={`reveal ${inView ? 'visible' : ''}`} style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '56px', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: '16px' }}><span className="eyebrow-line" />Insights</div>
            <h2 className="headline" style={{ fontSize: 'clamp(2rem, 3.8vw, 3.2rem)' }}>Insights &amp; Resources.</h2>
          </div>
          <a href="#" style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600, color: 'var(--brand-blue)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px', transition: 'gap 0.25s' }}
            onMouseEnter={e => e.currentTarget.style.gap = '10px'}
            onMouseLeave={e => e.currentTarget.style.gap = '6px'}>
            View all articles
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>

        {/* Blog cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }} className="blog-grid">
          {posts.map((p, i) => (
            <a key={p.title} href="#" style={{ textDecoration: 'none' }}>
              <div className={`blog-card reveal ${inView ? 'visible' : ''} delay-${i + 1}`} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                {/* Image */}
                <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                  <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.45s ease' }}
                    onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                  {/* Tag chip */}
                  <div style={{ position: 'absolute', top: '14px', left: '14px' }}>
                    <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '4px 10px', borderRadius: '100px', background: 'rgba(255,255,255,0.92)', color: 'var(--brand-blue)', fontFamily: 'var(--font-mono)', backdropFilter: 'blur(8px)', border: '1px solid rgba(126,20,255,0.15)' }}>{p.tag}</span>
                  </div>
                </div>
                {/* Content */}
                <div style={{ padding: '24px 24px 28px', flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '12px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-light)' }}>{p.read}</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '17px', fontWeight: 400, color: 'var(--text)', lineHeight: 1.45, marginBottom: '10px' }}>{p.title}</h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '20px', flex: 1 }}>{p.excerpt}</p>
                  <div style={{ fontSize: '12px', color: 'var(--brand-blue)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}>
                    Read article
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
      <style>{"@media (max-width: 900px) { .blog-grid { grid-template-columns: 1fr 1fr !important; } } @media (max-width: 600px) { .blog-grid { grid-template-columns: 1fr !important; } }"}</style>
    </section>
  );
}
