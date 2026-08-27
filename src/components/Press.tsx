import Reveal from './Reveal';
import { THEME as t } from '../theme';
import { PRESS_LOGOS } from '../data';

export default function Press() {
  return (
    <Reveal as="section" className="cs-section" style={{ padding: '160px 40px', borderTop: `1px solid ${t.hairline}` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
        <div className="cs-mono" style={{ color: t.accent, marginBottom: 40 }}>— IN PRESS</div>
        <blockquote className="cs-serif" style={{ fontSize: 'clamp(32px, 4vw, 60px)', lineHeight: 1.25, margin: '0 0 48px', letterSpacing: '-.01em' }}>
          &ldquo;Cloud Studio approaches domestic space with the <span style={{ fontStyle: 'italic', color: t.accent }}>restraint of a gallerist</span> and the discipline of a joinery workshop that has been at it for a hundred years.&rdquo;
        </blockquote>
        <div className="cs-mono">ARCHITECTURAL DIGEST INDIA — 2026</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 60, marginTop: 80, flexWrap: 'wrap', paddingTop: 60, borderTop: `1px solid ${t.hairline}` }}>
          {PRESS_LOGOS.map(n => <span key={n} className="cs-mono">{n}</span>)}
        </div>
      </div>
    </Reveal>
  );
}
