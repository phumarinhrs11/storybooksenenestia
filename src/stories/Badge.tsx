import React from 'react';
import { X } from 'lucide-react';

// ─── Design System Font ──────────────────────────────────────────────────────
const font = 'Sarabun, sans-serif';

// ─── Types ───────────────────────────────────────────────────────────────────

export type BadgeColor =
  | 'Gray'
  | 'Primary'
  | 'Error'
  | 'Warning'
  | 'Success'
  | 'Blue light'
  | 'Blue'
  | 'Indigo'
  | 'Purple'
  | 'Pink'
  | 'Orange'
  | 'Gray blue';

export type BadgeSize = 'sm' | 'md' | 'lg';

export type BadgeType = 'Idle' | 'Status Dot' | 'Closable' | 'Pill color';

export interface BadgeProps {
  /** Badge label text */
  label?: string;
  /** Color variant */
  color?: BadgeColor;
  /** Size variant */
  size?: BadgeSize;
  /** Type / style variant */
  type?: BadgeType;
  /** Icon to render inside Pill color type (Lucide icon component) */
  icon?: React.ElementType;
  /** Called when close button is clicked (Closable type) */
  onClose?: () => void;
}

// ─── Color Tokens ────────────────────────────────────────────────────────────

const COLOR_TOKENS: Record<
  BadgeColor,
  { bg: string; border: string; text: string; dot: string }
> = {
  Gray:       { bg: '#f9fafb', border: '#eaecf0', text: '#06080b', dot: '#667085' },
  Primary:    { bg: '#f4f6f9', border: '#e6ebf2', text: '#1e2b3b', dot: '#6c8fbe' },
  Error:      { bg: '#fef0ef', border: '#fbd2d0', text: '#cc1a11', dot: '#f04438' },
  Warning:    { bg: '#fff9ee', border: '#ffedcc', text: '#db8f02', dot: '#f79009' },
  Success:    { bg: '#f0fdfa', border: '#d2f9f1', text: '#15a686', dot: '#12b76a' },
  'Blue light': { bg: '#f0f9ff', border: '#b9e6fe', text: '#026aa2', dot: '#0ba5ec' },
  Blue:       { bg: '#eff8ff', border: '#b2ddff', text: '#175cd3', dot: '#2e90fa' },
  Indigo:     { bg: '#eef4ff', border: '#c7d7fe', text: '#3538cd', dot: '#6172f3' },
  Purple:     { bg: '#f4f3ff', border: '#d9d6fe', text: '#5925dc', dot: '#7a5af8' },
  Pink:       { bg: '#fef6fb', border: '#fce7f6', text: '#c11574', dot: '#ee46bc' },
  Orange:     { bg: '#fef6ee', border: '#ffd6ae', text: '#b93815', dot: '#ef6820' },
  'Gray blue':{ bg: '#f8f9fc', border: '#d5d9eb', text: '#363f72', dot: '#717bbc' },
};

// ─── Size Tokens ─────────────────────────────────────────────────────────────

const SIZE_TOKENS: Record<
  BadgeSize,
  {
    paddingX: number;
    paddingY: number;
    paddingXClose: { left: number; right: number };
    paddingXDot: { left: number; right: number };
    paddingPill: number;
    fontSize: number;
    lineHeight: number;
    dotSize: number;
    iconSize: number;
    closeSize: number;
  }
> = {
  sm: {
    paddingX: 8, paddingY: 2,
    paddingXClose: { left: 8, right: 4 },
    paddingXDot: { left: 6, right: 8 },
    paddingPill: 5,
    fontSize: 12, lineHeight: 18,
    dotSize: 6, iconSize: 12, closeSize: 12,
  },
  md: {
    paddingX: 8, paddingY: 2,
    paddingXClose: { left: 8, right: 4 },
    paddingXDot: { left: 6, right: 8 },
    paddingPill: 6,
    fontSize: 14, lineHeight: 20,
    dotSize: 6, iconSize: 14, closeSize: 14,
  },
  lg: {
    paddingX: 12, paddingY: 4,
    paddingXClose: { left: 12, right: 6 },
    paddingXDot: { left: 8, right: 12 },
    paddingPill: 8,
    fontSize: 14, lineHeight: 20,
    dotSize: 8, iconSize: 16, closeSize: 16,
  },
};

// ─── Component ───────────────────────────────────────────────────────────────

export const Badge: React.FC<BadgeProps> = ({
  label = 'Label',
  color = 'Gray',
  size = 'sm',
  type = 'Idle',
  icon: IconComponent,
  onClose,
}) => {
  const c = COLOR_TOKENS[color];
  const s = SIZE_TOKENS[size];

  // ── Shared wrapper style ──────────────────────────────────────────────────
  const baseWrapper: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: c.bg,
    border: `1px solid ${c.border}`,
    borderRadius: 16,
    boxSizing: 'border-box',
    width: 'fit-content',
    fontFamily: font,
  };

  // ── Text style ────────────────────────────────────────────────────────────
  const textStyle: React.CSSProperties = {
    fontSize: s.fontSize,
    lineHeight: `${s.lineHeight}px`,
    fontWeight: 500,
    color: c.text,
    whiteSpace: 'nowrap',
    fontFamily: font,
    margin: 0,
  };

  // ── Idle ─────────────────────────────────────────────────────────────────
  if (type === 'Idle') {
    return (
      <span
        style={{
          ...baseWrapper,
          padding: `${s.paddingY}px ${s.paddingX}px`,
        }}
      >
        <span style={textStyle}>{label}</span>
      </span>
    );
  }

  // ── Status Dot ────────────────────────────────────────────────────────────
  if (type === 'Status Dot') {
    return (
      <span
        style={{
          ...baseWrapper,
          gap: 4,
          paddingTop: s.paddingY,
          paddingBottom: s.paddingY,
          paddingLeft: s.paddingXDot.left,
          paddingRight: s.paddingXDot.right,
        }}
      >
        {/* Dot */}
        <span
          style={{
            display: 'inline-block',
            width: s.dotSize,
            height: s.dotSize,
            borderRadius: '50%',
            backgroundColor: c.dot,
            flexShrink: 0,
          }}
        />
        <span style={textStyle}>{label}</span>
      </span>
    );
  }

  // ── Closable ──────────────────────────────────────────────────────────────
  if (type === 'Closable') {
    return (
      <span
        style={{
          ...baseWrapper,
          gap: 2,
          paddingTop: s.paddingY,
          paddingBottom: s.paddingY,
          paddingLeft: s.paddingXClose.left,
          paddingRight: s.paddingXClose.right,
        }}
      >
        <span style={textStyle}>{label}</span>
        <button
          onClick={onClose}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'none',
            border: 'none',
            padding: 2,
            borderRadius: 3,
            cursor: 'pointer',
            color: c.text,
            flexShrink: 0,
            lineHeight: 1,
          }}
          aria-label="Remove"
        >
          <X size={s.closeSize} strokeWidth={2.5} />
        </button>
      </span>
    );
  }

  // ── Pill color (icon only) ────────────────────────────────────────────────
  if (type === 'Pill color') {
    const PillIcon = IconComponent;
    return (
      <span
        style={{
          ...baseWrapper,
          padding: s.paddingPill,
        }}
      >
        {PillIcon ? (
          <PillIcon size={s.iconSize} color={c.dot} strokeWidth={2} />
        ) : (
          // Default: colored circle dot
          <span
            style={{
              display: 'inline-block',
              width: s.iconSize,
              height: s.iconSize,
              borderRadius: '50%',
              backgroundColor: c.dot,
            }}
          />
        )}
      </span>
    );
  }

  return null;
};
