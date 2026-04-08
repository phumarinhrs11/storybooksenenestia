import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Title, Description, Story, Stories } from '@storybook/addon-docs/blocks';

import { TextArea, type TextAreaProps, type TextAreaState, type TextAreaSize } from './TextArea';

// ─── Props table data ─────────────────────────────────────────────────────────

type PropRow = { name: string; type: string; defaultVal: string; description: string };

const PROPS: PropRow[] = [
  { name: 'label',           type: 'string',             defaultVal: '—',             description: 'ข้อความ label ที่แสดงเหนือ textarea' },
  { name: 'labelRemark',     type: 'string',             defaultVal: '—',             description: 'ข้อความเสริมข้าง label เช่น "(optional)" เพื่อบอกว่าไม่บังคับกรอก' },
  { name: 'placeholder',     type: 'string',             defaultVal: '"Placeholder"', description: 'ข้อความตัวอย่างที่แสดงเมื่อยังไม่มีการกรอกข้อมูล' },
  { name: 'value',           type: 'string',             defaultVal: '—',             description: 'ข้อความปัจจุบันภายใน textarea ถ้าไม่ส่งจะแสดง placeholder แทน' },
  { name: 'helperText',      type: 'string',             defaultVal: '—',             description: 'ข้อความช่วยเหลือใต้ textarea ในสถานะปกติ (ซ่อนเมื่อ state = Invalid)' },
  { name: 'errorText',       type: 'string',             defaultVal: '—',             description: 'ข้อความแสดงข้อผิดพลาดที่แสดงใต้ textarea เมื่อ state = Invalid' },
  { name: 'state',           type: 'TextAreaState',      defaultVal: '"Idle"',        description: 'สถานะภาพของ textarea ที่กำหนดสี border, พื้นหลัง และ shadow' },
  { name: 'size',            type: '"sm" | "md" | "lg"', defaultVal: '"md"',          description: 'ขนาดของ textarea: sm = สูงต่ำสุด 80px, md = 120px, lg = 160px' },
  { name: 'showActionBar',   type: 'boolean',            defaultVal: 'false',         description: 'แสดง action bar ที่ด้านล่างภายใน textarea (มี divider, counter, icons)' },
  { name: 'showCounter',     type: 'boolean',            defaultVal: 'false',         description: 'แสดง pill นับจำนวนตัวอักษรใน action bar' },
  { name: 'currentCount',    type: 'number',             defaultVal: '0',             description: 'จำนวนตัวอักษรปัจจุบัน (แสดงใน counter pill เช่น 12/200)' },
  { name: 'maxCount',        type: 'number',             defaultVal: '200',           description: 'จำนวนตัวอักษรสูงสุดที่อนุญาต (แสดงใน counter pill)' },
  { name: 'showActionIcons', type: 'boolean',            defaultVal: 'false',         description: 'แสดง icon buttons (CTA) ด้านขวาของ action bar' },
];

const MONO = `'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace`;

// ─── Design Token data ────────────────────────────────────────────────────────

type ColorToken = { tokenName: string; value: string; usage: string };

const COLOR_TOKENS: ColorToken[] = [
  // Border
  { tokenName: 'Grayscale.200',   value: '#EBECEF', usage: 'เส้นขอบ — สถานะ Idle / Filled' },
  { tokenName: 'OE Theme.1000',   value: '#5273A1', usage: 'เส้นขอบ — สถานะ Active' },
  { tokenName: 'OE Theme.400',    value: '#D7DFEA', usage: 'Focus ring shadow (box-shadow) รอบ textarea' },
  { tokenName: 'Semantic.Error',  value: '#DB1439', usage: 'เส้นขอบ + ข้อความ Error — สถานะ Invalid' },
  { tokenName: 'Grayscale.200',   value: '#EBECEF', usage: 'เส้นแบ่ง (divider) บน action bar' },
  // Background
  { tokenName: 'Grayscale.50',    value: '#FFFFFF', usage: 'พื้นหลัง textarea — Idle / Active / Filled' },
  { tokenName: 'Grayscale.100',   value: '#F3F4F6', usage: 'พื้นหลัง textarea — สถานะ Disabled' },
  { tokenName: 'Grayscale.75',    value: '#F8F8F9', usage: 'พื้นหลัง counter pill ใน action bar' },
  { tokenName: 'Grayscale.100',   value: '#EEF0F3', usage: 'Skeleton fill (label bar + textarea bar)' },
  // Text
  { tokenName: 'Grayscale.1300',  value: '#1B1D22', usage: 'ข้อความค่า (Value text) ภายใน textarea' },
  { tokenName: 'Grayscale.500',   value: '#9A9DAD', usage: 'Placeholder text / Disabled text' },
  { tokenName: 'Grayscale.700',   value: '#6A6E83', usage: 'Label text / Helper text / Counter max text' },
  { tokenName: 'Semantic.Error',  value: '#DB1439', usage: 'Error text ใต้ textarea — สถานะ Invalid' },
];

