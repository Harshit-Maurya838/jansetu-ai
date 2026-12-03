/**
 * JanSetu ("people's bridge") look: deep teal for care and trust, marigold for warmth (diyas, rangoli),
 * warm ivory like a paper register. Each pillar has its own colour so workers find their modules by colour.
 * Text on every filled colour below meets WCAG AA (white on teal/leaf/plum/indigo/danger, ink on marigold).
 */
export const colors = {
  primary: '#0e5e5a', // teal: the bridge
  primaryDark: '#0a4542',
  primarySoft: '#e2efed',
  accent: '#e8a33d', // marigold
  accentSoft: '#fcefd9',
  danger: '#c62828',
  dangerSoft: '#fdecea',
  text: '#1f2a28', // ink
  muted: '#5b6663',
  border: '#c9c2b4',
  background: '#fbf7f0', // ivory
  surface: '#ffffff',
  warningBg: '#fcefd9',
  warningText: '#6b4500',
  successBg: '#e2efed',
};

/** Pillar colours (README "Three pillars"). */
export const pillars = {
  child: { fg: '#2e7d4f', bg: '#e4f2e9' }, // leaf: growth
  elderly: { fg: '#8e3b5e', bg: '#f6e6ee' }, // plum: dignity, care
  common: { fg: '#3949ab', bg: '#e8eaf6' }, // indigo: platform
};

export const radius = { sm: 10, md: 16, lg: 24 };

/** Large touch targets and text: low-end phones, outdoor use, limited tech literacy. */
export const MIN_TAP = 56;
