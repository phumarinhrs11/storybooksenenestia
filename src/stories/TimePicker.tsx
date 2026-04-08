import React, { useRef, useEffect } from 'react';
import { grayNeutral, oePrimary, font } from './tokens';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface TimeValue {
  hour: number;
  minute: number;
  second: number;
}

export interface TimePickerProps {
  /** Current time value */
  value?: TimeValue;
  /** Show seconds column — HH:MM:SS mode. Default: false */
  showSeconds?: boolean;
  /** Show "Current Time" header section. Default: true */
  showCurrentTime?: boolean;
  /** Show "Set to now" reset button inside header. Default: true */
  showResetButton?: boolean;
  /** Show column labels row (ชั่วโมง / นาที / วินาที). Default: true */
  showLabel?: boolean;
  /** Whether the picker is disabled */
  disabled?: boolean;
  /** Called when Save button is pressed */
  onSave?: (value: TimeValue) => void;
  /** Called when "Set to now" is pressed */
  onSetToNow?: () => void;
  /** Called whenever selection changes */
  onChange?: (value: TimeValue) => void;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

function range(n: number): number[] {
  return Array.from({ length: n }, (_, i) => i);
}

// ─── Shared style tokens ──────────────────────────────────────────────────────

/** Caption/C5 — 12px Medium (column labels) */
const C5: React.CSSProperties = {
  fontFamily: font,
  fontSize: 12,
  fontWeight: 500,
  lineHeight: '18px',
};

/** Caption/C4 — 14px Medium (column items) */
const C4: React.CSSProperties = {
  fontFamily: font,
  fontSize: 14,
  fontWeight: 500,
  lineHeight: '20px',
};

/** Heading/H5 — 16px Bold (header time display) */
const H5: React.CSSProperties = {
  fontFamily: font,
  fontSize: 16,
  fontWeight: 700,
  lineHeight: '24px',
};

/** Support/S1 — 10px Bold (header "Current Time" label) */
const S1: React.CSSProperties = {
  fontFamily: font,
  fontSize: 10,
  fontWeight: 700,
  lineHeight: '14px',
};

/** Label/L2 — 14px Bold ("Set to now" link) */
const L2: React.CSSProperties = {
  fontFamily: font,
  fontSize: 14,
  fontWeight: 700,
  lineHeight: '20px',
};

const DIVIDER = grayNeutral.borderLight; // #EBECEF

// ─── Item height = padding (12) + line-height (20) + padding (12) = 44px ──────
const ITEM_H = 44;

// ─── Column ───────────────────────────────────────────────────────────────────

interface ColumnProps {
  items: number[];
  selected: number;
  disabled: boolean;
  onSelect: (val: number) => void;
}

const Column: React.FC<ColumnProps> = ({ items, selected, disabled, onSelect }) => {
  const listRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = React.useState<number | null>(null);

  // Center selected row — compute from index × ITEM_H (reliable, no offsetTop needed)
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const apply = () => {
      const idx = items.indexOf(selected);
      if (idx < 0) return;
      const h = el.offsetHeight;
      el.scrollTop = idx * ITEM_H - h / 2 + ITEM_H / 2;
    };
    // Double rAF: first commits layout, second measures
    const id = requestAnimationFrame(() => requestAnimationFrame(apply));
    return () => cancelAnimationFrame(id);
  }, [selected, items]);

  return (
    <div
      ref={listRef}
      style={{
        flex: '1 0 0',
        overflowY: 'auto',
        overflowX: 'hidden',
        scrollbarWidth: 'none',
        minHeight: 0,
      }}
    >
      {items.map((val) => {
        const isSelected = val === selected;
        const isHovered = hovered === val;

        let bg = grayNeutral.bgWhite;
        let color = disabled ? grayNeutral.fgLow : grayNeutral.fgHigh;

        if (!disabled) {
          if (isSelected) {
            bg = oePrimary.bgLowest;   // #EFF2F6
            color = oePrimary.fgLow;  // #5273A1
          } else if (isHovered) {
            bg = grayNeutral.bgLightgray; // #F8F8F9
          }
        }

        return (
          <div
            key={val}
            data-val={val}
            onClick={() => !disabled && onSelect(val)}
            onMouseEnter={() => !disabled && setHovered(val)}
            onMouseLeave={() => setHovered(null)}
            style={{
              ...C4,
              padding: 12,
              textAlign: 'center',
              background: bg,
              color,
              cursor: disabled ? 'not-allowed' : 'pointer',
              userSelect: 'none',
              transition: 'background 0.1s',
            }}
          >
            {pad2(val)}
          </div>
        );
      })}
    </div>
  );
};

// ─── Vertical divider helper ──────────────────────────────────────────────────

const VDivider = () => (
  <div style={{ width: 1, background: DIVIDER, flexShrink: 0, alignSelf: 'stretch' }} />
);

// ─── TimePicker ───────────────────────────────────────────────────────────────

const DEFAULT_VALUE: TimeValue = { hour: 0, minute: 0, second: 0 };

