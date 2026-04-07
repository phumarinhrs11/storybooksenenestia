import React from 'react';
import { Circle, Info, XCircle, Search, Eye } from 'lucide-react';
import { grayNeutral, status, interactive, font } from './tokens';

// ─── Types ───────────────────────────────────────────────────────────────────

export type InputFieldState =
  | 'Idle'
  | 'Idle hover'
  | 'Active'
  | 'Idle invalid'
  | 'Idle invalid hover'
  | 'Idle invalid active'
  | 'Filled'
  | 'Filled hover'
  | 'Filled active'
  | 'Filled invalid'
  | 'Filled invalid hover'
  | 'Filled invalid active'
  | 'Disable'
  | 'Keyboard focus'
  | 'Skeleton';

export type InputFieldSize = 'sm' | 'md' | 'lg';

export type InputFieldTrailingIcon = 'clear' | 'password' | 'search';

export type InputFieldCounter = {
  value: number;
  max: number;
};

export interface InputFieldProps {
  /** Label text displayed above the input */
  label: string;
  /** Show required asterisk (*) */
  required?: boolean;
  /** Remark text next to label e.g. "(optional)" */
  labelRemark?: string;
  /** Placeholder text */
  placeholder?: string;
  /** Current value */
  value?: string;
  /** Called when value changes */
  onChange?: (value: string) => void;
  /** Helper text below the input (hidden when invalid) */
  helperText?: string;
  /** Error message below the input (shown when invalid state) */
  errorText?: string;
  /** Visual state from Figma */
  state?: InputFieldState;
  /** Input size — affects height, font, and padding */
  size?: InputFieldSize;
  /** Leading dropdown prefix text */
  leadingDropdownText?: string;
  /**
   * Leading icon inside the input (left side).
   * - `true` → default Circle icon
   * - `React.ElementType` → custom Lucide icon
   * - `false/undefined` → no icon
   */
  leadingIcon?: React.ElementType | boolean;
  /** Counter pill e.g. `{ value: 0, max: 20 }` */
  counter?: InputFieldCounter;
  /** Unit text inside the input */
  unit?: string;
  /** Single trailing icon */
  trailingIcon?: InputFieldTrailingIcon;
  /** Multiple trailing icons (overrides trailingIcon) */
  trailingIcons?: InputFieldTrailingIcon[];
  /** Show separator between trailing icons */
  trailingIconSeparator?: boolean;
}

// ─── Design tokens (from Figma) ──────────────────────────────────────────────

/**
 * Size tokens — matched to Figma nodes:
 *   sm (Sm-32):  label C5 12/18  · input C4 14/20  · helper C5 12/18
 *   md (Md-40):  label C4 14/20  · input C3 16/24  · helper C4 14/20
 *   lg (Lg-48):  label C3 16/24  · input C3 16/24  · helper C4 14/20
 *
 * Spacing (per Figma sm node — gap-4 between all elements):
 *   labelGap  = gap between label row and input box
 *   helperGap = gap between input box and helper/error text
 */
