import React from 'react';

// Icon assets extracted from Figma node `46-2501`.
const imgIconStroke = 'https://www.figma.com/api/mcp/asset/951147c5-1f65-429b-b60a-09c529fa99c5';
const imgIconStroke1 = 'https://www.figma.com/api/mcp/asset/9fc2c935-34cd-41b2-8a91-793871cbe1fe';

export type InputFieldState =
  | 'Idle'
  | 'Idle hover'
  | 'Active'
  | 'Idle invalid'
  | 'Idle invalid hover'
  | 'Filled'
  | 'Filled hover'
  | 'Filled invalid'
  | 'Filled invalid hover'
  | 'Disable'
  | 'Keyboard focus'
  | 'Skeleton';

export type InputFieldSize = 'sm' | 'md';

export type InputFieldTrailingIcon = 'clear' | 'password' | 'search';

export type InputFieldCounter = {
  value: number;
  max: number;
};

export interface InputFieldProps {
  /**
   * Label text displayed above or alongside the input.
   */
  label: string;
  /**
   * When true, show a required asterisk (*).
   */
  required?: boolean;

  /**
   * Optional remark text next to label, like "(optional)".
   */
  labelRemark?: string;
  /**
   * Hint text displayed when there is no value.
   */
  placeholder?: string;
  /**
   * Current input value.
   */
  value?: string;
  /**
   * Called when the user changes input value.
   */
  onChange?: (value: string) => void;
  /**
   * Helper text displayed below the input (when not invalid).
   */
  helperText?: string;
  /**
   * Error message displayed below the input (when invalid).
   */
  errorText?: string;
  /**
   * Visual state derived from your Figma variants.
   */
  state?: InputFieldState;
  /**
   * Input size affects padding and font size.
   */
  size?: InputFieldSize;
  /**
   * Optional dropdown/prefix element shown on the left.
   */
  leadingDropdownText?: string;

  /**
   * Optional left icon button (circle) inside the input.
   */
  leadingIcon?: boolean;

  /**
   * Optional counter pill (e.g. `0 / 20`) displayed inside the input.
   */
  counter?: InputFieldCounter;

  /**
   * Optional unit text displayed inside the input.
   */
  unit?: string;
  /**
   * Optional icon button shown on the right.
   */
  trailingIcon?: InputFieldTrailingIcon;

  /**
   * Optional multiple icon buttons shown on the right.
   * If provided, `trailingIcon` is ignored.
   */
  trailingIcons?: InputFieldTrailingIcon[];
}

// Active / Keyboard focus ring tuned to Figma node `51-3770`.
const focusRing = '0 0 0 2px #D7DFEA';

