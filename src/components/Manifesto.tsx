import Reveal from './Reveal';
import { THEME as t } from '../theme';

export default function Manifesto() {
  return (
    <Reveal as="section" className="cs-section" style={{ padding: '180px 40px', position: 'relative' }}>
      <div className="cs-manifesto" style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: 80, alignItems: 'start' }}>
        <div>
          <div className="cs-mono" style={{ color: t.accent }}>— (00) INDEX</div>
          <div className="cs-mono" style={{ marginTop: 12 }}>A note from the studio</div>
        </div>
        <p className="cs-serif" style={{ fontSize: 'clamp(30px, 3.4vw, 54px)', lineHeight: 1.25, margin: 0, color: t.textPrimary, letterSpacing: '-.01em' }}>
          We design rooms the way <span style={{ fontStyle: 'italic', color: t.textMuted }}>museums</span> hang paintings — with reverence for the surface, the grain, the fall of light. Every panel is milled off-site to a tenth of a millimetre. Every wardrobe is a small piece of joinery <span style={{ fontStyle: 'italic', color: t.accent }}>architecture</span>. Nothing is retail.
        </p>
      </div>
    </Reveal>
  );
}
