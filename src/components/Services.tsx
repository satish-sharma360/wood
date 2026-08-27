import Reveal from './Reveal';
import { THEME as t } from '../theme';
import { SERVICES } from '../data';

export default function Services() {
  return (
    <section id="services" className="cs-section" style={{ padding: '80px 40px 160px', position: 'relative', borderTop: `1px solid ${t.hairline}` }}>
      <Reveal className="cs-section-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 80 }}>
        <div className="cs-mono"><span style={{ color: t.accent }}>(02)</span> — SERVICES</div>
        <div className="cs-mono">WHAT WE MAKE</div>
      </Reveal>

      <div className="cs-services-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.35fr', gap: 80, alignItems: 'start' }}>
        <div className="cs-services-pin" style={{ position: 'sticky', top: 120 }}>
          <h2 className="cs-serif" style={{ fontSize: 'clamp(48px, 6vw, 96px)', lineHeight: .95, margin: '0 0 40px', letterSpacing: '-.02em' }}>
            Three <span style={{ fontStyle: 'italic', color: t.accent }}>crafts</span>,<br />one atelier.
          </h2>
          <p style={{ maxWidth: 380, color: t.textMuted, fontSize: 15, lineHeight: 1.7 }}>
            Everything is drawn, milled and installed by the same hands. No subcontracted finishes. No off-the-shelf carcasses. No visible fasteners.
          </p>
          <div style={{ marginTop: 60, display: 'flex', gap: 24 }}>
            <div>
              <div className="cs-serif" style={{ fontSize: 56, color: t.accent, lineHeight: 1 }}>14</div>
              <div className="cs-mono" style={{ marginTop: 8 }}>YRS<br />PRACTICE</div>
            </div>
            <div style={{ width: 1, background: t.hairline }} />
            <div>
              <div className="cs-serif" style={{ fontSize: 56, color: t.accent, lineHeight: 1 }}>062</div>
              <div className="cs-mono" style={{ marginTop: 8 }}>TURNKEY<br />PROJECTS</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {SERVICES.map((svc) => (
            <Reveal key={svc.num} as="article" className="cs-svc-card" style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 32, padding: 36, border: `1px solid ${t.hairline}`, background: t.bgSurface, borderRadius: 2, minHeight: 420 }}>
              <div>
                <div className="cs-serif" style={{ fontSize: 80, color: t.accent, lineHeight: 1 }}>{svc.num}</div>
                <div className="cs-mono" style={{ marginTop: 8 }}>{svc.tag}</div>
                <div className="cs-svc-meta" style={{ marginTop: 180 }}>
                  <div className="cs-mono" style={{ color: t.textMuted }}>MATERIALS</div>
                  {svc.materials.map((m) => (<div key={m} style={{ fontSize: 13, marginTop: 6 }}>— {m}</div>))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
                <div style={{ position: 'relative', flex: 1, minHeight: 220, background: t.bgBase, overflow: 'hidden' }}>
                  <img src={svc.imgSrc} alt={svc.slotHint} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
                <div>
                  <h3 className="cs-serif" style={{ fontSize: 38, margin: '0 0 12px', lineHeight: 1.1, letterSpacing: '-.01em' }}>{svc.title}</h3>
                  <p style={{ color: t.textMuted, fontSize: 14, lineHeight: 1.7, margin: 0, maxWidth: 460 }}>{svc.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