type TypoToken = { size: string; element: string; token: string; fontSize: string; lineHeight: string; weight: string };

const TYPO_TOKENS: TypoToken[] = [
  { size: 'Sm-80',  element: 'Label',       token: 'Caption/C5', fontSize: '12px', lineHeight: '18px', weight: 'Medium (500)' },
  { size: 'Sm-80',  element: 'Textarea',    token: 'Caption/C4', fontSize: '14px', lineHeight: '20px', weight: 'Medium (500)' },
  { size: 'Sm-80',  element: 'Helper/Error',token: 'Caption/C5', fontSize: '12px', lineHeight: '18px', weight: 'Medium (500)' },
  { size: 'Md-120', element: 'Label',       token: 'Caption/C4', fontSize: '14px', lineHeight: '20px', weight: 'Medium (500)' },
  { size: 'Md-120', element: 'Textarea',    token: 'Caption/C3', fontSize: '16px', lineHeight: '24px', weight: 'Medium (500)' },
  { size: 'Md-120', element: 'Helper/Error',token: 'Caption/C4', fontSize: '14px', lineHeight: '20px', weight: 'Medium (500)' },
  { size: 'Lg-160', element: 'Label',       token: 'Caption/C3', fontSize: '16px', lineHeight: '24px', weight: 'Medium (500)' },
  { size: 'Lg-160', element: 'Textarea',    token: 'Caption/C3', fontSize: '16px', lineHeight: '24px', weight: 'Medium (500)' },
  { size: 'Lg-160', element: 'Helper/Error',token: 'Caption/C4', fontSize: '14px', lineHeight: '20px', weight: 'Medium (500)' },
];

type SpacingRow = { property: string; element: string; sm: string; md: string; lg: string };

const SPACING_TOKENS: SpacingRow[] = [
  { property: 'Min height',     element: 'Textarea container', sm: '80px',  md: '120px', lg: '160px' },
  { property: 'Border radius',  element: 'Textarea container', sm: '16px',  md: '20px',  lg: '20px'  },
  { property: 'Padding',        element: 'Textarea inner',     sm: '8px',   md: '12px',  lg: '16px'  },
  { property: 'Label icon size',element: 'Label modifier icon',sm: '12px',  md: '14px',  lg: '16px'  },
  { property: 'Gap (label)',    element: 'Label → Textarea',   sm: '4px',   md: '6px',   lg: '8px'   },
  { property: 'Gap (helper)',   element: 'Textarea → Helper',  sm: '4px',   md: '4px',   lg: '6px'   },
  { property: 'Action bar pad', element: 'Action bar padding Y',sm: '6px', md: '8px',   lg: '8px'   },
];

// ─── Shared table styles ──────────────────────────────────────────────────────

const SUB_HEADER: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 800,
  letterSpacing: '0.08em',
  color: '#6a6e83',
  textTransform: 'uppercase',
  margin: '28px 0 10px',
  fontFamily: 'system-ui, sans-serif',
};

const TABLE_WRAP: React.CSSProperties = { overflowX: 'auto', marginBottom: 8 };

const BASE_TABLE: React.CSSProperties = {
  width: '100%',
  borderCollapse: 'collapse',
  fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
  fontSize: 13,
  background: '#ffffff',
  border: '1px solid #ebecef',
  borderRadius: 12,
  overflow: 'hidden',
};

