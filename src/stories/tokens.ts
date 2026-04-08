/**
 * Senestia Design System — Semantic Color Tokens
 *
 * ┌─────────────────────────────────────────────────────────────┐
 * │  Source: Figma DS-01 · Foundation → Semantic Color          │
 * │  Use these tokens in components instead of raw hex values.   │
 * └─────────────────────────────────────────────────────────────┘
 */

// ─── Gray-Neutral ─────────────────────────────────────────────────────────────

export const grayNeutral = {
  /** Semantic/Gray-Neutral/fg/high — primary text, dark icons */
  fgHigh: '#1B1D22',
  /** Semantic/Gray-Neutral/fg/mid-on-white — label text, helper text, secondary icons */
  fgMid: '#6A6E83',
  /** Semantic/Gray-Neutral/fg/low-on-white — placeholder, disabled text */
  fgLow: '#9A9DAD',

  /** Semantic/Gray-Neutral/bg/white */
  bgWhite: '#FFFFFF',
  /** Semantic/Gray-Neutral/bg/lightgray — counter pill, subtle backgrounds */
  bgLightgray: '#F8F8F9',
  /** Semantic/Gray-Neutral/bg/disabled */
  bgDisabled: '#F3F4F6',

  /** Semantic/Gray-Neutral/border/midgray — default input border */
  borderMidgray: '#CFD1D9',
  /** Semantic/Gray-Neutral/border/light — dividers, card borders */
  borderLight: '#EBECEF',
  /** Disabled border (checkbox, input) */
  borderDisabled: '#E5EAF1',

  /** Gray/300 — icon separators */
  gray300: '#D0D5DD',
  /** Skeleton loading shimmer */
  bgSkeleton: '#EEF0F3',
  /** Strong disabled background (checkbox) */
  bgDisabledStrong: '#EBECEF',
} as const;

// ─── Status ───────────────────────────────────────────────────────────────────

export const status = {
  /** Error / invalid state */
  error: '#DB1439',
  /** Warning */
  warning: '#DB8F02',
  /** Success */
  success: '#15A686',
} as const;

// ─── CI Primary (Senestia brand purple) ───────────────────────────────────────

export const ciPrimary = {
  fgLow:       '#C4B3F6',
  fgHigh:      '#802CEB',
  bgLow:       '#D4C9F6',
  bgMid:       '#802CEB',
  bgHigh:      '#5A1DA9',
  borderMid:   '#996CF3',
  borderHigh:  '#802CEB',
} as const;

// ─── OE Theme (OE brand blue) ─────────────────────────────────────────────────

export const oePrimary = {
  fgLow:       '#5273A1',
  fgHigh:      '#3A5274',
  bgLowest:    '#EFF2F6',  // selected item background in pickers
  bgLow:       '#6E90BF',
  bgMid:       '#5273A1',
  bgHigh:      '#3A5274',
  borderLowest:'#C6D2E3',  // focused item border
  borderLow:   '#9CB3D2',
  borderMid:   '#5273A1',
  /** Primary/300 — supporting/helper text on blue-tinted UI */
  p300:        '#809BBF',
  /** Indigo/300 — "Set to now" link color */
  linkBlue:    '#3C5BD5',
} as const;

// ─── Interactive states ───────────────────────────────────────────────────────

export const interactive = {
  /** Active / focused border */
  activeBorder:   oePrimary.fgLow,   // #5273A1
  /** Hover border */
  hoverBorder:    '#3B82F6',
  /** Focus ring shadow */
  focusRing:      '#D7DFEA',
  /** Invalid border */
  invalidBorder:  status.error,
} as const;

// ─── Padding tokens (PD) ─────────────────────────────────────────────────────

export const padding = {
  'PD-0':  0,
  'PD-1':  1,
  'PD-2':  2,
  'PD-3':  4,
  'PD-4':  6,
  'PD-5':  8,
  'PD-6':  12,
  'PD-7':  16,
  'PD-8':  24,
  'PD-9':  32,
  'PD-10': 40,
  'PD-11': 48,
  'PD-12': 56,
  'PD-13': 64,
  'PD-14': 72,
  'PD-15': 80,
} as const;

// ─── Corner Radius tokens (CR) ───────────────────────────────────────────────

export const radius = {
  'CR-0':  0,
  'CR-1':  2,
  'CR-2':  4,
  'CR-3':  8,
  'CR-4':  12,
  'CR-5':  16,
  'CR-6':  20,
  'CR-7':  24,
  'CR-8':  32,
  'CR-9':  48,
  'CR-10': 100,
} as const;

// ─── Typography ───────────────────────────────────────────────────────────────

export const font = 'Sarabun, sans-serif';
