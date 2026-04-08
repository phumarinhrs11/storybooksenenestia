import React, { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import { grayNeutral, interactive, oePrimary, font } from './tokens';

export type CheckboxSize = 'sm' | 'md';
export type CheckboxInputType = 'checkbox' | 'radio';
export type CheckboxState = 'default' | 'hover' | 'focused' | 'disabled';

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  size?: CheckboxSize;
  type?: CheckboxInputType;
  state?: CheckboxState;
  label?: string;
  supportingText?: string;
  onChange?: (checked: boolean) => void;
}

const SIZE_TOKENS = {
  sm: {
    box: 16,
    radiusCheckbox: 4,
    radiusRadio: 8,
    gap: 8,
    iconSize: 9,
    dotSize: 6,
    labelFontSize: 14,
    labelLineHeight: '20px',
    supportFontSize: 14,
    supportLineHeight: '22px',
    boxPaddingTop: 3,
    textPaddingTop: 1,
  },
  md: {
    box: 20,
    radiusCheckbox: 6,
    radiusRadio: 10,
    gap: 12,
    iconSize: 12,
    dotSize: 8,
    labelFontSize: 16,
    labelLineHeight: '24px',
    supportFontSize: 14,
    supportLineHeight: '24px',
    boxPaddingTop: 2,
    textPaddingTop: 0,
  },
} as const;

export const Checkbox = ({
  checked: controlledChecked,
  defaultChecked = false,
  indeterminate = false,
  size = 'sm',
  type = 'checkbox',
  state = 'default',
  label,
  supportingText,
  onChange,
}: CheckboxProps) => {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const [internalHover, setInternalHover] = useState(false);
  const [internalFocus, setInternalFocus] = useState(false);

  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : internalChecked;
  const isDisabled = state === 'disabled';

  // Effective visual state: explicit prop wins, otherwise track mouse/keyboard
  const effectiveState: CheckboxState =
    state !== 'default'
      ? state
      : internalFocus
      ? 'focused'
      : internalHover
      ? 'hover'
      : 'default';

  const s = SIZE_TOKENS[size];

  const handleClick = () => {
    if (isDisabled) return;
    const next = !checked;
    if (!isControlled) setInternalChecked(next);
    onChange?.(next);
  };

  // ── Box color tokens ────────────────────────────────────────────
  const isCheckedOrIndet = checked || indeterminate;

  let boxBg = grayNeutral.bgWhite;
  let boxBorder = isCheckedOrIndet ? grayNeutral.fgMid : grayNeutral.borderMidgray;
  let boxShadow: string | undefined;

  if (isDisabled) {
    boxBg = grayNeutral.bgDisabledStrong;
    boxBorder = grayNeutral.borderDisabled;
  } else if (effectiveState === 'hover') {
    boxBg = grayNeutral.bgLightgray;
  } else if (effectiveState === 'focused') {
    boxShadow = `0 0 0 2px ${interactive.focusRing}`;
  }

  const boxRadius = type === 'radio' ? s.radiusRadio : s.radiusCheckbox;

  // ── Text colors ─────────────────────────────────────────────────
  const labelColor = isDisabled ? grayNeutral.fgLow : grayNeutral.fgHigh;
  const iconColor = isDisabled ? grayNeutral.fgLow : grayNeutral.fgMid;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'flex-start',
        gap: s.gap,
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        userSelect: 'none',
      }}
      onClick={handleClick}
      onMouseEnter={() => !isDisabled && setInternalHover(true)}
      onMouseLeave={() => setInternalHover(false)}
    >
      {/* Hidden native input for accessibility */}
      <input
        type={type}
        checked={checked}
        disabled={isDisabled}
        readOnly={isControlled && !onChange}
        onChange={handleClick}
        onFocus={() => setInternalFocus(true)}
        onBlur={() => setInternalFocus(false)}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0, pointerEvents: 'none' }}
      />

      {/* Custom visual box */}
      <div style={{ paddingTop: s.boxPaddingTop, flexShrink: 0 }}>
        <div
          style={{
            width: s.box,
            height: s.box,
            borderRadius: boxRadius,
            border: `1.5px solid ${boxBorder}`,
            background: boxBg,
            boxShadow: boxShadow,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'border-color 0.15s, box-shadow 0.15s, background 0.15s',
          }}
        >
          {type === 'checkbox' && checked && !indeterminate && (
            <Check size={s.iconSize} color={iconColor} strokeWidth={2.5} />
          )}
          {type === 'checkbox' && indeterminate && (
            <Minus size={s.iconSize} color={iconColor} strokeWidth={2.5} />
          )}
          {type === 'radio' && checked && (
            <div
              style={{
                width: s.dotSize,
                height: s.dotSize,
                borderRadius: '50%',
                background: iconColor,
              }}
            />
          )}
        </div>
      </div>

      {/* Label + supporting text */}
      {label && (
        <div style={{ paddingTop: s.textPaddingTop, flex: 1 }}>
          <p
            style={{
              margin: 0,
              fontFamily: font,
              fontSize: s.labelFontSize,
              fontWeight: 500,
              color: labelColor,
              lineHeight: s.labelLineHeight,
            }}
          >
            {label}
          </p>
          {supportingText && (
            <p
              style={{
                margin: 0,
                fontFamily: font,
                fontSize: s.supportFontSize,
                fontWeight: 400,
                color: oePrimary.p300,
                lineHeight: s.supportLineHeight,
              }}
            >
              {supportingText}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