const TH: React.CSSProperties = {
  textAlign: 'left',
  padding: '12px 16px',
  borderBottom: '1px solid #ebecef',
  color: '#6a6e83',
  fontSize: 11,
  fontWeight: 800,
  letterSpacing: '0.06em',
  whiteSpace: 'nowrap',
  background: '#fbfbfd',
};

const TD: React.CSSProperties = {
  padding: '12px 16px',
  borderBottom: '1px solid #f0f1f4',
  verticalAlign: 'middle',
};

const sizeBadge: Record<string, { bg: string; color: string; border: string }> = {
  'Sm-80':  { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
  'Md-120': { bg: '#f0fdf4', color: '#166534', border: '#bbf7d0' },
  'Lg-160': { bg: '#fdf4ff', color: '#7e22ce', border: '#e9d5ff' },
};

// ─── Design Tokens Table ──────────────────────────────────────────────────────

const DesignTokensTable = () => (
  <div style={{ margin: '0 0 40px' }}>

    <div style={SUB_HEADER}>Color Tokens</div>
    <div style={TABLE_WRAP}>
      <table style={BASE_TABLE}>
        <thead>
          <tr>{['TOKEN NAME', 'SWATCH', 'HEX VALUE', 'USAGE'].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {COLOR_TOKENS.map((t, idx) => (
            <tr key={`${t.tokenName}-${idx}`} style={{ background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
              <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', padding: '3px 9px', borderRadius: 7, border: '1px solid #eef2ff', background: '#f8fafc', color: '#374151', fontWeight: 700, fontSize: 12, fontFamily: MONO }}>
                  {t.tokenName}
                </span>
              </td>
              <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                <div style={{ width: 44, height: 24, borderRadius: 6, background: t.value, border: '1px solid rgba(0,0,0,0.08)', display: 'inline-block' }} />
              </td>
              <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                <code style={{ fontFamily: MONO, fontSize: 12, fontWeight: 600, color: '#111827', background: '#f3f4f6', padding: '2px 7px', borderRadius: 4 }}>
                  {t.value.toUpperCase()}
                </code>
              </td>
              <td style={{ ...TD, color: '#374151', lineHeight: '20px' }}>{t.usage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div style={SUB_HEADER}>Typography Tokens</div>
    <div style={TABLE_WRAP}>
      <table style={BASE_TABLE}>
        <thead>
          <tr>{['SIZE', 'ELEMENT', 'TOKEN', 'FONT SIZE', 'LINE HEIGHT', 'WEIGHT'].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {TYPO_TOKENS.map((t, idx) => {
            const badge = sizeBadge[t.size];
            return (
              <tr key={idx} style={{ background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
                <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', padding: '3px 9px', borderRadius: 7, border: `1px solid ${badge.border}`, background: badge.bg, color: badge.color, fontWeight: 700, fontSize: 12, fontFamily: 'system-ui, sans-serif' }}>
                    {t.size}
                  </span>
                </td>
                <td style={{ ...TD, color: '#374151', fontWeight: 500 }}>{t.element}</td>
                <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                  <code style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: '#802ceb', background: '#f5f4fb', padding: '2px 7px', borderRadius: 5, border: '1px solid #e4dff8' }}>
                    {t.token}
                  </code>
                </td>
                <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                  <code style={{ fontFamily: MONO, fontSize: 12, color: '#374151', background: '#f3f4f6', padding: '2px 7px', borderRadius: 4 }}>{t.fontSize}</code>
                </td>
                <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                  <code style={{ fontFamily: MONO, fontSize: 12, color: '#374151', background: '#f3f4f6', padding: '2px 7px', borderRadius: 4 }}>{t.lineHeight}</code>
                </td>
                <td style={{ ...TD, color: '#374151' }}>{t.weight}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>

    <div style={SUB_HEADER}>Spacing &amp; Shape Tokens</div>
    <div style={TABLE_WRAP}>
      <table style={BASE_TABLE}>
        <thead>
          <tr>{['PROPERTY', 'ELEMENT', 'SM-80', 'MD-120', 'LG-160'].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {SPACING_TOKENS.map((t, idx) => (
            <tr key={idx} style={{ background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
              <td style={{ ...TD, whiteSpace: 'nowrap', fontWeight: 600, color: '#111827' }}>{t.property}</td>
              <td style={{ ...TD, color: '#6a6e83', whiteSpace: 'nowrap' }}>{t.element}</td>
              {[t.sm, t.md, t.lg].map((val, i) => (
                <td key={i} style={{ ...TD, whiteSpace: 'nowrap' }}>
                  <code style={{ fontFamily: MONO, fontSize: 12, color: '#374151', background: '#f3f4f6', padding: '2px 7px', borderRadius: 4 }}>{val}</code>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// ─── Properties Table ─────────────────────────────────────────────────────────

const PropertiesTable = () => (
  <div style={{ overflowX: 'auto', margin: '0 0 40px' }}>
    <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif', fontSize: 13, background: '#ffffff', border: '1px solid #ebecef', borderRadius: 12, overflow: 'hidden' }}>
      <thead>
        <tr>
          {['PROPERTY', 'TYPE', 'DEFAULT', 'DESCRIPTION'].map(h => (
            <th key={h} style={{ textAlign: 'left', padding: '12px 16px', borderBottom: '1px solid #ebecef', color: '#6a6e83', fontSize: 11, fontWeight: 800, letterSpacing: '0.06em', whiteSpace: 'nowrap', background: '#fbfbfd' }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {PROPS.map((p, idx) => (
          <tr key={p.name} style={{ background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
            <td style={{ padding: '12px 16px', borderBottom: '1px solid #f0f1f4', whiteSpace: 'nowrap', verticalAlign: 'top' }}>
              <code style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: '#802ceb', background: '#f5f4fb', padding: '2px 7px', borderRadius: 5, border: '1px solid #e4dff8' }}>{p.name}</code>
            </td>
            <td style={{ padding: '12px 16px', borderBottom: '1px solid #f0f1f4', whiteSpace: 'nowrap', verticalAlign: 'top' }}>
              <code style={{ fontFamily: MONO, fontSize: 12, color: '#374151', background: '#f3f4f6', padding: '2px 7px', borderRadius: 5 }}>{p.type}</code>
            </td>
            <td style={{ padding: '12px 16px', borderBottom: '1px solid #f0f1f4', whiteSpace: 'nowrap', verticalAlign: 'top' }}>
              {p.defaultVal === '—' ? (
                <span style={{ color: '#9ca3af', fontSize: 13 }}>—</span>
              ) : (
                <code style={{ fontFamily: MONO, fontSize: 12, color: '#065f46', background: '#d1fae5', padding: '2px 7px', borderRadius: 5 }}>{p.defaultVal}</code>
              )}
            </td>
            <td style={{ padding: '12px 16px', borderBottom: '1px solid #f0f1f4', color: '#374151', lineHeight: '20px', verticalAlign: 'top', minWidth: 280 }}>{p.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ─── Anatomy Diagram ──────────────────────────────────────────────────────────

const BADGE_COLOR = '#E63559';

const ANATOMY_PARTS = [
  { letter: 'A', name: 'Label',              desc: 'ข้อความบอกว่า field นี้รับข้อมูลอะไร' },
  { letter: 'B', name: 'Label Remark',        desc: '"(optional)" หรือข้อความเสริมข้าง label' },
  { letter: 'C', name: 'Placeholder / Value', desc: 'Hint text ตอนยังไม่มีค่า หรือ ข้อความที่ผู้ใช้พิมพ์ (รองรับหลายบรรทัด)' },
  { letter: 'D', name: 'Action Bar',          desc: 'แถบล่างภายใน textarea — มี divider คั่น มี counter และ icon buttons' },
  { letter: 'E', name: 'Counter',             desc: 'Pill แสดงจำนวนตัวอักษรและจำนวนสูงสุด เช่น "12 / 200"' },
  { letter: 'F', name: 'Action Icons',        desc: 'Icon buttons (CTA) ในแถบ action bar เช่น Bold, Align icon' },
  { letter: 'G', name: 'Helper / Error Text', desc: 'ข้อความช่วยเหลือใต้ textarea หรือ error message เมื่อสถานะ Invalid' },
];

// SVG Anatomy:
//  • A, B, C, G badges on LEFT column  — horizontal/angled lines to left-side elements
//  • D, E, F badges float BELOW the component at each element's x — vertical rise lines
//    This guarantees zero line crossings.
const AnatomyDiagram = () => {
  const SVG_W = 700;
  const SVG_H = 310;

  // TextArea mockup — 320px centered in 700px viewBox
  const FO_X = 190;
  const FO_Y = 55;
  const FO_W = 320;

  // Key y-coordinates
  const LABEL_Y   = FO_Y + 10;           // 65  — label text vertical center
  const BOX_Y     = FO_Y + 20 + 6;       // 81  — top of textarea box
  const TEXT_Y    = BOX_Y + 12 + 12;     // 105 — placeholder text center (12 pad + 12 = half of 24px line-height)
  const DIVIDER_Y = BOX_Y + 148 - 40;   // 189 — action bar top divider line
  const ACTION_Y  = DIVIDER_Y + 1 + 20; // 210 — action bar content center
  const BOX_BOT   = BOX_Y + 148;        // 229 — bottom of textarea box
  const HELPER_Y  = BOX_BOT + 4 + 10;   // 243 — helper text center

  // Key x-coordinates
  const X_LABEL   = FO_X;               // 190 — label left edge
  const X_REMARK  = FO_X + 52;          // 242 — remark text center

  // Bottom badge x positions (for D, E, F) — vertical lines rise from these
  const BOTTOM_Y  = 285;                 // bottom badge center y
  const X_D       = FO_X + FO_W / 2;    // 350 — action bar center (divider)
  const X_E       = FO_X + 30;          // 220 — counter pill center
  const X_F       = FO_X + FO_W - 42;   // 468 — action icons center

  const R  = 12;
  const LX = 24;  // left badge column x

  // Left badge y positions
  const B_Y = LABEL_Y - 28;  // 37 — label remark (above label)
  const A_Y = LABEL_Y;       // 65 — label
  const C_Y = TEXT_Y;        // 105 — placeholder/value
  const G_Y = HELPER_Y;      // 243 — helper text

  const LINE = { stroke: BADGE_COLOR, strokeWidth: 1.5, strokeDasharray: '4 3' } as const;
  const DOT  = { r: 3, fill: BADGE_COLOR } as const;
  const BTXT = {
    textAnchor: 'middle' as const,
    dominantBaseline: 'central' as const,
    fill: '#fff',
    fontSize: 10,
    fontWeight: 800,
    fontFamily: 'system-ui, sans-serif',
  };

  return (
    <div style={{ margin: '0 0 48px' }}>

      <svg width="100%" viewBox={`0 0 ${SVG_W} ${SVG_H}`} style={{ display: 'block' }}>

        {/* Canvas background */}
        <rect x={0} y={0} width={SVG_W} height={SVG_H} rx={16} fill="#F4F5F7" />

        {/* ── TextArea mockup (rendered first so lines/badges draw on top) ── */}
        <foreignObject x={FO_X} y={FO_Y} width={FO_W} height={SVG_H - FO_Y - 24}>
          <div style={{ fontFamily: 'Sarabun, sans-serif', width: FO_W, boxSizing: 'border-box' }}>

            {/* Label row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}>
              <span style={{ fontSize: 14, fontWeight: 500, lineHeight: '20px', color: '#6A6E83' }}>Label</span>
              <span style={{ fontSize: 14, fontWeight: 400, lineHeight: '20px', color: '#9A9DAD' }}>(optional)</span>
            </div>

            {/* Textarea box */}
            <div style={{
              border: '1px solid #EBECEF',
              borderRadius: 20,
              background: '#FFFFFF',
              display: 'flex',
              flexDirection: 'column',
              height: 148,
              boxSizing: 'border-box',
              overflow: 'hidden',
            }}>
              {/* Text body */}
              <div style={{ flex: 1, padding: '12px 12px 0 12px' }}>
                <span style={{ fontSize: 16, fontWeight: 500, lineHeight: '24px', color: '#9A9DAD' }}>
                  Placeholder
                </span>
              </div>

              {/* Action bar */}
              <div style={{
                borderTop: '1px solid #EBECEF',
                display: 'flex',
                alignItems: 'center',
                padding: '8px 12px',
                height: 40,
                boxSizing: 'border-box',
                gap: 8,
              }}>
                {/* Counter pill */}
                <div style={{
                  background: '#F8F8F9',
                  border: '1px solid #EBECEF',
                  borderRadius: 4,
                  padding: '0 6px',
                  fontSize: 12,
                  fontWeight: 500,
                  lineHeight: '22px',
                  color: '#6A6E83',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}>
                  12/200
                </div>
                <div style={{ flex: 1 }} />
                {/* Icon buttons (simplified as SVG glyphs) */}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
                  <path d="M5 4h4.5a2 2 0 010 4H5V4zm0 4h5a2 2 0 010 4H5V8z" stroke="#9A9DAD" strokeWidth="1.4" strokeLinejoin="round" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
                  <path d="M3 4h10M3 8h10M3 12h6" stroke="#9A9DAD" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            {/* Helper text */}
            <div style={{ marginTop: 4, fontSize: 14, fontWeight: 500, lineHeight: '20px', color: '#6A6E83' }}>
              Helper text
            </div>
          </div>
        </foreignObject>

        {/* ── LEFT callout lines ── */}

        {/* B → remark "(optional)" — angled down-right */}
        <line x1={LX + R} y1={B_Y} x2={X_REMARK} y2={LABEL_Y} {...LINE} />
        <circle cx={X_REMARK} cy={LABEL_Y} {...DOT} />

        {/* A → label left edge — horizontal */}
        <line x1={LX + R} y1={A_Y} x2={X_LABEL} y2={LABEL_Y} {...LINE} />
        <circle cx={X_LABEL} cy={LABEL_Y} {...DOT} />

        {/* C → textarea body left edge — horizontal */}
        <line x1={LX + R} y1={C_Y} x2={FO_X} y2={TEXT_Y} {...LINE} />
        <circle cx={FO_X} cy={TEXT_Y} {...DOT} />

        {/* G → helper text left edge — horizontal */}
        <line x1={LX + R} y1={G_Y} x2={X_LABEL} y2={HELPER_Y} {...LINE} />
        <circle cx={X_LABEL} cy={HELPER_Y} {...DOT} />

        {/* ── BOTTOM rise lines — each badge at element's x, rises straight up ── */}

        {/* D → action bar divider — vertical rise */}
        <line x1={X_D} y1={BOTTOM_Y - R} x2={X_D} y2={DIVIDER_Y} {...LINE} />
        <circle cx={X_D} cy={DIVIDER_Y} {...DOT} />

        {/* E → counter pill — vertical rise */}
        <line x1={X_E} y1={BOTTOM_Y - R} x2={X_E} y2={ACTION_Y} {...LINE} />
        <circle cx={X_E} cy={ACTION_Y} {...DOT} />

        {/* F → action icons — vertical rise */}
        <line x1={X_F} y1={BOTTOM_Y - R} x2={X_F} y2={ACTION_Y} {...LINE} />
        <circle cx={X_F} cy={ACTION_Y} {...DOT} />

        {/* ── LEFT badges ── */}
        <circle cx={LX} cy={B_Y} r={R} fill={BADGE_COLOR} />
        <text x={LX} y={B_Y} {...BTXT}>B</text>

        <circle cx={LX} cy={A_Y} r={R} fill={BADGE_COLOR} />
        <text x={LX} y={A_Y} {...BTXT}>A</text>

        <circle cx={LX} cy={C_Y} r={R} fill={BADGE_COLOR} />
        <text x={LX} y={C_Y} {...BTXT}>C</text>

        <circle cx={LX} cy={G_Y} r={R} fill={BADGE_COLOR} />
        <text x={LX} y={G_Y} {...BTXT}>G</text>

        {/* ── BOTTOM badges — each at element's x, all at BOTTOM_Y ── */}
        <circle cx={X_E} cy={BOTTOM_Y} r={R} fill={BADGE_COLOR} />
        <text x={X_E} y={BOTTOM_Y} {...BTXT}>E</text>

        <circle cx={X_D} cy={BOTTOM_Y} r={R} fill={BADGE_COLOR} />
        <text x={X_D} y={BOTTOM_Y} {...BTXT}>D</text>

        <circle cx={X_F} cy={BOTTOM_Y} r={R} fill={BADGE_COLOR} />
        <text x={X_F} y={BOTTOM_Y} {...BTXT}>F</text>

      </svg>

      {/* ── Legend grid ── */}
      <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 10 }}>
        {ANATOMY_PARTS.map((p) => (
          <div key={p.letter} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, background: '#ffffff', border: '1px solid #EBECEF', borderRadius: 10, padding: '10px 14px' }}>
            <div style={{ width: 22, height: 22, borderRadius: '50%', background: BADGE_COLOR, color: '#fff', fontFamily: 'system-ui, sans-serif', fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1, boxShadow: '0 1px 4px rgba(0,0,0,0.18)' }}>
              {p.letter}
            </div>
            <div>
              <div style={{ fontFamily: 'system-ui, sans-serif', fontSize: 13, fontWeight: 700, color: '#1b1d22', marginBottom: 2 }}>{p.name}</div>
              <span style={{ fontFamily: 'system-ui, sans-serif', fontSize: 12, color: '#6a6e83', lineHeight: '18px' }}>{p.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Meta ─────────────────────────────────────────────────────────────────────

const meta = {
  title: 'Forms and Input/Text Area',
  component: TextArea,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `## Overview
Text Area ใช้สำหรับรับข้อมูลข้อความหลายบรรทัดจากผู้ใช้

ใช้ Text Area เมื่อต้องการรับข้อความยาว เช่น ความคิดเห็น, รายละเอียด, หมายเหตุ ที่ไม่สามารถจำกัดเป็น single-line ได้

## Anatomy
- \`Label\` **must have**: ข้อความบอกว่า field นี้คืออะไร
- \`Textarea container\` **must have**: กล่องหลัก — border, background, borderRadius ตาม size
- \`Placeholder / Value\` **must have**: hint text ตอนยังไม่มีค่า หรือ ข้อความที่พิมพ์
- \`Action bar\` optional: แถบล่างภายใน textarea — มี counter pill และ icon buttons
- \`Helper / Error text\` **must have**: ข้อความใต้ field — helper text ปกติ หรือ error message ตอน invalid

`,
      },
      page: () => (
        <>
          <Title />
          <Description />

          {/* ── Anatomy ── */}
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1b1d22', margin: '48px 0 8px', fontFamily: 'system-ui, sans-serif', paddingBottom: 12, borderBottom: '1px solid #ebecef' }}>
            Anatomy
          </h2>
          <p style={{ fontSize: 14, color: '#6a6e83', margin: '0 0 20px', fontFamily: 'system-ui, sans-serif', lineHeight: '22px' }}>
            แต่ละส่วนของ <code style={{ fontFamily: 'monospace', fontSize: 13, background: '#f5f4fb', color: '#802ceb', padding: '1px 6px', borderRadius: 4 }}>TextArea</code> — badge <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><span style={{ width: 16, height: 16, borderRadius: '50%', background: '#E63559', display: 'inline-block', verticalAlign: 'middle' }} /></span> ชี้แต่ละ element พร้อมคำอธิบายด้านล่าง
          </p>
          <AnatomyDiagram />

          {/* ── Properties Table ── */}
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1b1d22', margin: '48px 0 8px', fontFamily: 'system-ui, sans-serif', paddingBottom: 12, borderBottom: '1px solid #ebecef' }}>
            Properties Table
          </h2>
          <p style={{ fontSize: 14, color: '#6a6e83', margin: '0 0 20px', fontFamily: 'system-ui, sans-serif', lineHeight: '22px' }}>
            All available props for the <code style={{ fontFamily: 'monospace', fontSize: 13, background: '#f5f4fb', color: '#802ceb', padding: '1px 6px', borderRadius: 4 }}>TextArea</code> component.
          </p>
          <PropertiesTable />

          {/* ── Design Tokens ── */}
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1b1d22', margin: '48px 0 8px', fontFamily: 'system-ui, sans-serif', paddingBottom: 12, borderBottom: '1px solid #ebecef' }}>
            Design Tokens
          </h2>
          <p style={{ fontSize: 14, color: '#6a6e83', margin: '0 0 4px', fontFamily: 'system-ui, sans-serif', lineHeight: '22px' }}>
            Design tokens ที่ใช้ใน <code style={{ fontFamily: 'monospace', fontSize: 13, background: '#f5f4fb', color: '#802ceb', padding: '1px 6px', borderRadius: 4 }}>TextArea</code> แบ่งตาม Color, Typography และ Spacing &amp; Shape
          </p>
          <DesignTokensTable />

          {/* ── Component Playground ── */}
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1b1d22', margin: '48px 0 8px', fontFamily: 'system-ui, sans-serif', paddingBottom: 12, borderBottom: '1px solid #ebecef' }}>
            Component Playground
          </h2>
          <p style={{ fontSize: 14, color: '#6a6e83', margin: '0 0 20px', fontFamily: 'system-ui, sans-serif', lineHeight: '22px' }}>
            ปรับแต่งทุก prop แบบ real-time ผ่าน Controls panel ด้านล่าง
          </p>
          <Story of={ComponentPlayground} />

          <Stories title="States" includePrimary={true} />
        </>
      ),
    },
  },
  argTypes: {
    state: {
      control: 'select',
      options: ['Idle', 'Active', 'Filled', 'Invalid', 'Disabled', 'Skeleton'],
      description: 'Visual state of the textarea',
      table: { category: 'State' },
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      description: 'Size variant — Sm-80 / Md-120 / Lg-160',
      table: { category: 'State' },
    },
    label: {
      control: 'text',
      description: 'Label text above the textarea',
      table: { category: 'Content' },
    },
    labelRemark: {
      control: 'text',
      description: 'Supplementary text next to label',
      table: { category: 'Content' },
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text inside the textarea',
      table: { category: 'Content' },
    },
    value: {
      control: 'text',
      description: 'Current text value',
      table: { category: 'Content' },
    },
    helperText: {
      control: 'text',
      description: 'Helper text shown below (hidden when Invalid)',
      table: { category: 'Content' },
    },
    errorText: {
      control: 'text',
      description: 'Error message shown when state = Invalid',
      table: { category: 'Content' },
    },
    showActionBar: {
      control: 'boolean',
      description: 'Show action bar at bottom of textarea',
      table: { category: 'Action Bar' },
    },
    showCounter: {
      control: 'boolean',
      description: 'Show character counter pill in action bar',
      table: { category: 'Action Bar' },
    },
    currentCount: {
      control: { type: 'number', min: 0 },
      description: 'Current character count',
      table: { category: 'Action Bar' },
    },
    maxCount: {
      control: { type: 'number', min: 1 },
      description: 'Maximum character count',
      table: { category: 'Action Bar' },
    },
    showActionIcons: {
      control: 'boolean',
      description: 'Show CTA icon buttons in action bar',
      table: { category: 'Action Bar' },
    },
  },
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof TextArea>;

// ─── Stories ──────────────────────────────────────────────────────────────────

export const ComponentPlayground: Story = {
  name: 'Playground',
  args: {
    label: 'Label',
    labelRemark: '(optional)',
    placeholder: 'Placeholder',
    helperText: 'Helper text',
    state: 'Idle',
    size: 'md',
    showActionBar: true,
    showCounter: true,
    currentCount: 12,
    maxCount: 200,
    showActionIcons: true,
  },
};

export const Idle: Story = {
  args: { label: 'Label', placeholder: 'Placeholder', helperText: 'Helper text', state: 'Idle' },
};

export const Active: Story = {
  args: { label: 'Label', placeholder: 'Placeholder', helperText: 'Helper text', state: 'Active' },
};

export const Filled: Story = {
  args: { label: 'Label', value: 'ข้อความที่กรอกแล้ว\nสามารถมีหลายบรรทัดได้', helperText: 'Helper text', state: 'Filled' },
};

export const Invalid: Story = {
  args: { label: 'Label', placeholder: 'Placeholder', errorText: 'ข้อความแสดงข้อผิดพลาด', state: 'Invalid' },
};

export const Disabled: Story = {
  args: { label: 'Label', placeholder: 'Placeholder', helperText: 'Helper text', state: 'Disabled' },
};

export const Skeleton: Story = {
  args: { label: 'Label', state: 'Skeleton' },
};
