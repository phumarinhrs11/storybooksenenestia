import React from 'react';
import { Info, AlignLeft, Bold } from 'lucide-react';
import { grayNeutral, status, interactive, font, radius } from './tokens';

// ─── Types ───────────────────────────────────────────────────────────────────

export type TextAreaState =
  | 'Idle'
  | 'Active'
  | 'Filled'
  | 'Invalid'
  | 'Disabled'
  | 'Skeleton';

export type TextAreaSize = 'sm' | 'md' | 'lg';

export interface TextAreaProps {
  /** Label text displayed above the textarea */
  label: string;
  /** Remark text next to label e.g. "(optional)" */
  labelRemark?: string;
  /** Placeholder text inside the textarea */
  placeholder?: string;
  /** Current text value (renders as filled text) */
  value?: string;
  /** Helper text below the textarea (hidden when invalid) */
  helperText?: string;
  /** Error message shown when state is Invalid */
  errorText?: string;
  /** Visual state from Figma */
  state?: TextAreaState;
  /** Size variant */
  size?: TextAreaSize;
  /** Show action bar at bottom (counter + icon buttons) */
  showActionBar?: boolean;
  /** Show character counter in action bar */
  showCounter?: boolean;
  /** Current character count */
  currentCount?: number;
  /** Maximum character count */
  maxCount?: number;
  /** Show CTA icon buttons in action bar */
  showActionIcons?: boolean;
}

// ─── Design tokens ────────────────────────────────────────────────────────────

const sizeTokens = {
  sm: {
    labelFontSize: 12,   labelLineHeight: 18,
    textareaFontSize: 14, textareaLineHeight: 20,
    helperFontSize: 12,  helperLineHeight: 18,
    textareaMinHeight: 80,
    padding: 8,
    borderRadius: radius['CR-5'],   // 16px
    labelGap: 4,
    helperGap: 4,
    labelIconSize: 12,
    counterFontSize: 12, counterLineHeight: 18,
    actionIconSize: 14,
    actionBarPaddingY: 6,
    skeletonLabelH: 18,  skeletonTextareaH: 80,
  },
  md: {
    labelFontSize: 14,   labelLineHeight: 20,
    textareaFontSize: 16, textareaLineHeight: 24,
    helperFontSize: 14,  helperLineHeight: 20,
    textareaMinHeight: 120,
    padding: 12,
    borderRadius: radius['CR-6'],   // 20px
    labelGap: 6,
    helperGap: 4,
    labelIconSize: 14,
    counterFontSize: 14, counterLineHeight: 20,
    actionIconSize: 16,
    actionBarPaddingY: 8,
    skeletonLabelH: 20,  skeletonTextareaH: 120,
  },
  lg: {
    labelFontSize: 16,   labelLineHeight: 24,
    textareaFontSize: 16, textareaLineHeight: 24,
    helperFontSize: 14,  helperLineHeight: 20,
    textareaMinHeight: 160,
    padding: 16,
    borderRadius: radius['CR-6'],   // 20px
    labelGap: 8,
    helperGap: 6,
    labelIconSize: 16,
    counterFontSize: 14, counterLineHeight: 20,
    actionIconSize: 16,
    actionBarPaddingY: 8,
    skeletonLabelH: 24,  skeletonTextareaH: 160,
  },
} as const;

// ─── State helpers ────────────────────────────────────────────────────────────

const focusRingStyle = `0 0 0 2px ${interactive.focusRing}`;

const getStateFlags = (state: TextAreaState | undefined) => {
  const s = state ?? 'Idle';
  return {
    isInvalid:  s === 'Invalid',
    isActive:   s === 'Active',
    isFilled:   s === 'Filled',
    isDisabled: s === 'Disabled',
    isSkeleton: s === 'Skeleton',
  };
};

// ─── Component ───────────────────────────────────────────────────────────────