const sizeTokens = {
  sm: {
    inputHeight: 32,
    labelFontSize: 12, labelLineHeight: 18,
    inputFontSize: 14, inputLineHeight: 20,
    helperFontSize: 12, helperLineHeight: 18,
    paddingX: 12,
    iconSize: 16,
    labelIconSize: 12,
    labelGap: 4,    // label row → input
    helperGap: 4,   // input → helper text
    leadingPl: 8, leadingPr: 4, leadingPy: 6,
    chevronSize: 14,
    counterPadding: '1px 4px',
    counterRadius: 4,
    counterFontSize: 12, counterLineHeight: 18,
    skeletonLabelH: 18, skeletonInputH: 32,
  },
  md: {
    inputHeight: 40,
    labelFontSize: 14, labelLineHeight: 20,
    inputFontSize: 16, inputLineHeight: 24,
    helperFontSize: 14, helperLineHeight: 20,
    paddingX: 16,
    iconSize: 20,
    labelIconSize: 14,
    labelGap: 6,    // label row → input
    helperGap: 4,   // input → helper text
    leadingPl: 12, leadingPr: 8, leadingPy: 8,
    chevronSize: 16,
    counterPadding: '2px 8px',
    counterRadius: 8,
    counterFontSize: 14, counterLineHeight: 20,
    skeletonLabelH: 20, skeletonInputH: 40,
  },
  lg: {
    inputHeight: 48,
    labelFontSize: 16, labelLineHeight: 24,
    inputFontSize: 16, inputLineHeight: 24,
    helperFontSize: 14, helperLineHeight: 20,
    paddingX: 16,
    iconSize: 20,
    labelIconSize: 16,
    labelGap: 8,    // label row → input
    helperGap: 6,   // input → helper text
    leadingPl: 16, leadingPr: 8, leadingPy: 12,
    chevronSize: 16,
    counterPadding: '2px 8px',
    counterRadius: 8,
    counterFontSize: 14, counterLineHeight: 20,
    skeletonLabelH: 24, skeletonInputH: 48,
  },
} as const;

// ─── State helpers ────────────────────────────────────────────────────────────

const focusRingStyle = `0 0 0 2px ${interactive.focusRing}`;

const getStateFlags = (state: InputFieldState | undefined) => {
  const s = state ?? 'Idle';
  const isInvalid  = s.includes('invalid');
  const isHover    = s.includes('hover');
  const isActive   = s === 'Active' || s === 'Keyboard focus' || s.endsWith('active');
  const isDisabled = s === 'Disable';
  const isSkeleton = s === 'Skeleton';
  const isFilled   = s.includes('Filled');
  const isKeyboardFocus = s === 'Keyboard focus';
  return { s, isInvalid, isHover, isActive, isDisabled, isSkeleton, isFilled, isKeyboardFocus };
};

// ─── Trailing icon map → Lucide ───────────────────────────────────────────────

const TRAILING_ICON_MAP = {
  clear:    XCircle,
  search:   Search,
  password: Eye,
} as const;

// ─── Component ───────────────────────────────────────────────────────────────

