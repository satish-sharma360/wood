# Cloud Studio — Landing Page

Dark, editorial landing page for **Cloud Studio // INT.**, a luxury interior design studio.
React 18 + TypeScript + Vite. No external UI dependencies.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview production build
```

## Theming — change all colors in one place

All colors, fonts and design tokens live in **`src/theme.ts`** as a single `THEME` object.
Edit any value there and the entire page reskins.

```ts
export const THEME = {
  bgBase:      '#0B0C0E',
  bgSurface:   '#121417',
  textPrimary: '#F4F4F0',
  accent:      '#C5A059',
  // ...
};
```

## Structure

```
src/
├── theme.ts              # single source of truth for colors + fonts
├── data.ts               # copy, projects, services, steps, menu items
├── styles.ts             # keyframes, reveal, media queries (derived from theme)
├── hooks/useReveal.ts    # IntersectionObserver-based scroll reveal
├── components/
│   ├── Reveal.tsx        # <Reveal> wrapper for scroll animations
│   ├── TopNav.tsx        # split-dock nav + floating pill
│   ├── Hero.tsx          # cinematic hero + kinetic ticker
│   ├── Manifesto.tsx
│   ├── Services.tsx      # pinned-left / scrolling-right cards
│   ├── Methodology.tsx   # sticky timeline + 4 steps
│   ├── Works.tsx         # masonry + filter chips
│   ├── Press.tsx
│   ├── Inquire.tsx       # form + budget slider
│   └── CurtainMenu.tsx   # full-screen menu overlay
├── CloudStudio.tsx       # composes all sections
├── App.tsx
└── main.tsx
```

## Notes

- Scroll animations use `IntersectionObserver` and CSS transitions — no framer-motion.
- Fonts (Instrument Serif + Space Grotesk) are loaded from Google Fonts.
- Placeholder imagery is served from `picsum.photos`; swap the URLs in `src/data.ts`
  for your final photography.
- Responsive breakpoints at 1024px and 720px.