export const TimePicker: React.FC<TimePickerProps> = ({
  value,
  showSeconds = false,
  showCurrentTime = true,
  showResetButton = true,
  showLabel = true,
  disabled = false,
  onSave,
  onSetToNow,
  onChange,
}) => {
  const [internal, setInternal] = React.useState<TimeValue>(value ?? DEFAULT_VALUE);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;

  const update = (partial: Partial<TimeValue>) => {
    if (disabled) return;
    const next: TimeValue = { ...current, ...partial };
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  const handleSetToNow = () => {
    if (disabled) return;
    const now = new Date();
    const next: TimeValue = { hour: now.getHours(), minute: now.getMinutes(), second: now.getSeconds() };
    if (!isControlled) setInternal(next);
    onChange?.(next);
    onSetToNow?.();
  };

  const timeDisplay = showSeconds
    ? `${pad2(current.hour)}:${pad2(current.minute)}:${pad2(current.second)}`
    : `${pad2(current.hour)}:${pad2(current.minute)}`;

  return (
    <div
      style={{
        width: 240,
        height: 404,
        display: 'flex',
        flexDirection: 'column',
        background: grayNeutral.bgWhite,
        border: `1px solid #F2F4F7`,
        borderRadius: 8,
        overflow: 'hidden',
        // Shadow/lg from Figma design tokens
        boxShadow: '0px 12px 16px -4px rgba(16,24,40,0.08), 0px 4px 6px -2px rgba(16,24,40,0.03)',
        flexShrink: 0,
      }}
    >

      {/* ── Header: Current Time ─────────────────────────────────── */}
      {showCurrentTime && (
        <div
          style={{
            background: grayNeutral.bgWhite,
            borderBottom: `1px solid ${DIVIDER}`,
            padding: 12,        // PD-6 = 12px
            flexShrink: 0,
          }}
        >
          {/* "Current Time" — Support/S1 */}
          <div style={{ ...S1, color: grayNeutral.fgLow }}>
            Current Time
          </div>

          {/* Time + Reset button row */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            {/* Time display — Heading/H5 */}
            <div style={{ ...H5, display: 'flex', gap: 4, color: disabled ? grayNeutral.fgLow : grayNeutral.fgHigh }}>
              <span>{timeDisplay}</span>
              <span>น.</span>
            </div>

            {/* "Set to now" Reset Button — Label/L2, Indigo/300 */}
            {showResetButton && (
              <button
                onClick={handleSetToNow}
                disabled={disabled}
                style={{
                  ...L2,
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: disabled ? grayNeutral.fgLow : oePrimary.linkBlue,
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  lineHeight: '20px',
                }}
              >
                Set to now
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── Label Row: ชั่วโมง / นาที / วินาที ──────────────────── */}
      {showLabel && (
        <div style={{ display: 'flex', alignItems: 'stretch', flexShrink: 0, position: 'relative' }}>
          {/* ชั่วโมง */}
          <div style={{ flex: '1 0 0', position: 'relative' }}>
            <div style={{ ...C5, color: disabled ? grayNeutral.fgLow : grayNeutral.fgMid, padding: '8px 12px', textAlign: 'center' }}>
              ชั่วโมง
            </div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: DIVIDER }} />
          </div>

          <VDivider />

          {/* นาที */}
          <div style={{ flex: '1 0 0', position: 'relative' }}>
            <div style={{ ...C5, color: disabled ? grayNeutral.fgLow : grayNeutral.fgMid, padding: '8px 12px', textAlign: 'center' }}>
              นาที
            </div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: DIVIDER }} />
          </div>

          {/* วินาที (conditional) */}
          {showSeconds && (
            <>
              <VDivider />
              <div style={{ flex: '1 0 0', position: 'relative' }}>
                <div style={{ ...C5, color: disabled ? grayNeutral.fgLow : grayNeutral.fgMid, padding: '8px 12px', textAlign: 'center' }}>
                  วินาที
                </div>
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: DIVIDER }} />
              </div>
            </>
          )}
        </div>
      )}

      {/* ── Scrollable Columns ───────────────────────────────────── */}
      <div
        style={{
          flex: '1 0 0',
          display: 'flex',
          alignItems: 'stretch',
          minHeight: 0,
          overflow: 'hidden',
        }}
      >
        {/* Hour */}
        <Column items={range(24)} selected={current.hour} disabled={disabled} onSelect={(h) => update({ hour: h })} />

        <VDivider />

        {/* Minute */}
        <Column items={range(60)} selected={current.minute} disabled={disabled} onSelect={(m) => update({ minute: m })} />

        {/* Second (conditional) */}
        {showSeconds && (
          <>
            <VDivider />
            <Column items={range(60)} selected={current.second} disabled={disabled} onSelect={(s) => update({ second: s })} />
          </>
        )}
      </div>

      {/* ── CTA Footer ──────────────────────────────────────────── */}
      <div
        style={{
          borderTop: `1px solid ${DIVIDER}`,
          padding: 8,           // PD-5 = 8px
          display: 'flex',
          background: grayNeutral.bgWhite,
          flexShrink: 0,
        }}
      >
        <button
          onClick={() => !disabled && onSave?.(current)}
          disabled={disabled}
          style={{
            flex: '1 0 0',
            background: disabled ? grayNeutral.bgDisabled : '#1E2B3B',  // Primary/700
            color: disabled ? grayNeutral.fgLow : grayNeutral.bgWhite,
            border: 'none',
            borderRadius: 1000,
            padding: '6px 12px',
            fontFamily: font,
            fontSize: 14,
            fontWeight: 400,
            lineHeight: '20px',
            cursor: disabled ? 'not-allowed' : 'pointer',
            textAlign: 'center',
          }}
        >
          Save
        </button>
      </div>
    </div>
  );
};