export const InputField = ({
  label,
  required = false,
  labelRemark,
  placeholder = 'Placeholder',
  value,
  onChange,
  helperText,
  errorText,
  state = 'Idle',
  size = 'md',
  leadingDropdownText,
  leadingIcon,
  counter,
  unit,
  trailingIcon,
  trailingIcons,
  trailingIconSeparator = false,
}: InputFieldProps) => {
  const { isInvalid, isHover, isActive, isDisabled, isSkeleton, isKeyboardFocus } =
    getStateFlags(state);

  const t = sizeTokens[size];

  // ── Colors — mapped to Semantic/Gray-Neutral tokens ─────────────────────
  const borderColor = isInvalid
    ? interactive.invalidBorder             // status.error  #DB1439
    : isActive || isKeyboardFocus
      ? interactive.activeBorder            // oePrimary.fgLow  #5273A1
      : isHover
        ? interactive.hoverBorder           // #3B82F6
        : grayNeutral.borderMidgray;        // #CFD1D9

  const background = isDisabled
    ? grayNeutral.bgDisabled                // #F3F4F6
    : isHover
      ? grayNeutral.bgLightgray             // #F8F8F9
      : grayNeutral.bgWhite;               // #FFFFFF

  // Label text  →  fg/mid-on-white  (disabled → fg/low)
  const labelColor = isDisabled ? grayNeutral.fgLow : grayNeutral.fgMid;

  // Placeholder  →  fg/low-on-white  (same whether disabled or not)
  const placeholderColor = grayNeutral.fgLow;                              // #9A9DAD

  // Typed value  →  fg/high  (disabled → fg/low)
  const valueColor = isDisabled ? grayNeutral.fgLow : grayNeutral.fgHigh; // #1B1D22

  // ── Icon colors (Figma: Semantic/Gray-Neutral/fg/high for input icons) ───
  // Input leading/trailing icons  →  fg/high  (#1B1D22)
  const inputIconColor = isDisabled ? grayNeutral.fgLow : grayNeutral.fgHigh;
  // Label info icon  →  fg/mid  (same as label text, #6A6E83)
  const labelIconColor = isDisabled ? grayNeutral.fgLow : grayNeutral.fgMid;

  const helperColor = isInvalid ? status.error : grayNeutral.fgMid;       // #6A6E83

  // ── Skeleton ─────────────────────────────────────────────────────────────
  if (isSkeleton) {
    return (
      <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: t.labelGap }}>
        <div style={{ height: t.skeletonLabelH, background: grayNeutral.bgSkeleton, borderRadius: 6 }} />
        <div style={{ height: t.skeletonInputH, background: grayNeutral.bgSkeleton, border: `1px solid ${grayNeutral.bgSkeleton}`, borderRadius: 24 }} />
      </div>
    );
  }

  // ── Leading icon resolve ──────────────────────────────────────────────────
  // true → Circle (Figma default "Icon/circle"), component → custom, false → none
  const LeadingIconComponent: React.ElementType | null =
    leadingIcon === true
      ? Circle
      : leadingIcon && leadingIcon !== false
        ? (leadingIcon as React.ElementType)
        : null;

  // ── Trailing icons ────────────────────────────────────────────────────────
  const iconsToRender: InputFieldTrailingIcon[] =
    trailingIcons?.length ? trailingIcons : trailingIcon ? [trailingIcon] : [];

  // ── Text below input ──────────────────────────────────────────────────────
  const showText = isInvalid ? errorText : helperText;

  // ── Shared font style ─────────────────────────────────────────────────────
  const baseFont: React.CSSProperties = { fontFamily: font, fontWeight: 500 };

  return (
    /*
     * Outer wrapper — two-level gap structure matching Figma:
     *   Level 1 (helperGap): separates [label + input block] from [helper text]
     *   Level 2 (labelGap):  separates [label row] from [input box]
     */
    <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: t.helperGap }}>

      {/* ── Level 1: label + input block ────────────────────────────────── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: t.labelGap, width: '100%' }}>

        {/* Label row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, width: '100%' }}>
          {/* Left: label text + info icon */}
          <div style={{ display: 'flex', flex: '1 0 0', alignItems: 'center', gap: t.labelIconSize === 12 ? 4 : 6, minWidth: 0 }}>
            <span
              style={{
                ...baseFont,
                fontSize: t.labelFontSize,
                lineHeight: `${t.labelLineHeight}px`,
                color: labelColor,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {label}
            </span>
            {/* Info icon — fg/mid-on-white (same shade as label text) */}
            <Info
              size={t.labelIconSize}
              color={labelIconColor}
              strokeWidth={1.8}
              style={{ flexShrink: 0 }}
            />
          </div>

          {/* Right: remark or required marker */}
          {labelRemark && (
            <span
              style={{
                ...baseFont,
                fontSize: t.labelFontSize,
                lineHeight: `${t.labelLineHeight}px`,
                color: labelColor,
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {labelRemark}
            </span>
          )}
          {required && (
            <span style={{ color: status.error, fontWeight: 800, flexShrink: 0 }}>*</span>
          )}
        </div>

        {/* Input box */}
        <div
          style={{
            background,
            border: `1px solid ${borderColor}`,
            height: t.inputHeight,
            width: '100%',
            borderRadius: 24,
            display: 'flex',
            alignItems: leadingDropdownText ? 'stretch' : 'center',
            ...(leadingDropdownText ? {} : { gap: 8, padding: `0 ${t.paddingX}px` }),
            overflow: 'hidden',
            boxShadow: isActive || isKeyboardFocus ? focusRingStyle : 'none',
            opacity: isDisabled ? 0.7 : 1,
            boxSizing: 'border-box',
          }}
        >
          {/* Leading: dropdown prefix OR icon */}
          {leadingDropdownText ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                background: grayNeutral.bgWhite,
                padding: `${t.leadingPy}px ${t.leadingPr}px ${t.leadingPy}px ${t.leadingPl}px`,
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  ...baseFont,
                  fontSize: t.inputFontSize,
                  lineHeight: `${t.inputLineHeight}px`,
                  color: grayNeutral.fgHigh,
                  whiteSpace: 'nowrap',
                }}
              >
                {leadingDropdownText}
              </span>
              <svg width={t.chevronSize} height={t.chevronSize} viewBox="0 0 16 16" fill="none">
                <path d="M4 6L8 10L12 6" stroke={grayNeutral.fgHigh} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          ) : LeadingIconComponent ? (
            /* Leading icon in input → fg/high (#1B1D22) per Figma */
            <LeadingIconComponent
              size={t.iconSize}
              color={inputIconColor}
              strokeWidth={1.6}
              style={{ flexShrink: 0 }}
            />
          ) : null}

          {/* Text + accessories area */}
          <div
            style={{
              flex: '1 0 0',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              height: '100%',
              minWidth: 0,
              ...(leadingDropdownText
                ? { borderLeft: `1px solid ${grayNeutral.borderLight}`, padding: `0 12px` }
                : {}),
            }}
          >
            {/* Placeholder / Value text */}
            <div
              style={{
                flex: '1 0 0',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  ...baseFont,
                  fontSize: t.inputFontSize,
                  lineHeight: `${t.inputLineHeight}px`,
                  color: value ? valueColor : placeholderColor,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  display: 'block',
                  width: '100%',
                }}
              >
                {value || placeholder}
              </span>
            </div>

            {/* Counter pill */}
            {counter && (
              <div
                style={{
                  background: grayNeutral.bgLightgray,
                  display: 'flex',
                  gap: 2,
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: t.counterPadding,
                  borderRadius: t.counterRadius,
                  flexShrink: 0,
                  opacity: isDisabled ? 0.7 : 1,
                }}
              >
                <span
                  style={{
                    ...baseFont,
                    fontSize: t.counterFontSize,
                    lineHeight: `${t.counterLineHeight}px`,
                    color: grayNeutral.fgHigh,
                  }}
                >
                  {counter.value}
                </span>
                <span
                  style={{
                    ...baseFont,
                    fontSize: t.counterFontSize,
                    lineHeight: `${t.counterLineHeight}px`,
                    color: grayNeutral.fgMid,
                  }}
                >
                  / {counter.max}
                </span>
              </div>
            )}

            {/* Unit text */}
            {unit && (
              <span
                style={{
                  ...baseFont,
                  fontSize: t.inputFontSize,
                  lineHeight: `${t.inputLineHeight}px`,
                  color: grayNeutral.fgHigh,
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                  maxWidth: 64,
                  overflow: 'hidden',
                }}
              >
                {unit}
              </span>
            )}

            {/* Trailing icons */}
            {iconsToRender.length > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                {iconsToRender.map((ic, idx) => {
                  const TrailingIcon = TRAILING_ICON_MAP[ic];
                  return (
                    <React.Fragment key={`${ic}-${idx}`}>
                      {trailingIconSeparator && idx > 0 && (
                        <div
                          style={{
                            width: 1,
                            height: t.iconSize,
                            background: grayNeutral.gray300,
                            flexShrink: 0,
                            alignSelf: 'center',
                          }}
                        />
                      )}
                      {/* Trailing icon → fg/high (#1B1D22) per Figma */}
                      <TrailingIcon
                        size={t.iconSize}
                        color={inputIconColor}
                        strokeWidth={1.6}
                        style={{ flexShrink: 0 }}
                      />
                    </React.Fragment>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Level 1: helper / error text ────────────────────────────────── */}
      {/*
       * No extra margin here — the outer helperGap (4px sm / 4px md / 6px lg)
       * from the flex container already provides the correct spacing from Figma.
       */}
      {showText && (
        <p
          style={{
            ...baseFont,
            margin: 0,
            fontSize: t.helperFontSize,
            lineHeight: `${t.helperLineHeight}px`,
            color: helperColor,
            width: '100%',
          }}
        >
          {showText}
        </p>
      )}
    </div>
  );
};
