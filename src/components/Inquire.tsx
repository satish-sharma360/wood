import { useMemo, useState } from 'react';
import Reveal from './Reveal';
import { THEME as t } from '../theme';
import { PROJECT_TYPES } from '../data';

export default function Inquire() {
  const [budget, setBudget] = useState(40);
  const [projectType, setProjectType] = useState<string>('RESIDENTIAL');

  const budgetLabel = useMemo(() => {
    if (budget >= 98) return '$2M+';
    const val = 50 + (budget / 100) * 1950;
    return val < 1000 ? `$${Math.round(val)}K` : `$${(val / 1000).toFixed(2)}M`;
  }, [budget]);

  return (
    <section id="inquire" className="cs-section" style={{ padding: '160px 40px 60px', borderTop: `1px solid ${t.hairline}`, position: 'relative' }}>
      <div className="cs-mono" style={{ marginBottom: 60 }}><span style={{ color: t.accent }}>(05)</span> — INQUIRE</div>

      <Reveal as="h2" className="cs-serif" style={{ fontSize: 'clamp(80px, 14vw, 260px)', lineHeight: .86, margin: '0 0 80px', letterSpacing: '-.035em' }}>
        Let's build<br />
        something<br />
        <span style={{ fontStyle: 'italic', color: t.accent }}>extraordinary.</span>
      </Reveal>

      <Reveal className="cs-footer-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 80, alignItems: 'start', paddingTop: 60, borderTop: `1px solid ${t.hairline}` }}>
        <div>
          <div className="cs-mono" style={{ color: t.accent, marginBottom: 32 }}>— THE STUDIO</div>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: t.textPrimary, margin: '0 0 40px', maxWidth: 340 }}>
            By appointment only. We accept a maximum of nine full-turnkey commissions per calendar year.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div><div className="cs-mono" style={{ color: t.textMuted }}>STUDIO — DELHI</div><div style={{ marginTop: 6 }}>B-3 / Sundar Nagar, 110003</div></div>
            <div><div className="cs-mono" style={{ color: t.textMuted }}>ATELIER — MILANO</div><div style={{ marginTop: 6 }}>Via Savona 97, 20144</div></div>
            <div><div className="cs-mono" style={{ color: t.textMuted }}>DIRECT</div><div style={{ marginTop: 6 }}><a className="cs-hover-underline" href="mailto:studio@cloudstudio.int">studio@cloudstudio.int</a></div></div>
          </div>
        </div>

        <div>
          <div className="cs-form-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
            <label>
              <div className="cs-mono" style={{ color: t.textMuted, marginBottom: 8 }}>FULL NAME</div>
              <input className="cs-field" placeholder="Isabella Moreau" />
            </label>
            <label>
              <div className="cs-mono" style={{ color: t.textMuted, marginBottom: 8 }}>EMAIL</div>
              <input className="cs-field" placeholder="you@domain.com" type="email" />
            </label>
          </div>

          <div style={{ marginTop: 48 }}>
            <div className="cs-mono" style={{ color: t.textMuted, marginBottom: 20 }}>PROJECT TYPE</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {PROJECT_TYPES.map((pt) => (
                <button key={pt} onClick={() => setProjectType(pt)} data-active={projectType === pt} className="cs-chip cs-mono" style={{ padding: '14px 24px', borderRadius: 999, border: `1px solid ${t.hairlineStrong}`, background: 'transparent' }}>
                  {pt}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 48 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24 }}>
              <div className="cs-mono" style={{ color: t.textMuted }}>BUDGET RANGE (USD)</div>
              <div className="cs-serif" style={{ fontSize: 32, color: t.accent }}>{budgetLabel}</div>
            </div>
            <input type="range" min={0} max={100} value={budget} onChange={(e) => setBudget(Number(e.target.value))} />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14 }}>
              <span className="cs-mono">$50K</span>
              <span className="cs-mono">$500K</span>
              <span className="cs-mono">$2M+</span>
            </div>
          </div>

          <div style={{ marginTop: 48 }}>
            <div className="cs-mono" style={{ color: t.textMuted, marginBottom: 8 }}>TELL US ABOUT THE SPACE</div>
            <textarea className="cs-field" rows={3} placeholder="Location, floor area, existing conditions, timeline…" />
          </div>

          <button className="cs-mono" style={{ marginTop: 60, background: t.accent, color: t.bgBase, border: 0, padding: '24px 40px', borderRadius: 999, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 16 }}>
            SEND INQUIRY
            <span style={{ width: 24, height: 1, background: t.bgBase }} />
            →
          </button>
        </div>
      </Reveal>

      <div className="cs-footer-bottom" style={{ marginTop: 160, paddingTop: 32, borderTop: `1px solid ${t.hairline}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
        <div className="cs-mono" style={{ color: t.textMuted }}>© CLOUD STUDIO // INT. — MMXXVI</div>
        <div style={{ display: 'flex', gap: 32 }}>
          <a href="#" className="cs-hover-underline cs-mono">INSTAGRAM</a>
          <a href="#" className="cs-hover-underline cs-mono">JOURNAL</a>
          <a href="#" className="cs-hover-underline cs-mono">PRESS KIT</a>
        </div>
        <div className="cs-mono" style={{ color: t.textMuted }}>SITE — v.011</div>
      </div>
    </section>
  );
}