export const TextArea = ({
  label,
  labelRemark,
  placeholder = 'Placeholder',
  value,
  helperText,
  errorText,
  state = 'Idle',
  size = 'md',
  showActionBar = false,
  showCounter = false,
  currentCount = 0,
  maxCount = 200,
  showActionIcons = false,
}: TextAreaProps) => {
  const { isInvalid, isActive, isDisabled, isSkeleton } = getStateFlags(state);
  const t = sizeTokens[size];

  // ── Colors ────────────────────────────────────────────────────────────────
  const borderColor = isInvalid
    ? interactive.invalidBorder              // #DB1439
    : isActive
      ? interactive.activeBorder             // #5273A1
      : grayNeutral.borderLight;             // #EBECEF (textarea idle)

  const background = isDisabled
    ? grayNeutral.bgDisabled                 // #F3F4F6
    : grayNeutral.bgWhite;                  // #FFFFFF

  const labelColor   = isDisabled ? grayNeutral.fgLow : grayNeutral.fgMid;
  const valueColor   = isDisabled ? grayNeutral.fgLow : grayNeutral.fgHigh;
  const helperColor  = isInvalid  ? status.error       : grayNeutral.fgMid;

  // ── Skeleton ──────────────────────────────────────────────────────────────
  if (isSkeleton) {
    return (
      <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: t.labelGap }}>
        <div style={{ height: t.skeletonLabelH, background: grayNeutral.bgSkeleton, borderRadius: 6 }} />
        <div style={{ height: t.skeletonTextareaH, background: grayNeutral.bgSkeleton, border: `1px solid ${grayNeutral.bgSkeleton}`, borderRadius: t.borderRadius }} />
      </div>
    );
  }

  // ── Shared font ───────────────────────────────────────────────────────────
  const baseFont: React.CSSProperties = { fontFamily: font, fontWeight: 500 };

  // ── Helper / error text ───────────────────────────────────────────────────
  const showText = isInvalid ? errorText : helperText;

  return (
    <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: t.helperGap }}>

      {/* ── Label + textarea block ───────────────────────────────────────── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: t.labelGap, width: '100%' }}>

        {/* Label row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, width: '100%' }}>
          <div style={{
            display: 'flex',
            flex: '1 0 0',
            alignItems: 'center',
            gap: t.labelIconSize <= 12 ? 4 : 6,
            minWidth: 0,
          }}>
            <span style={{
              ...baseFont,
              fontSize: t.labelFontSize,
              lineHeight: `${t.labelLineHeight}px`,
              color: labelColor,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}>
              {label}
            </span>
            <Info
              size={t.labelIconSize}
              color={labelColor}
              strokeWidth={1.8}
              style={{ flexShrink: 0 }}
            />
          </div>
          {labelRemark && (
            <span style={{
              ...baseFont,
              fontSize: t.labelFontSize,
              lineHeight: `${t.labelLineHeight}px`,
              color: labelColor,
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}>
              {labelRemark}
            </span>
          )}
        </div>

        {/* Textarea container */}
        <div style={{
          width: '100%',
          background,
          border: `1px solid ${borderColor}`,
          borderRadius: t.borderRadius,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: isActive ? focusRingStyle : 'none',
          opacity: isDisabled ? 0.7 : 1,
          boxSizing: 'border-box',
        }}>
          {/* Text body */}
          <div style={{
            minHeight: t.textareaMinHeight,
            padding: t.padding,
            display: 'flex',
            alignItems: 'flex-start',
            flex: 1,
          }}>
            <span style={{
              ...baseFont,
              fontSize: t.textareaFontSize,
              lineHeight: `${t.textareaLineHeight}px`,
              color: value ? valueColor : grayNeutral.fgLow,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              display: 'block',
              width: '100%',
            }}>
              {value || placeholder}
            </span>
          </div>

          {/* Action bar */}
          {showActionBar && (
            <div style={{
              borderTop: `1px solid ${grayNeutral.borderLight}`,
              padding: `${t.actionBarPaddingY}px ${t.padding}px`,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: 'transparent',
            }}>
              {/* Counter */}
              {showCounter && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  background: grayNeutral.bgLightgray,
                  borderRadius: 4,
                  padding: '1px 6px',
                }}>
                  <span style={{
                    ...baseFont,
                    fontSize: t.counterFontSize,
                    lineHeight: `${t.counterLineHeight}px`,
                    color: grayNeutral.fgHigh,
                  }}>
                    {currentCount}
                  </span>
                  <span style={{
                    ...baseFont,
                    fontSize: t.counterFontSize,
                    lineHeight: `${t.counterLineHeight}px`,
                    color: grayNeutral.fgMid,
                  }}>
                    /{maxCount}
                  </span>
                </div>
              )}

              {/* Spacer */}
              <div style={{ flex: 1 }} />

              {/* Action icon buttons */}
              {showActionIcons && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Bold
                    size={t.actionIconSize}
                    color={grayNeutral.fgMid}
                    strokeWidth={1.8}
                    style={{ cursor: 'default' }}
                  />
                  <AlignLeft
                    size={t.actionIconSize}
                    color={grayNeutral.fgMid}
                    strokeWidth={1.8}
                    style={{ cursor: 'default' }}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Helper / error text ──────────────────────────────────────────── */}
      {showText && (
        <p style={{
          ...baseFont,
          margin: 0,
          fontSize: t.helperFontSize,
          lineHeight: `${t.helperLineHeight}px`,
          color: helperColor,
          width: '100%',
        }}>
          {showText}
        </p>
      )}
    </div>
  );
};
