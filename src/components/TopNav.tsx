import { THEME as t } from '../theme';

interface Props { onOpenMenu: () => void; }

export default function TopNav({ onOpenMenu }: Props) {
  return (
    <>
      <header className="cs-nav" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 80, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '28px 40px', mixBlendMode: 'difference' }}>
        <a href="#top" style={{ display: 'flex', alignItems: 'baseline', gap: 10, color: t.textPrimary }}>
          <span className="cs-mono" style={{ color: t.textPrimary, fontWeight: 500 }}>CLOUD STUDIO</span>
          <span className="cs-mono" style={{ color: t.textMuted }}>// INT.</span>
        </a>
        <div className="cs-nav-avail" style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <span className="cs-mono" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: t.accent, boxShadow: `0 0 12px ${t.accent}` }} />
            AVAILABLE — Q4 2026
          </span>
        </div>
      </header>

      <div className="cs-dock" style={{ position: 'fixed', top: 22, right: 40, zIndex: 90, display: 'flex', alignItems: 'center', gap: 6, padding: 6, borderRadius: 999, background: 'rgba(18,20,23,.55)', backdropFilter: 'blur(20px) saturate(1.4)', WebkitBackdropFilter: 'blur(20px) saturate(1.4)', border: `1px solid ${t.hairline}` }}>
        <button onClick={onOpenMenu} className="cs-mono" style={{ border: 0, background: 'transparent', color: t.textPrimary, padding: '12px 20px', borderRadius: 999, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ display: 'inline-flex', flexDirection: 'column', gap: 3 }}>
            <span style={{ width: 14, height: 1, background: t.textPrimary }} />
            <span style={{ width: 14, height: 1, background: t.textPrimary }} />
          </span>
          MENU <span style={{ color: t.accent }}>[06]</span>
        </button>
        <a href="#inquire" className="cs-cta-slide" style={{ background: t.accent, color: t.bgBase, padding: '12px 22px', borderRadius: 999, height: 40, display: 'inline-flex', alignItems: 'center' }}>
          <span style={{ position: 'relative', display: 'block', height: 16, overflow: 'hidden' }}>
            <span className="cs-cta-slide__inner">
              <span className="cs-mono" style={{ color: t.bgBase, display: 'block', height: 16, lineHeight: '16px' }}>START PROJECT →</span>
              <span className="cs-mono" style={{ color: t.bgBase, display: 'block', height: 16, lineHeight: '16px' }}>LET'S BUILD →</span>
            </span>
          </span>
        </a>
      </div>
    </>
  );
}