const getStateFlags = (state: InputFieldState | undefined) => {
  const s = state ?? 'Idle';
  const isInvalid = s.includes('invalid');
  const isHover = s.includes('hover');
  const isActive = s === 'Active' || s === 'Keyboard focus';
  const isDisabled = s === 'Disable';
  const isSkeleton = s === 'Skeleton';
  const isFilled = s.includes('Filled');
  const isKeyboardFocus = s === 'Keyboard focus';

  return { s, isInvalid, isHover, isActive, isDisabled, isSkeleton, isFilled, isKeyboardFocus };
};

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
}: InputFieldProps) => {
  const { isInvalid, isHover, isActive, isDisabled, isSkeleton, isFilled, isKeyboardFocus } =
    getStateFlags(state);

  // Defaults tuned to Figma node `46-2501` (Idle) layout.
  // Active state should match Figma node `51-3770`.
  const borderColor = isInvalid
    ? '#D92D20'
    : isActive || isKeyboardFocus
      ? '#5273A1'
      : isHover
        ? '#3B82F6'
        : '#CFD1D9';
  const background = isDisabled ? '#F3F4F6' : '#FFFFFF';
  const labelColor = isDisabled ? '#9A9DAD' : isInvalid ? '#D92D20' : '#6A6E83';
  const placeholderColor = isDisabled ? '#9A9DAD' : '#9A9DAD';
  const valueColor = isDisabled ? '#9A9DAD' : '#1B1D22';

  // Figma node Idle uses a fixed input height of 32px.
  const inputFontSize = 14;
  const inputLineHeightPx = 20;
  const inputPaddingY = 6; // px-6 in Figma
  const inputPaddingX = 12; // spacing-12 in Figma

  if (isSkeleton) {
    return (
      <div style={{ width: 320 }}>
        <div
          style={{
            height: 16,
            background: '#EEF0F3',
            borderRadius: 6,
            marginBottom: 10,
          }}
        />
        <div
          style={{
            height: 46,
            background: '#EEF0F3',
            border: '1px solid #EEF0F3',
            borderRadius: 8,
          }}
        />
      </div>
    );
  }

  const showText = isInvalid ? errorText : helperText;

  // In the Figma node, the right icon is a small stroked icon inside a circle.
  const iconsToRender = trailingIcons?.length ? trailingIcons : trailingIcon ? [trailingIcon] : [];

  return (
    <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div
        style={{
          display: 'flex',
          gap: 4,
          height: 16,
          alignItems: 'center',
          padding: '4px 0',
          width: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
            flex: '1 0 0',
            gap: 6,
            height: '100%',
            alignItems: 'center',
            minWidth: 0,
          }}
        >
          <div
            style={{
              fontFamily: `'Sarabun', system-ui, -apple-system, Segoe UI, Roboto, sans-serif`,
              fontSize: 12,
              lineHeight: '18px',
              fontWeight: 500,
              color: labelColor,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {label}
          </div>
          {/* Small modifier icon circle shown in the Figma node label */}
          <div
            style={{
              width: 12,
              height: 12,
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: '0 0 auto',
            }}
          >
            <img alt="" src={imgIconStroke} style={{ width: '100%', height: '100%' }} />
          </div>
        </div>
        {labelRemark ? (
          <span
            style={{
              fontFamily: `'Sarabun', system-ui, -apple-system, Segoe UI, Roboto, sans-serif`,
              fontSize: 12,
              lineHeight: '18px',
              fontWeight: 500,
              color: labelColor,
              whiteSpace: 'nowrap',
              marginLeft: 4,
            }}
          >
            {labelRemark}
          </span>
        ) : null}
        {required ? (
          <span style={{ color: '#D92D20', marginLeft: 4, fontWeight: 800 }}>*</span>
        ) : null}
      </div>

      <div
        style={{
          background,
          border: `1px solid ${borderColor}`,
          height: 32,
          width: '100%',
          borderRadius: 100,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: `${inputPaddingY}px ${inputPaddingX}px`,
          overflow: 'clip',
          boxShadow: isActive || isKeyboardFocus ? focusRing : 'none',
          opacity: isDisabled ? 0.7 : 1,
        }}
      >
        {/* Leading element (dropdown/prefix pill OR leading icon). */}
        {leadingDropdownText ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 10px',
              borderRadius: 8,
              background: '#FFFFFF',
              border: '1px solid #EBECEF',
              color: '#6A6E83',
              fontSize: 12,
              fontWeight: 700,
              whiteSpace: 'nowrap',
            }}
          >
            {leadingDropdownText}
            <span style={{ fontSize: 10, color: '#6A6E83' }}>▼</span>
          </div>
        ) : leadingIcon ? (
          <div
            style={{
              width: 16,
              height: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: '0 0 auto',
            }}
          >
            <img alt="" src={imgIconStroke1} style={{ width: '100%', height: '100%' }} />
          </div>
        ) : null}

        <div
          style={{
            flex: '1 0 0',
            display: 'flex',
            flexDirection: 'column',
            height: 20,
            justifyContent: 'center',
            minWidth: 0,
            overflow: 'hidden',
          }}
        >
          {value ? (
            <div
              style={{
                fontFamily: `'Sarabun', system-ui, -apple-system, Segoe UI, Roboto, sans-serif`,
                fontSize: inputFontSize,
                lineHeight: `${inputLineHeightPx}px`,
                fontWeight: 500,
                color: valueColor,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {value}
            </div>
          ) : (
            <div
              style={{
                fontFamily: `'Sarabun', system-ui, -apple-system, Segoe UI, Roboto, sans-serif`,
                fontSize: inputFontSize,
                lineHeight: `${inputLineHeightPx}px`,
                fontWeight: 500,
                color: placeholderColor,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {placeholder}
            </div>
          )}
        </div>

        {counter ? (
          <div
            style={{
              background: '#F8F8F9',
              display: 'flex',
              gap: 2,
              alignItems: 'center',
              justifyContent: 'center',
              padding: '4px 12px',
              borderRadius: 4,
              fontFamily: `'Sarabun', system-ui, -apple-system, Segoe UI, Roboto, sans-serif`,
              fontSize: 12,
              lineHeight: '18px',
              fontWeight: 500,
              whiteSpace: 'nowrap',
              flex: '0 0 auto',
              opacity: isDisabled ? 0.7 : 1,
            }}
          >
            <span style={{ color: '#1B1D22' }}>{counter.value}</span>
            <span style={{ color: '#6A6E83' }}>/ {counter.max}</span>
          </div>
        ) : null}

        {unit ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              height: 28,
              maxWidth: 64,
              flex: '0 0 auto',
              fontFamily: `'Sarabun', system-ui, -apple-system, Segoe UI, Roboto, sans-serif`,
              fontSize: 14,
              lineHeight: '20px',
              fontWeight: 500,
              color: '#1B1D22',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
            }}
          >
            {unit}
          </div>
        ) : null}

        {/* Trailing icons: Figma "full variant" uses 2 icons. */}
        {iconsToRender.length ? (
          <div
            style={{
              display: 'flex',
              gap: 8,
              alignItems: 'center',
              flex: '0 0 auto',
            }}
          >
            {iconsToRender.map((ic, idx) => (
              <div
                key={`${ic}-${idx}`}
                style={{
                  width: 16,
                  height: 16,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img alt="" src={imgIconStroke1} style={{ width: '100%', height: '100%' }} />
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {showText ? (
        <p
          style={{
            fontFamily: `'Sarabun', system-ui, -apple-system, Segoe UI, Roboto, sans-serif`,
            margin: '4px 0 0',
            fontSize: 12,
            lineHeight: '18px',
            color: '#6A6E83',
            fontWeight: 500,
            width: '100%',
          }}
        >
          {showText}
        </p>
      ) : null}
    </div>
  );
};

