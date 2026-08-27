/**
 * SINGLE SOURCE OF TRUTH FOR ALL COLORS AND FONTS.
 * Edit any value here to reskin the entire page.
 */
export const THEME = {
  bgBase:         '#0B0C0E',
  bgSurface:      '#121417',
  bgSurfaceAlt:   '#0A0B0D',
  textPrimary:    '#F4F4F0',
  textMuted:      '#8C9097',
  accent:         '#C5A059',
  accentGlow:     'rgba(197, 160, 89, 0.08)',
  accentGlowSoft: 'rgba(197, 160, 89, 0.15)',
  hairline:       'rgba(244, 244, 240, 0.08)',
  hairlineStrong: 'rgba(244, 244, 240, 0.15)',
  scrim:          'rgba(11, 12, 14, 0.7)',
  fontSerif:      "'Instrument Serif', 'Times New Roman', serif",
  fontSans:       "'Space Grotesk', system-ui, -apple-system, sans-serif",
} as const;

export type Theme = typeof THEME;
