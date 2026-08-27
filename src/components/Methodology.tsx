import Reveal from './Reveal';
import { THEME as t } from '../theme';
import { STEPS } from '../data';

export default function Methodology() {
  return (
    <section id="methodology" className="cs-section" style={{ padding: '160px 40px', borderTop: `1px solid ${t.hairline}`, background: t.bgSurfaceAlt }}>
      <Reveal className="cs-section-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 100 }}>
        <div className="cs-mono"><span style={{ color: t.accent }}>(04)</span> — METHODOLOGY</div>
        <div className="cs-mono">A FOUR-STEP DISCIPLINE</div>
      </Reveal>

      <div className="cs-methodology-grid" style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 80, alignItems: 'start' }}>
        <div className="cs-methodology-pin" style={{ position: 'sticky', top: 140 }}>
          <div className="cs-mono" style={{ marginBottom: 32, color: t.textMuted }}>— PROCESS</div>
          {STEPS.map((s) => (
            <div key={s.num} style={{ display: 'flex', gap: 16, padding: '20px 0', borderTop: `1px solid ${t.hairline}`, alignItems: 'baseline' }}>
              <span className="cs-serif" style={{ fontSize: 36, color: t.accent, lineHeight: 1 }}>{s.num}</span>
              <span className="cs-mono" style={{ color: t.textPrimary }}>{s.short}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 120 }}>
          {STEPS.map((s) => (
            <Reveal key={s.num} className="cs-step" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 24 }}>
                  <span className="cs-serif" style={{ fontSize: 120, color: t.accent, lineHeight: 1, letterSpacing: '-.03em' }}>{s.num}</span>
                  <span className="cs-mono">STEP</span>
                </div>
                <h3 className="cs-serif" style={{ fontSize: 44, lineHeight: 1.1, margin: '0 0 20px', letterSpacing: '-.01em' }}>{s.title}</h3>
                <p style={{ color: t.textMuted, fontSize: 15, lineHeight: 1.8, margin: 0, maxWidth: 440 }}>{s.desc}</p>
                <div style={{ marginTop: 32 }}>
                  {s.deliverables.map((d) => (
                    <div key={d} style={{ display: 'flex', gap: 16, padding: '12px 0', borderBottom: `1px dashed ${t.hairline}`, fontSize: 14 }}>
                      <span className="cs-mono" style={{ color: t.accent }}>→</span>
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ position: 'relative', aspectRatio: '4 / 5', background: t.bgSurface }}>
                <img src={s.imgSrc} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
