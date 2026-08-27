import { useState } from 'react';
import { THEME as t } from '../theme';
import { MENU_ITEMS } from '../data';

interface Props { open: boolean; onClose: () => void; }

export default function CurtainMenu({ open, onClose }: Props) {
  const [hover, setHover] = useState(0);
  if (!open) return null;
  const active = MENU_ITEMS[hover] || MENU_ITEMS[0];

  return (
    <div className="cs-curtain" style={{ position: 'fixed', inset: 0, zIndex: 100, background: t.bgBase, animation: 'cs-curtainIn .8s cubic-bezier(.7,0,.2,1) both', display: 'grid', gridTemplateColumns: '1.1fr 1fr' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '28px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 2, borderBottom: `1px solid ${t.hairline}` }}>
        <span className="cs-mono">CLOUD STUDIO // INT.</span>
        <button onClick={onClose} className="cs-mono" style={{ background: 'transparent', border: `1px solid ${t.hairlineStrong}`, color: t.textPrimary, padding: '12px 22px', borderRadius: 999, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 12 }}>
          CLOSE
          <span style={{ position: 'relative', width: 14, height: 14, display: 'inline-block' }}>
            <span style={{ position: 'absolute', top: 6, left: 0, width: 14, height: 1, background: t.textPrimary, transform: 'rotate(45deg)' }} />
            <span style={{ position: 'absolute', top: 6, left: 0, width: 14, height: 1, background: t.textPrimary, transform: 'rotate(-45deg)' }} />
          </span>
        </button>
      </div>

      <nav className="cs-menu-nav" style={{ padding: '120px 60px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div className="cs-mono" style={{ color: t.textMuted, marginBottom: 32 }}>— NAVIGATE</div>
          {MENU_ITEMS.map((m, i) => (
            <div key={m.num} className="cs-menu-link" onMouseEnter={() => setHover(i)} onClick={onClose}>
              <span className="cs-mono" style={{ color: t.accent, minWidth: 40 }}>{m.num}</span>
              <span className="cs-serif" style={{ fontSize: 'clamp(40px, 5.5vw, 84px)', lineHeight: 1, letterSpacing: '-.015em' }}>{m.label}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 60, paddingTop: 32, borderTop: `1px solid ${t.hairline}` }}>
          <div><div className="cs-mono" style={{ color: t.textMuted }}>DELHI</div><div className="cs-mono" style={{ marginTop: 6 }}>+91 11 4001 0011</div></div>
          <div><div className="cs-mono" style={{ color: t.textMuted }}>MILANO</div><div className="cs-mono" style={{ marginTop: 6 }}>+39 02 4949 0011</div></div>
          <div><div className="cs-mono" style={{ color: t.textMuted }}>EMAIL</div><div className="cs-mono" style={{ marginTop: 6 }}>STUDIO@CLOUDSTUDIO.INT</div></div>
        </div>
      </nav>

      <div className="cs-curtain-preview" style={{ position: 'relative', background: t.bgSurface, overflow: 'hidden' }}>
        <img key={active.src} src={active.src} alt={active.hint} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, rgba(11,12,14,.2) 0%, ${t.scrim} 100%)`, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 60, left: 60, right: 60, zIndex: 2, pointerEvents: 'none' }}>
          <div className="cs-mono" style={{ color: t.accent, marginBottom: 16 }}>— NOW SHOWING</div>
          <div className="cs-serif" style={{ fontSize: 48, lineHeight: 1.1, letterSpacing: '-.01em' }}>{active.label}</div>
          <div className="cs-mono" style={{ color: t.textMuted, marginTop: 16 }}>{active.num} — {active.hint}</div>
        </div>
      </div>
    </div>
  );
}
