import { useMemo, useState } from 'react';
import Reveal from './Reveal';
import { THEME as t } from '../theme';
import { PROJECTS, FILTERS } from '../data';

export default function Works() {
  const [filter, setFilter] = useState<string>('ALL');
  const visible = useMemo(
    () => filter === 'ALL' ? PROJECTS : PROJECTS.filter(p => p.category === filter),
    [filter]
  );

  return (
    <section id="works" className="cs-section" style={{ padding: '160px 40px', borderTop: `1px solid ${t.hairline}` }}>
      <Reveal className="cs-section-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 60, gap: 40, flexWrap: 'wrap' }}>
        <div>
          <div className="cs-mono"><span style={{ color: t.accent }}>(03)</span> — SELECTED WORKS</div>
          <h2 className="cs-serif" style={{ fontSize: 'clamp(56px, 8vw, 128px)', lineHeight: .95, margin: '24px 0 0', letterSpacing: '-.02em' }}>
            A room, <span style={{ fontStyle: 'italic', color: t.textMuted }}>told</span> in <span style={{ fontStyle: 'italic', color: t.accent }}>objects</span>.
          </h2>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)} data-active={filter === f} className="cs-chip cs-mono" style={{ padding: '12px 20px', borderRadius: 999, border: `1px solid ${t.hairlineStrong}`, background: 'transparent', color: t.textPrimary }}>
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 24 }}>
        {visible.map((p) => (
          <Reveal key={p.id} as="a" href="#" className="cs-proj-card cs-project" style={{ gridColumn: `span ${p.span}` }}>
            <div style={{ position: 'relative', background: t.bgSurface, aspectRatio: p.aspect, overflow: 'hidden', marginBottom: 20 }}>
              <img src={p.imgSrc} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              <div style={{ position: 'absolute', top: 16, left: 16, padding: '6px 12px', background: t.scrim, backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', borderRadius: 999 }}>
                <span className="cs-mono">{p.category}</span>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16 }}>
              <div>
                <div className="cs-mono" style={{ color: t.textMuted }}>{p.year} · {p.location}</div>
                <h3 className="cs-proj-title cs-serif" style={{ fontSize: 32, lineHeight: 1.1, margin: '8px 0 0', letterSpacing: '-.01em' }}>{p.title}</h3>
              </div>
              <span className="cs-mono" style={{ color: t.accent, whiteSpace: 'nowrap' }}>VIEW →</span>
            </div>
          </Reveal>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 80 }}>
        <a href="#" className="cs-hover-underline cs-mono" style={{ padding: '20px 40px', border: `1px solid ${t.hairlineStrong}`, borderRadius: 999 }}>VIEW COMPLETE ARCHIVE — 062 PROJECTS</a>
      </div>
    </section>
  );
}
