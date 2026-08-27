import { THEME as t } from '../theme';
import { TICKER_PHRASES } from '../data';

export default function Hero() {
  return (
    <section id="top" className="cs-hero" style={{ position: 'relative', minHeight: '100vh', padding: '140px 40px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <img src="https://picsum.photos/seed/cloudstudio-hero/1800/1200" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, rgba(11,12,14,.55) 0%, rgba(11,12,14,.35) 40%, ${t.bgBase} 100%)` }} />
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 70% 30%, ${t.accentGlowSoft}, transparent 55%)` }} />
      </div>

      <div className="cs-hero-top" style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', paddingTop: 60 }}>
        <div className="cs-mono cs-fadeUp" style={{ maxWidth: 220 }}>FOUNDED 2011 —<br />NEW DELHI / MILANO</div>
        <div className="cs-mono cs-fadeUp" style={{ maxWidth: 220, textAlign: 'right', animationDelay: '.15s' }}>ISSUE 011 —<br />ARCHITECTURAL<br />SPATIAL DESIGN</div>
      </div>

      <div style={{ position: 'relative', zIndex: 2, padding: '60px 0' }}>
        <div className="cs-mono cs-fadeUp" style={{ marginBottom: 32, animationDelay: '.3s' }}>— The Interior, Reconsidered</div>
        <h1 className="cs-serif cs-fadeUp" style={{ fontSize: 'clamp(72px, 13vw, 220px)', lineHeight: .92, margin: 0, letterSpacing: '-.03em', animationDelay: '.45s' }}>
          Monoliths for<br />
          <span style={{ fontStyle: 'italic', color: t.accent }}>quiet</span> living.
        </h1>
        <div className="cs-fadeUp cs-hero-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 60, gap: 60, animationDelay: '.7s' }}>
          <p style={{ maxWidth: 420, fontSize: 16, lineHeight: 1.6, color: t.textPrimary, margin: 0 }}>
            A studio for architectural wall paneling, bespoke wardrobe systems and turnkey spatial execution. We work in low light, warm timber, and long silences.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span className="cs-mono">SCROLL</span>
            <span style={{ width: 60, height: 1, background: t.accent }} />
            <span className="cs-mono" style={{ color: t.accent }}>01 / 05</span>
          </div>
        </div>
      </div>

      <div className="cs-ticker" style={{ position: 'relative', zIndex: 2, overflow: 'hidden', borderTop: `1px solid ${t.hairline}`, borderBottom: `1px solid ${t.hairline}`, padding: '22px 0', margin: '0 -40px' }}>
        <div style={{ display: 'flex', gap: 60, whiteSpace: 'nowrap', animation: 'cs-ticker 40s linear infinite', width: 'max-content' }}>
          {[...TICKER_PHRASES, ...TICKER_PHRASES].map((p, i) => (
            <span key={i} className="cs-serif" style={{ fontSize: 38, color: t.textPrimary, display: 'inline-flex', alignItems: 'center', gap: 60 }}>
              {p}
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: t.accent, display: 'inline-block' }} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
