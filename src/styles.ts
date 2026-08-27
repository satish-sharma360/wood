import { THEME, type Theme } from './theme';

export const GLOBAL_CSS = (t: Theme) => `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Space+Grotesk:wght@300;400;500;600&display=swap');
html, body, #root { margin: 0; padding: 0; }
.cs-root, .cs-root * { box-sizing: border-box; }
.cs-root { background: ${t.bgBase}; color: ${t.textPrimary}; font-family: ${t.fontSans}; font-weight: 300; -webkit-font-smoothing: antialiased; overflow-x: hidden; min-height: 100vh; position: relative; }
.cs-root a { color: inherit; text-decoration: none; }
.cs-root a:hover { color: ${t.accent}; }
.cs-root ::selection { background: ${t.accent}; color: ${t.bgBase}; }
.cs-serif { font-family: ${t.fontSerif}; font-weight: 400; letter-spacing: -.01em; }
.cs-mono  { font-family: ${t.fontSans}; text-transform: uppercase; letter-spacing: .18em; font-size: 11px; color: ${t.textMuted}; font-weight: 400; }

@keyframes cs-ticker    { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes cs-spotlight { 0%,100% { opacity: .55; } 50% { opacity: .9; } }
@keyframes cs-fadeUp    { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
@keyframes cs-curtainIn { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0 0 0 0); } }

.cs-fadeUp { animation: cs-fadeUp 1.1s cubic-bezier(.16,1,.3,1) both; }

.cs-reveal { opacity: 0; transform: translateY(48px); transition: opacity 1.1s cubic-bezier(.16,1,.3,1), transform 1.1s cubic-bezier(.16,1,.3,1); will-change: opacity, transform; }
.cs-reveal[data-variant="left"]  { transform: translateX(-48px); }
.cs-reveal[data-variant="right"] { transform: translateX(48px); }
.cs-reveal[data-variant="scale"] { transform: scale(.94); }
.cs-reveal.is-in { opacity: 1; transform: none; }
.cs-reveal[data-delay="1"].is-in { transition-delay: .08s; }
.cs-reveal[data-delay="2"].is-in { transition-delay: .16s; }
.cs-reveal[data-delay="3"].is-in { transition-delay: .24s; }
.cs-reveal[data-delay="4"].is-in { transition-delay: .32s; }

.cs-hover-underline { position: relative; }
.cs-hover-underline::after { content: ''; position: absolute; left: 0; right: 0; bottom: -4px; height: 1px; background: currentColor; transform: scaleX(0); transform-origin: right; transition: transform .5s cubic-bezier(.7,0,.2,1); }
.cs-hover-underline:hover::after { transform: scaleX(1); transform-origin: left; }

.cs-cta-slide { position: relative; overflow: hidden; }
.cs-cta-slide__inner { display: block; transition: transform .55s cubic-bezier(.7,0,.2,1); }
.cs-cta-slide:hover .cs-cta-slide__inner { transform: translateY(-50%); }

.cs-menu-link { position: relative; display: flex; align-items: baseline; gap: 24px; padding: 14px 0; color: ${t.textPrimary}; border-top: 1px solid ${t.hairline}; transition: padding-left .5s cubic-bezier(.7,0,.2,1), color .3s; cursor: pointer; }
.cs-menu-link:hover { padding-left: 28px; color: ${t.accent}; }
.cs-menu-link:last-child { border-bottom: 1px solid ${t.hairline}; }

.cs-chip { transition: color .3s, border-color .3s, background .3s; cursor: pointer; font-family: inherit; }
.cs-chip:hover, .cs-chip[data-active="true"] { color: ${t.bgBase}; background: ${t.accent}; border-color: ${t.accent}; }

.cs-field { border: 0; border-bottom: 1px solid ${t.hairlineStrong}; background: transparent; padding: 20px 0; width: 100%; color: ${t.textPrimary}; font-size: 18px; transition: border-color .4s; font-family: inherit; }
.cs-field:focus { outline: none; border-color: ${t.accent}; }
.cs-field::placeholder { color: ${t.textMuted}; }

.cs-root input[type=range] { -webkit-appearance: none; appearance: none; width: 100%; height: 1px; background: ${t.hairlineStrong}; }
.cs-root input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 14px; height: 14px; border-radius: 50%; background: ${t.accent}; cursor: grab; box-shadow: 0 0 0 6px ${t.accentGlow}; }
.cs-root input[type=range]::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: ${t.accent}; border: none; cursor: grab; box-shadow: 0 0 0 6px ${t.accentGlow}; }

.cs-proj-card { transition: transform .8s cubic-bezier(.16,1,.3,1); display: block; }
.cs-proj-card:hover { transform: translateY(-8px); }
.cs-proj-card:hover .cs-proj-title { color: ${t.accent}; }
.cs-proj-title { transition: color .4s; }

.cs-glow { position: absolute; border-radius: 50%; filter: blur(120px); pointer-events: none; background: ${t.accentGlowSoft}; animation: cs-spotlight 8s ease-in-out infinite; }

@media (max-width: 1024px) {
  .cs-services-grid, .cs-methodology-grid, .cs-footer-grid, .cs-manifesto { grid-template-columns: 1fr !important; gap: 48px !important; }
  .cs-services-pin, .cs-methodology-pin { position: static !important; }
  .cs-methodology-pin { display: flex; gap: 12px; overflow-x: auto; padding-bottom: 12px; }
  .cs-step { grid-template-columns: 1fr !important; gap: 32px !important; }
  .cs-curtain { grid-template-columns: 1fr !important; }
  .cs-curtain-preview { display: none !important; }
  .cs-nav { padding: 20px 24px !important; }
  .cs-dock { right: 24px !important; }
  .cs-section { padding-left: 24px !important; padding-right: 24px !important; }
  .cs-ticker { margin-left: -24px !important; margin-right: -24px !important; }
  .cs-hero { padding: 120px 24px 40px !important; }
}
@media (max-width: 720px) {
  .cs-svc-card { grid-template-columns: 1fr !important; padding: 24px !important; min-height: 0 !important; }
  .cs-svc-meta { margin-top: 40px !important; }
  .cs-form-2 { grid-template-columns: 1fr !important; gap: 24px !important; }
  .cs-project { grid-column: span 12 !important; }
  .cs-nav-avail { display: none !important; }
  .cs-hero-top { flex-direction: column; gap: 20px; }
  .cs-hero-top > div:last-child { text-align: left !important; }
  .cs-hero-bottom { flex-direction: column; align-items: flex-start !important; gap: 32px; }
  .cs-footer-bottom { flex-direction: column; align-items: flex-start !important; }
  .cs-menu-nav { padding: 100px 24px 40px !important; }
  .cs-section-head { flex-direction: column; align-items: flex-start !important; gap: 24px; }
}
`;

export function useGlobalStyles(t: Theme = THEME) {
  if (typeof document === 'undefined') return;
  const id = 'cs-global-css';
  if (document.getElementById(id)) return;
  const el = document.createElement('style');
  el.id = id;
  el.textContent = GLOBAL_CSS(t);
  document.head.appendChild(el);
}
