import { useInView } from '../hooks/useInView';

// Concentric ring radii (px) measured from the center point at the bottom
const RINGS = [200, 320, 440, 560];

// Logo badges positioned by ring index + angle (degrees, measured from +x axis, CCW; 90 = straight up)
const LOGOS = [
  { slug: 'slack',     angle: 64,  ring: 3 },
  { slug: 'amazon',    angle: 150, ring: 3 },
  { slug: 'dropbox',   angle: 26,  ring: 3 },
  { slug: 'hbo',       angle: 108, ring: 2 },
  { slug: 'spotify',   angle: 18,  ring: 1, color: '1DB954' },
  { slug: 'doordash',  angle: 70,  ring: 1, color: 'FF3008' },
  { slug: 'elastic',   angle: 120, ring: 1 },
  { slug: 'asana',     angle: 162, ring: 1, color: 'F06A6A' },
  { slug: 'figma',     angle: 90,  ring: 0 },
];

const CENTER_X = 720; // half of 1440
const BOTTOM_PAD = 40;

export default function ClientLogos() {
  const [ref, inView] = useInView(0.1);
  const areaHeight = RINGS[RINGS.length - 1] + 120; // room above outer ring

  return (
    <section style={{ background: '#ffffff', borderTop: '1px solid var(--border)', padding: '100px 0 0', overflow: 'hidden' }}>
      {/* Header */}
      <div ref={ref} className={`reveal ${inView ? 'visible' : ''}`} style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 40px', padding: '0 40px' }}>
        <h2 className="headline" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', color: 'var(--text)', marginBottom: '14px' }}>
          Trusted by industry leaders
        </h2>
        <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.7 }}>
          From global enterprises to fast-scaling teams — organizations rely on CodeRepo to staff smarter and build stronger.
        </p>
      </div>

      {/* Radial sonar */}
      <div style={{ position: 'relative', height: `${areaHeight}px`, width: '100%', maxWidth: '1440px', margin: '0 auto' }}>
        {/* Concentric rings (full circles; center sits just below the bottom edge so we see the top hemisphere) */}
        {RINGS.slice().reverse().map((r, idx) => {
          const i = RINGS.length - 1 - idx; // original index
          const size = r * 2;
          const tint = 0.10 - i * 0.022; // inner rings slightly more saturated
          return (
            <div key={r} style={{
              position: 'absolute',
              left: `${CENTER_X - r}px`,
              bottom: `${BOTTOM_PAD - r}px`,
              width: `${size}px`,
              height: `${size}px`,
              borderRadius: '50%',
              background: `rgba(30,114,184,${Math.max(tint, 0.03)})`,
              border: '1px solid rgba(30,114,184,0.12)',
            }} />
          );
        })}

        {/* Logo badges */}
        {LOGOS.map((lg, i) => {
          const r = RINGS[lg.ring];
          const rad = (lg.angle * Math.PI) / 180;
          const x = CENTER_X + r * Math.cos(rad);
          const y = BOTTOM_PAD + r * Math.sin(rad); // distance up from bottom
          const size = 64;
          const colorParam = lg.color ? `/${lg.color}` : '';
          return (
            <div key={lg.slug} className={`reveal ${inView ? 'visible' : ''} delay-${Math.min(i + 1, 6)}`}
              style={{
                position: 'absolute',
                left: `${x - size / 2}px`,
                bottom: `${y - size / 2}px`,
                width: `${size}px`,
                height: `${size}px`,
                borderRadius: '50%',
                background: '#ffffff',
                boxShadow: '0 6px 20px rgba(27,58,92,0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid rgba(13,5,30,0.05)',
              }}>
              <img
                src={`https://cdn.simpleicons.org/${lg.slug}${colorParam}`}
                alt={lg.slug}
                style={{ width: '28px', height: '28px', objectFit: 'contain' }}
                loading="lazy"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
