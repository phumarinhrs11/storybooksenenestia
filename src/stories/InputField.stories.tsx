import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Title, Description, Story, Stories } from '@storybook/addon-docs/blocks';

import { InputField, type InputFieldProps, type InputFieldState, type InputFieldSize, type InputFieldTrailingIcon } from './InputField';

// ─── Properties Table data ────────────────────────────────────────────────────

type PropRow = {
  name: string;
  type: string;
  defaultVal: string;
  description: string;
};

const PROPS: PropRow[] = [
  { name: 'label',                type: 'string',                               defaultVal: '—',            description: 'ข้อความ label ที่แสดงเหนือช่อง input' },
  { name: 'labelRemark',          type: 'string',                               defaultVal: '—',            description: 'ข้อความเสริมข้าง label เช่น "(optional)" เพื่อบอกว่าไม่บังคับกรอก' },
  { name: 'placeholder',          type: 'string',                               defaultVal: '"Placeholder"', description: 'ข้อความตัวอย่างที่แสดงในช่อง input เมื่อยังไม่มีการกรอกข้อมูล' },
  { name: 'value',                type: 'string',                               defaultVal: '—',            description: 'ค่าข้อความปัจจุบันที่อยู่ใน input ถ้าส่งค่าว่างจะแสดง placeholder แทน' },
  { name: 'onChange',             type: '(value: string) => void',              defaultVal: '—',            description: 'ฟังก์ชันที่ถูกเรียกเมื่อผู้ใช้พิมพ์ข้อความ รับค่า string ใหม่เป็น argument' },
  { name: 'helperText',           type: 'string',                               defaultVal: '—',            description: 'ข้อความช่วยเหลือที่แสดงใต้ช่อง input ในสถานะปกติ (ไม่ใช่ invalid)' },
  { name: 'errorText',            type: 'string',                               defaultVal: '—',            description: 'ข้อความแสดงข้อผิดพลาดที่แสดงใต้ช่อง input เมื่อ state เป็น invalid' },
  { name: 'state',                type: 'InputFieldState',                      defaultVal: '"Idle"',        description: 'สถานะภาพของ input ที่กำหนด สี border, พื้นหลัง และ shadow ของ component' },
  { name: 'size',                 type: '"sm" | "md" | "lg"',                   defaultVal: '"md"',          description: 'ขนาดของ input: sm = สูง 32px, md = สูง 40px, lg = สูง 48px' },
  { name: 'leadingDropdownText',  type: 'string',                               defaultVal: '—',            description: 'ข้อความสำหรับ dropdown ด้านซ้าย เช่น "TH" ถ้าไม่ส่งจะซ่อน leading dropdown' },
  { name: 'leadingIcon',          type: 'boolean',                              defaultVal: '—',            description: 'แสดงไอคอนทางด้านซ้ายภายใน input field' },
  { name: 'counter',              type: '{ value: number; max: number }',       defaultVal: '—',            description: 'แสดง pill นับจำนวนตัวอักษรภายใน input เช่น 0 / 20' },
  { name: 'unit',                 type: 'string',                               defaultVal: '—',            description: 'ข้อความหน่วยที่แสดงภายในด้านขวาของ input เช่น "กก.", "Unit"' },
  { name: 'trailingIcon',         type: 'InputFieldTrailingIcon',               defaultVal: '—',            description: 'ไอคอนเดี่ยวด้านขวาของ input จะถูกละเว้นเมื่อมีการส่ง trailingIcons' },
  { name: 'trailingIcons',        type: 'InputFieldTrailingIcon[]',             defaultVal: '—',            description: 'array ของไอคอนด้านขวา (1–2 ไอคอน) เมื่อใช้ prop นี้ trailingIcon จะถูกละเว้น' },
  { name: 'trailingIconSeparator',type: 'boolean',                              defaultVal: 'false',         description: 'แสดงเส้นแบ่งแนวตั้ง 1px ระหว่างไอคอนด้านขวา ตรงกับ Figma variant _Icon-End separator' },
];

const MONO = `'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace`;

// ─── Design Tokens Table data ─────────────────────────────────────────────────

type ColorToken = {
  tokenName: string;
  value: string;
  usage: string;
};

const COLOR_TOKENS: ColorToken[] = [
  // Border
  { tokenName: 'Grayscale.300',   value: '#CFD1D9', usage: 'เส้นขอบ — สถานะ Idle (ปกติ)' },
  { tokenName: 'OE Theme.1000',   value: '#5273A1', usage: 'เส้นขอบ — สถานะ Active / Keyboard focus' },
  { tokenName: 'OE Theme.400',    value: '#D7DFEA', usage: 'Focus ring shadow (box-shadow) รอบ input container' },
  { tokenName: 'Semantic.Error',  value: '#DB1439', usage: 'เส้นขอบ + ข้อความ Error — สถานะ Invalid ทุกแบบ' },
  { tokenName: 'Blue.500',        value: '#3B82F6', usage: 'เส้นขอบ — สถานะ Idle hover' },
  { tokenName: 'Grayscale.200',   value: '#EBECEF', usage: 'เส้นแบ่ง (divider) ระหว่าง Leading dropdown กับ input' },
  { tokenName: 'Grayscale.300',   value: '#D0D5DD', usage: 'เส้นแบ่ง Trailing icon separator (1px แนวตั้ง)' },
  // Background
  { tokenName: 'Grayscale.50',    value: '#FFFFFF', usage: 'พื้นหลัง input — สถานะ Idle / Active / Filled' },
  { tokenName: 'Grayscale.75',    value: '#F8F8F9', usage: 'พื้นหลัง input — สถานะ Hover / Counter background' },
  { tokenName: 'Grayscale.100',   value: '#F3F4F6', usage: 'พื้นหลัง input — สถานะ Disabled' },
  { tokenName: 'Grayscale.100',   value: '#EEF0F3', usage: 'Skeleton fill (label bar + input bar)' },
  // Text
  { tokenName: 'Grayscale.1300',  value: '#1B1D22', usage: 'ข้อความค่า (Value text) ภายใน input' },
  { tokenName: 'Grayscale.500',   value: '#9A9DAD', usage: 'Placeholder text / Disabled text ทุก element' },
  { tokenName: 'Grayscale.700',   value: '#6A6E83', usage: 'Label text / Helper text / Counter max text' },
  { tokenName: 'Semantic.Error',  value: '#DB1439', usage: 'Error text ใต้ input + Required asterisk (*)' },
];

type TypoToken = {
  size: string;
  element: string;
  token: string;
  fontSize: string;
  lineHeight: string;
  weight: string;
};

const TYPO_TOKENS: TypoToken[] = [
  { size: 'Sm-32', element: 'Label',       token: 'Caption/C5', fontSize: '12px', lineHeight: '18px', weight: 'Medium (500)' },
  { size: 'Sm-32', element: 'Input text',  token: 'Caption/C4', fontSize: '14px', lineHeight: '20px', weight: 'Medium (500)' },
  { size: 'Sm-32', element: 'Helper/Error',token: 'Caption/C5', fontSize: '12px', lineHeight: '18px', weight: 'Medium (500)' },
  { size: 'Md-40', element: 'Label',       token: 'Caption/C4', fontSize: '14px', lineHeight: '20px', weight: 'Medium (500)' },
  { size: 'Md-40', element: 'Input text',  token: 'Caption/C3', fontSize: '16px', lineHeight: '24px', weight: 'Medium (500)' },
  { size: 'Md-40', element: 'Helper/Error',token: 'Caption/C4', fontSize: '14px', lineHeight: '20px', weight: 'Medium (500)' },
  { size: 'Lg-48', element: 'Label',       token: 'Caption/C3', fontSize: '16px', lineHeight: '24px', weight: 'Medium (500)' },
  { size: 'Lg-48', element: 'Input text',  token: 'Caption/C3', fontSize: '16px', lineHeight: '24px', weight: 'Medium (500)' },
  { size: 'Lg-48', element: 'Helper/Error',token: 'Caption/C4', fontSize: '14px', lineHeight: '20px', weight: 'Medium (500)' },
];

type SpacingRow = {
  property: string;
  element: string;
  sm: string;
  md: string;
  lg: string;
};

const SPACING_TOKENS: SpacingRow[] = [
  { property: 'Height',         element: 'Input container', sm: '32px', md: '40px', lg: '48px' },
  { property: 'Border radius',  element: 'Input container', sm: '24px', md: '24px', lg: '24px' },
  { property: 'Padding X',      element: 'Input container', sm: '12px', md: '16px', lg: '16px' },
  { property: 'Icon size',      element: 'Leading / Trailing icon', sm: '16px', md: '20px', lg: '20px' },
  { property: 'Label icon size',element: 'Label modifier icon',     sm: '12px', md: '14px', lg: '14px' },
  { property: 'Gap (label)',    element: 'Label → Input spacing',   sm: '4px',  md: '6px',  lg: '6px'  },
  { property: 'Counter radius', element: 'Counter pill',            sm: '4px',  md: '8px',  lg: '8px'  },
];

const SUB_HEADER: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 800,
  letterSpacing: '0.08em',
  color: '#6a6e83',
  textTransform: 'uppercase',
  margin: '28px 0 10px',
  fontFamily: 'system-ui, sans-serif',
};

const TABLE_WRAP: React.CSSProperties = {
  overflowX: 'auto',
  marginBottom: 8,
};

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

// Size badge color mapping
const sizeBadge: Record<string, { bg: string; color: string; border: string }> = {
  'Sm-32': { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
  'Md-40': { bg: '#f0fdf4', color: '#166534', border: '#bbf7d0' },
  'Lg-48': { bg: '#fdf4ff', color: '#7e22ce', border: '#e9d5ff' },
};

const DesignTokensTable = () => (
  <div style={{ margin: '0 0 40px' }}>

    {/* ── Color Tokens ── */}
    <div style={SUB_HEADER}>Color Tokens</div>
    <div style={TABLE_WRAP}>
      <table style={BASE_TABLE}>
        <thead>
          <tr>
            {['TOKEN NAME', 'SWATCH', 'HEX VALUE', 'USAGE'].map((h) => (
              <th key={h} style={TH}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COLOR_TOKENS.map((t, idx) => (
            <tr key={`${t.tokenName}-${idx}`} style={{ background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
              <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                <span style={{
                  display: 'inline-flex', alignItems: 'center',
                  padding: '3px 9px', borderRadius: 7,
                  border: '1px solid #eef2ff', background: '#f8fafc',
                  color: '#374151', fontWeight: 700, fontSize: 12,
                  fontFamily: MONO,
                }}>
                  {t.tokenName}
                </span>
              </td>
              <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                <div style={{
                  width: 44, height: 24, borderRadius: 6,
                  background: t.value, border: '1px solid rgba(0,0,0,0.08)',
                  display: 'inline-block',
                }} />
              </td>
              <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                <code style={{
                  fontFamily: MONO, fontSize: 12, fontWeight: 600,
                  color: '#111827', background: '#f3f4f6',
                  padding: '2px 7px', borderRadius: 4,
                }}>
                  {t.value.toUpperCase()}
                </code>
              </td>
              <td style={{ ...TD, color: '#374151', lineHeight: '20px' }}>{t.usage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* ── Typography Tokens ── */}
    <div style={SUB_HEADER}>Typography Tokens</div>
    <div style={TABLE_WRAP}>
      <table style={BASE_TABLE}>
        <thead>
          <tr>
            {['SIZE', 'ELEMENT', 'TOKEN', 'FONT SIZE', 'LINE HEIGHT', 'WEIGHT'].map((h) => (
              <th key={h} style={TH}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {TYPO_TOKENS.map((t, idx) => {
            const badge = sizeBadge[t.size];
            return (
              <tr key={idx} style={{ background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
                <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center',
                    padding: '3px 9px', borderRadius: 7,
                    border: `1px solid ${badge.border}`, background: badge.bg,
                    color: badge.color, fontWeight: 700, fontSize: 12,
                    fontFamily: 'system-ui, sans-serif',
                  }}>
                    {t.size}
                  </span>
                </td>
                <td style={{ ...TD, color: '#374151', fontWeight: 500 }}>{t.element}</td>
                <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                  <code style={{
                    fontFamily: MONO, fontSize: 12, fontWeight: 700,
                    color: '#802ceb', background: '#f5f4fb',
                    padding: '2px 7px', borderRadius: 5, border: '1px solid #e4dff8',
                  }}>
                    {t.token}
                  </code>
                </td>
                <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                  <code style={{ fontFamily: MONO, fontSize: 12, color: '#374151', background: '#f3f4f6', padding: '2px 7px', borderRadius: 4 }}>
                    {t.fontSize}
                  </code>
                </td>
                <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                  <code style={{ fontFamily: MONO, fontSize: 12, color: '#374151', background: '#f3f4f6', padding: '2px 7px', borderRadius: 4 }}>
                    {t.lineHeight}
                  </code>
                </td>
                <td style={{ ...TD, color: '#374151' }}>{t.weight}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>

    {/* ── Spacing & Shape Tokens ── */}
    <div style={SUB_HEADER}>Spacing &amp; Shape Tokens</div>
    <div style={TABLE_WRAP}>
      <table style={BASE_TABLE}>
        <thead>
          <tr>
            {['PROPERTY', 'ELEMENT', 'SM-32', 'MD-40', 'LG-48'].map((h) => (
              <th key={h} style={TH}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SPACING_TOKENS.map((t, idx) => (
            <tr key={idx} style={{ background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
              <td style={{ ...TD, whiteSpace: 'nowrap', fontWeight: 600, color: '#111827' }}>{t.property}</td>
              <td style={{ ...TD, color: '#6a6e83', whiteSpace: 'nowrap' }}>{t.element}</td>
              {[t.sm, t.md, t.lg].map((val, i) => (
                <td key={i} style={{ ...TD, whiteSpace: 'nowrap' }}>
                  <code style={{ fontFamily: MONO, fontSize: 12, color: '#374151', background: '#f3f4f6', padding: '2px 7px', borderRadius: 4 }}>
                    {val}
                  </code>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// ─── Anatomy Diagram ──────────────────────────────────────────────────────────

const BADGE_COLOR = '#E63559';

const ANATOMY_PARTS = [
  { letter: 'A', name: 'Label',               desc: 'ข้อความบอกว่า field นี้รับข้อมูลอะไร' },
  { letter: 'B', name: 'Label Remark',         desc: '"(optional)" หรือข้อความเสริมข้าง label เพื่อบอกว่ากรอกหรือไม่บังคับ' },
  { letter: 'C', name: 'Leading Icon',         desc: 'Icon ประกอบด้านซ้ายภายใน input เช่น search, user icon' },
  { letter: 'D', name: 'Placeholder / Value',  desc: 'Hint text ตอนยังไม่มีค่า หรือ ค่าที่ผู้ใช้พิมพ์' },
  { letter: 'E', name: 'Counter',              desc: 'Pill แสดงจำนวนตัวอักษรและจำนวนสูงสุด เช่น "0 / 20"' },
  { letter: 'F', name: 'Unit',                 desc: 'ข้อความหน่วยภายใน input เช่น "กก.", "Unit", "%"' },
  { letter: 'G', name: 'Trailing Icon',        desc: 'Clear (×), password toggle, หรือ action icon ด้านขวา รองรับ separator และ 1–2 icons' },
  { letter: 'H', name: 'Helper / Error Text',  desc: 'ข้อความช่วยเหลือใต้ input หรือ error message เมื่อสถานะ invalid' },
];

// SVG anatomy:
//  • A, B, C, H badges on LEFT column  — horizontal/angled lines to left-side parts
//  • D, E, F, G badges float ABOVE the component at each element's x  — vertical drop lines
//    This guarantees zero line crossings.
const AnatomyDiagram = () => {
  // ── SVG coordinate system ────────────────────────────────────────────────
  // SVG renders at width=100% (fills page). viewBox=700 wide.
  // InputField = 320px (exact Figma node 235-1462 width), centered: FO_X=190, 190+320/2=350=700/2
  const SVG_W = 700;
  const SVG_H = 192;

  // InputField mockup — 320px (Figma), centered in 700px viewBox
  const FO_X = 190;
  const FO_Y = 72;   // room for top badges at y=22
  const FO_W = 320;  // exact Figma width
  const FO_H = 84;

  // Key y-centers (SVG coords)
  const LABEL_Y   = FO_Y + 9;
  const INPUT_TOP = FO_Y + 18 + 4;
  const INPUT_Y   = FO_Y + 18 + 4 + 16;
  const INPUT_BOT = FO_Y + 18 + 4 + 32;
  const HELPER_Y  = FO_Y + 18 + 4 + 32 + 6 + 9;

  // Key x-positions — FO_X=190, FO_W=320
  // Inner padding=12 each side. Right-side elements from right inward:
  //   right-pad=12, trailing=16, gap=4, sep=1, gap=4, unit=28, gap=4, counter=45, gap=4
  const R_INNER       = FO_X + FO_W - 12;                         // 498
  const X_TRAIL       = R_INNER - 8;                               // 490 trailing icon center
  const X_UNIT        = R_INNER - 16 - 4 - 1 - 4 - 14;           // 459 unit center
  const X_COUNT       = R_INNER - 16 - 4 - 1 - 4 - 28 - 4 - 22; // 419 counter center
  const X_ICON        = FO_X + 12 + 8;                            // 210 leading icon center
  // Placeholder: left=FO_X+12+16+4=222, right≈419-4=415, center≈319
  const X_PLACEHOLDER = FO_X + 129;                               // 319 placeholder center
  const X_LABEL       = FO_X;                                     // 190 label left edge
  const X_REMARK      = FO_X + 58;                                // 248 remark center

  // Badge geometry
  const R  = 12;
  const LX = 24;  // left badge column x
  const TOP_Y = 22; // y-center of top row badges (D, E, F, G)

  // ── Left badge y positions ──────────────────────────────────────────────
  // Min center-to-center = 2R+2 = 26px to avoid overlap.
  const A_Y = LABEL_Y;       // 81  — aligned with label row
  const B_Y = A_Y - 27;      // 54  — above label (angled line down-right to remark)
  const C_Y = INPUT_Y;       // 110 — aligned with input center
  const H_Y = HELPER_Y;      // 141 — aligned with helper row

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

      {/* ── SVG Diagram ───────────────────────────────────────────────────── */}
      <svg width="100%" viewBox={`0 0 ${SVG_W} ${SVG_H}`} style={{ display: 'block' }}>

        {/* Canvas background */}
        <rect x={0} y={0} width={SVG_W} height={SVG_H} rx={16} fill="#F4F5F7" />

        {/* ── InputField mockup rendered first so lines/badges draw on top ── */}
        <foreignObject x={FO_X} y={FO_Y} width={FO_W} height={FO_H}>
          <div style={{ fontFamily: 'Sarabun, sans-serif', width: FO_W, boxSizing: 'border-box' }}>

            {/* Label row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
              <span style={{ fontSize: 12, fontWeight: 500, lineHeight: '18px', color: '#6A6E83' }}>Label</span>
              <span style={{ fontSize: 12, fontWeight: 400, lineHeight: '18px', color: '#9A9DAD' }}>(optional)</span>
            </div>

            {/* Input container (sm — 32px height) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              height: 32,
              border: '1px solid #CFD1D9',
              borderRadius: 24,
              background: '#FFFFFF',
              padding: '0 12px',
              gap: 4,
              boxSizing: 'border-box',
            }}>
              {/* Leading icon (search) */}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
                <circle cx="7" cy="7" r="4" stroke="#9A9DAD" strokeWidth="1.5" />
                <path d="M10.5 10.5L13 13" stroke="#9A9DAD" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              {/* Placeholder */}
              <span style={{ flex: 1, fontSize: 14, fontWeight: 500, lineHeight: '20px', color: '#9A9DAD', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                Placeholder
              </span>
              {/* Counter pill */}
              <div style={{
                background: '#F8F8F9', border: '1px solid #EBECEF', borderRadius: 4,
                padding: '0 5px', fontSize: 12, fontWeight: 500, lineHeight: '20px',
                color: '#6A6E83', whiteSpace: 'nowrap', flexShrink: 0,
              }}>0 / 20</div>
              {/* Unit */}
              <span style={{ fontSize: 12, fontWeight: 500, lineHeight: '20px', color: '#6A6E83', whiteSpace: 'nowrap', flexShrink: 0 }}>Unit</span>
              {/* Trailing separator */}
              <div style={{ width: 1, height: 16, background: '#D0D5DD', flexShrink: 0 }} />
              {/* Trailing icon (×) */}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
                <path d="M4 4l8 8M12 4l-8 8" stroke="#9A9DAD" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>

            {/* Helper text */}
            <div style={{ marginTop: 6, fontSize: 12, fontWeight: 500, lineHeight: '18px', color: '#6A6E83' }}>
              This is a hint text to help user.
            </div>
          </div>
        </foreignObject>

        {/* ── LEFT callout lines (drawn on top of mockup) ── */}

        {/* B → remark "(optional)" in label row — angled down-right */}
        <line x1={LX + R} y1={B_Y} x2={X_REMARK} y2={LABEL_Y} {...LINE} />
        <circle cx={X_REMARK} cy={LABEL_Y} {...DOT} />

        {/* A → label left edge — horizontal */}
        <line x1={LX + R} y1={A_Y} x2={X_LABEL} y2={LABEL_Y} {...LINE} />
        <circle cx={X_LABEL} cy={LABEL_Y} {...DOT} />

        {/* C → leading icon center — horizontal */}
        <line x1={LX + R} y1={C_Y} x2={X_ICON} y2={INPUT_Y} {...LINE} />
        <circle cx={X_ICON} cy={INPUT_Y} {...DOT} />

        {/* H → helper text left edge — horizontal */}
        <line x1={LX + R} y1={H_Y} x2={X_LABEL} y2={HELPER_Y} {...LINE} />
        <circle cx={X_LABEL} cy={HELPER_Y} {...DOT} />

        {/* ── TOP drop lines — each badge floats above its element, line drops straight down ── */}

        {/* D → placeholder center — vertical drop to INPUT_TOP */}
        <line x1={X_PLACEHOLDER} y1={TOP_Y + R} x2={X_PLACEHOLDER} y2={INPUT_TOP} {...LINE} />
        <circle cx={X_PLACEHOLDER} cy={INPUT_TOP} {...DOT} />

        {/* E → counter pill — vertical drop to INPUT_TOP */}
        <line x1={X_COUNT} y1={TOP_Y + R} x2={X_COUNT} y2={INPUT_TOP} {...LINE} />
        <circle cx={X_COUNT} cy={INPUT_TOP} {...DOT} />

        {/* F → unit text — vertical drop to INPUT_TOP */}
        <line x1={X_UNIT} y1={TOP_Y + R} x2={X_UNIT} y2={INPUT_TOP} {...LINE} />
        <circle cx={X_UNIT} cy={INPUT_TOP} {...DOT} />

        {/* G → trailing icon — vertical drop to INPUT_TOP */}
        <line x1={X_TRAIL} y1={TOP_Y + R} x2={X_TRAIL} y2={INPUT_TOP} {...LINE} />
        <circle cx={X_TRAIL} cy={INPUT_TOP} {...DOT} />

        {/* ── LEFT badges (column x=24) ── */}
        <circle cx={LX} cy={B_Y} r={R} fill={BADGE_COLOR} />
        <text x={LX} y={B_Y} {...BTXT}>B</text>

        <circle cx={LX} cy={A_Y} r={R} fill={BADGE_COLOR} />
        <text x={LX} y={A_Y} {...BTXT}>A</text>

        <circle cx={LX} cy={C_Y} r={R} fill={BADGE_COLOR} />
        <text x={LX} y={C_Y} {...BTXT}>C</text>

        <circle cx={LX} cy={H_Y} r={R} fill={BADGE_COLOR} />
        <text x={LX} y={H_Y} {...BTXT}>H</text>

        {/* ── TOP badges — each at element's x, all at y=TOP_Y ── */}
        <circle cx={X_PLACEHOLDER} cy={TOP_Y} r={R} fill={BADGE_COLOR} />
        <text x={X_PLACEHOLDER} y={TOP_Y} {...BTXT}>D</text>

        <circle cx={X_COUNT} cy={TOP_Y} r={R} fill={BADGE_COLOR} />
        <text x={X_COUNT} y={TOP_Y} {...BTXT}>E</text>

        <circle cx={X_UNIT} cy={TOP_Y} r={R} fill={BADGE_COLOR} />
        <text x={X_UNIT} y={TOP_Y} {...BTXT}>F</text>

        <circle cx={X_TRAIL} cy={TOP_Y} r={R} fill={BADGE_COLOR} />
        <text x={X_TRAIL} y={TOP_Y} {...BTXT}>G</text>

      </svg>

      {/* ── Legend grid ───────────────────────────────────────────────────── */}
      <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 10 }}>
        {ANATOMY_PARTS.map((p) => (
          <div key={p.letter} style={{
            display: 'flex', alignItems: 'flex-start', gap: 10,
            background: '#ffffff', border: '1px solid #EBECEF', borderRadius: 10, padding: '10px 14px',
          }}>
            <div style={{
              width: 22, height: 22, borderRadius: '50%', background: BADGE_COLOR,
              color: '#fff', fontFamily: 'system-ui, sans-serif', fontSize: 11, fontWeight: 800,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, marginTop: 1, boxShadow: '0 1px 4px rgba(0,0,0,0.18)',
            }}>
              {p.letter}
            </div>
            <div>
              <div style={{ fontFamily: 'system-ui, sans-serif', fontSize: 13, fontWeight: 700, color: '#1b1d22', marginBottom: 2 }}>
                {p.name}
              </div>
              <span style={{ fontFamily: 'system-ui, sans-serif', fontSize: 12, color: '#6a6e83', lineHeight: '18px' }}>
                {p.desc}
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

const PropertiesTable = () => (
  <div style={{ overflowX: 'auto', margin: '0 0 40px' }}>
    <table
      style={{
        width: '100%',
        borderCollapse: 'collapse',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
        fontSize: 13,
        background: '#ffffff',
        border: '1px solid #ebecef',
        borderRadius: 12,
        overflow: 'hidden',
      }}
    >
      <thead>
        <tr>
          {['PROPERTY', 'TYPE', 'DEFAULT', 'DESCRIPTION'].map((h) => (
            <th
              key={h}
              style={{
                textAlign: 'left',
                padding: '12px 16px',
                borderBottom: '1px solid #ebecef',
                color: '#6a6e83',
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: '0.06em',
                whiteSpace: 'nowrap',
                background: '#fbfbfd',
              }}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {PROPS.map((p, idx) => (
          <tr key={p.name} style={{ background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
            {/* PROPERTY */}
            <td style={{ padding: '12px 16px', borderBottom: '1px solid #f0f1f4', whiteSpace: 'nowrap', verticalAlign: 'top' }}>
              <code
                style={{
                  fontFamily: MONO,
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#802ceb',
                  background: '#f5f4fb',
                  padding: '2px 7px',
                  borderRadius: 5,
                  border: '1px solid #e4dff8',
                }}
              >
                {p.name}
              </code>
            </td>
            {/* TYPE */}
            <td style={{ padding: '12px 16px', borderBottom: '1px solid #f0f1f4', whiteSpace: 'nowrap', verticalAlign: 'top' }}>
              <code
                style={{
                  fontFamily: MONO,
                  fontSize: 12,
                  color: '#374151',
                  background: '#f3f4f6',
                  padding: '2px 7px',
                  borderRadius: 5,
                }}
              >
                {p.type}
              </code>
            </td>
            {/* DEFAULT */}
            <td style={{ padding: '12px 16px', borderBottom: '1px solid #f0f1f4', whiteSpace: 'nowrap', verticalAlign: 'top' }}>
              {p.defaultVal === '—' ? (
                <span style={{ color: '#9ca3af', fontSize: 13 }}>—</span>
              ) : (
                <code
                  style={{
                    fontFamily: MONO,
                    fontSize: 12,
                    color: '#065f46',
                    background: '#d1fae5',
                    padding: '2px 7px',
                    borderRadius: 5,
                  }}
                >
                  {p.defaultVal}
                </code>
              )}
            </td>
            {/* DESCRIPTION */}
            <td style={{ padding: '12px 16px', borderBottom: '1px solid #f0f1f4', color: '#374151', lineHeight: '20px', verticalAlign: 'top', minWidth: 280 }}>
              {p.description}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const meta = {
  title: 'Forms and Input/Input Field',
  component: InputField,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `## Overview
อธิบายว่า Input field คืออะไร ทำหน้าที่อะไรใน UI

ใช้ Input เมื่อต้องการรับข้อมูลสั้น เช่น ชื่อ, รหัส, ตัวเลข

## Anatomy
- \`Label\` **must have**: ข้อความบอกว่า field นี้คืออะไร, required (*) หรือ optional
- \`Input container\` **must have**: กล่องหลัก — border, background, padding ตาม size
- \`Placeholder text\` **must have**: hint text ตอนยังไม่มีค่า
- \`Leading dropdown\` **must have**: เฉพาะ variant Dropdown — prefix element ด้านซ้าย
- \`Trailing icon\` **must have**: clear button, password toggle, search icon ด้านขวา
- \`Helper / Error text\` **must have**: ข้อความใต้ field — helper text ปกติ หรือ error message ตอน invalid

`,
      },
      page: () => (
        <>
          <Title />
          <Description />

          {/* ── Anatomy Diagram section ── */}
          <h2
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: '#1b1d22',
              margin: '48px 0 8px',
              fontFamily: 'system-ui, sans-serif',
              paddingBottom: 12,
              borderBottom: '1px solid #ebecef',
            }}
          >
            Anatomy
          </h2>
          <p
            style={{
              fontSize: 14,
              color: '#6a6e83',
              margin: '0 0 20px',
              fontFamily: 'system-ui, sans-serif',
              lineHeight: '22px',
            }}
          >
            แต่ละส่วนของ <code style={{ fontFamily: 'monospace', fontSize: 13, background: '#f5f4fb', color: '#802ceb', padding: '1px 6px', borderRadius: 4 }}>InputField</code> — badge <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><span style={{ width: 16, height: 16, borderRadius: '50%', background: '#E63559', display: 'inline-block', verticalAlign: 'middle' }} /></span> ชี้แต่ละ element พร้อมคำอธิบายด้านล่าง
          </p>
          <AnatomyDiagram />

          {/* ── Properties Table section ── */}
          <h2
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: '#1b1d22',
              margin: '48px 0 8px',
              fontFamily: 'system-ui, sans-serif',
              paddingBottom: 12,
              borderBottom: '1px solid #ebecef',
            }}
          >
            Properties Table
          </h2>
          <p
            style={{
              fontSize: 14,
              color: '#6a6e83',
              margin: '0 0 20px',
              fontFamily: 'system-ui, sans-serif',
              lineHeight: '22px',
            }}
          >
            All available props for the <code style={{ fontFamily: 'monospace', fontSize: 13, background: '#f5f4fb', color: '#802ceb', padding: '1px 6px', borderRadius: 4 }}>InputField</code> component.
          </p>
          <PropertiesTable />

          {/* ── Design Tokens section ── */}
          <h2
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: '#1b1d22',
              margin: '48px 0 8px',
              fontFamily: 'system-ui, sans-serif',
              paddingBottom: 12,
              borderBottom: '1px solid #ebecef',
            }}
          >
            Design Tokens
          </h2>
          <p
            style={{
              fontSize: 14,
              color: '#6a6e83',
              margin: '0 0 4px',
              fontFamily: 'system-ui, sans-serif',
              lineHeight: '22px',
            }}
          >
            Design tokens ที่ใช้ใน <code style={{ fontFamily: 'monospace', fontSize: 13, background: '#f5f4fb', color: '#802ceb', padding: '1px 6px', borderRadius: 4 }}>InputField</code> แบ่งตาม Color, Typography และ Spacing &amp; Shape
          </p>
          <DesignTokensTable />

          {/* ── Component Playground section ── */}
          <h2
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: '#1b1d22',
              margin: '48px 0 8px',
              fontFamily: 'system-ui, sans-serif',
              paddingBottom: 12,
              borderBottom: '1px solid #ebecef',
            }}
          >
            Component Playground
          </h2>
          <p
            style={{
              fontSize: 14,
              color: '#6a6e83',
              margin: '0 0 20px',
              fontFamily: 'system-ui, sans-serif',
              lineHeight: '22px',
            }}
          >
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
      options: [
        'Idle',
        'Idle hover',
        'Active',
        'Idle invalid',
        'Idle invalid hover',
        'Idle invalid active',
        'Filled',
        'Filled hover',
        'Filled active',
        'Filled invalid',
        'Filled invalid hover',
        'Filled invalid active',
        'Disable',
        'Keyboard focus',
        'Skeleton',
      ],
      description: 'Visual state of the input field',
      table: { category: 'State' },
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      description: 'Size variant — Sm-32 / Md-40 / Lg-48',
      table: { category: 'State' },
    },
    label: {
      control: 'text',
      description: 'Label text above the input',
      table: { category: 'Content' },
    },
    required: {
      table: { disable: true },
    },
    labelRemark: {
      control: 'text',
      description: 'Remark next to label, e.g. "(optional)"',
      table: { category: 'Content' },
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder hint text',
      table: { category: 'Content' },
    },
    value: {
      control: 'text',
      description: 'Current input value (filled state)',
      table: { category: 'Content' },
    },
    helperText: {
      control: 'text',
      description: 'Helper text shown below the input (non-invalid states)',
      table: { category: 'Content' },
    },
    errorText: {
      control: 'text',
      description: 'Error message shown below the input (invalid states)',
      table: { category: 'Content' },
    },
    leadingIcon: {
      control: 'boolean',
      description: 'Show leading icon inside the input',
      table: { category: 'Anatomy' },
    },
    leadingDropdownText: {
      control: 'text',
      description: 'Text for leading dropdown prefix (e.g. "TH"). Leave empty to hide.',
      table: { category: 'Anatomy' },
    },
    unit: {
      control: 'text',
      description: 'Unit label shown inside the input (e.g. "kg", "Unit")',
      table: { category: 'Anatomy' },
    },
    counter: {
      control: 'object',
      description: 'Character counter — `{ value: number, max: number }`. Set to `undefined` to hide.',
      table: { category: 'Anatomy' },
    },
    trailingIcon:  { table: { disable: true } },
    trailingIcons:         { table: { disable: true } },
    trailingIconSeparator: { table: { disable: true } },
    onChange:              { table: { disable: true } },
  },
} satisfies Meta<typeof InputField>;

export default meta;
type Story = StoryObj<typeof meta>;


/* ------------------------------------------------------------------ */
/*  Individual state stories — visible in Docs page only (not sidebar) */
/* ------------------------------------------------------------------ */

const baseArgs: Omit<InputFieldProps, 'state'> = {
  label: 'Change Text',
  required: false,
  placeholder: 'Placeholder',
  value: '',
  helperText: undefined,
  errorText: undefined,
  leadingDropdownText: undefined,
  trailingIcon: undefined,
};

const make = (state: InputFieldState, extra?: Partial<InputFieldProps>): Story => ({
  tags: ['!dev'], // hidden from sidebar, shown in Docs
  args: {
    ...baseArgs,
    state,
    ...(state.includes('invalid') ? { errorText: 'Error message' } : {}),
    ...(state.includes('Filled') ? { value: 'Main value' } : {}),
    ...(extra ?? {}),
  },
});

export const Idle: Story               = make('Idle');
export const IdleHover: Story          = make('Idle hover');
export const Active: Story             = make('Active');
export const Invalid: Story            = make('Idle invalid');
export const InvalidHover: Story       = make('Idle invalid hover');
export const InvalidActive: Story      = make('Idle invalid active');
export const Filled: Story             = make('Filled');
export const FilledHover: Story        = make('Filled hover');
export const FilledActive: Story       = make('Filled active');
export const FilledInvalid: Story      = make('Filled invalid');
export const FilledInvalidHover: Story = make('Filled invalid hover');
export const FilledInvalidActive: Story= make('Filled invalid active');
export const Disabled: Story           = make('Disable');
export const KeyboardFocus: Story      = make('Keyboard focus');
export const Skeleton: Story           = make('Skeleton');


/* ------------------------------------------------------------------ */
/*  Component Playground — mirrors the Figma config panel exactly     */
/*  Matches Figma frame `137-2141`                                    */
/* ------------------------------------------------------------------ */

const sizeDisplayMap: Record<string, InputFieldSize> = {
  'Sm-32': 'sm',
  'Md-40': 'md',
  'Lg-48': 'lg',
};

// ─── Sidebar config panel sub-components ─────────────────────────────────────

const SB_FONT = `'Sarabun', system-ui, -apple-system, sans-serif`;

/** Section label */
const SbLabel = ({ children }: { children: React.ReactNode }) => (
  <div style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6, fontFamily: SB_FONT }}>
    {children}
  </div>
);

/** Styled select */
const SbSelect = ({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) => (
  <div style={{ position: 'relative', marginBottom: 14 }}>
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{
        width: '100%', appearance: 'none', border: '1px solid #e5e7eb', borderRadius: 8,
        padding: '7px 32px 7px 10px', fontSize: 13, fontWeight: 500, color: '#111827',
        background: '#f9fafb', cursor: 'pointer', fontFamily: SB_FONT, outline: 'none',
      }}
    >
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
    <span style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#6b7280', fontSize: 9 }}>▼</span>
  </div>
);

/** Toggle row */
const SbToggle = ({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
    <span style={{ fontSize: 13, fontWeight: 500, color: '#374151', fontFamily: SB_FONT }}>{label}</span>
    <div
      onClick={() => onChange(!value)}
      style={{
        width: 36, height: 20, borderRadius: 999, cursor: 'pointer', flexShrink: 0,
        background: value ? '#802ceb' : '#d1d5db',
        position: 'relative', transition: 'background 0.2s',
      }}
    >
      <div style={{
        position: 'absolute', top: 2, left: value ? 18 : 2, width: 16, height: 16,
        borderRadius: '50%', background: '#fff', transition: 'left 0.2s',
        boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
      }} />
    </div>
  </div>
);

/** Text input row */
const SbTextInput = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => (
  <div style={{ marginBottom: 14 }}>
    <div style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6, fontFamily: SB_FONT }}>{label}</div>
    <input
      type="text"
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{
        width: '100%', border: '1px solid #e5e7eb', borderRadius: 8, padding: '7px 10px',
        fontSize: 13, fontWeight: 500, color: '#111827', background: '#f9fafb',
        fontFamily: SB_FONT, outline: 'none', boxSizing: 'border-box',
      }}
    />
  </div>
);

/** Divider */
const SbDivider = () => <div style={{ borderTop: '1px solid #f0f1f4', margin: '12px 0' }} />;

// ─── Playground with built-in sidebar ────────────────────────────────────────

const ALL_STATES: InputFieldState[] = [
  'Idle', 'Idle hover', 'Active',
  'Idle invalid', 'Idle invalid hover', 'Idle invalid active',
  'Filled', 'Filled hover', 'Filled active',
  'Filled invalid', 'Filled invalid hover', 'Filled invalid active',
  'Disable', 'Keyboard focus', 'Skeleton',
];

const PlaygroundWithSidebar = () => {
  const [size, setSize]               = useState('Sm-32');
  const [state, setState]             = useState<InputFieldState>('Idle');
  const [leading, setLeading]         = useState('None');
  const [showLabel, setShowLabel]     = useState(true);
  const [showRemark, setShowRemark]   = useState(true);
  const [iconStart, setIconStart]     = useState(true);
  const [iconEnd, setIconEnd]         = useState(true);
  const [iconEndVal, setIconEndVal]   = useState('2 with separator');
  const [placeholder, setPlaceholder] = useState('Placeholder');
  const [helperText, setHelperText]   = useState(true);
  const [showUnit, setShowUnit]       = useState(true);
  const [showCounter, setShowCounter] = useState(true);

  const isInvalid    = state.includes('invalid');
  const isFilled     = state.includes('Filled');
  const iconCount    = iconEndVal === '1' ? 1 : 2;
  const hasSeparator = iconEndVal === '2 with separator';
  const allIcons: InputFieldTrailingIcon[] = ['clear', 'search'];

  return (
    <div style={{ display: 'flex', border: '1px solid #e5e7eb', borderRadius: 12, overflow: 'hidden', minHeight: 360, background: '#fff' }}>

      {/* ── Preview area ── */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F8F8F9', padding: 48 }}>
        <InputField
          size={sizeDisplayMap[size] ?? 'sm'}
          state={state}
          label={showLabel ? 'Change Text' : ''}
          labelRemark={showRemark ? '(optional)' : undefined}
          placeholder={placeholder || 'Placeholder'}
          value={isFilled ? 'Main value' : ''}
          leadingIcon={iconStart || undefined}
          leadingDropdownText={leading === 'Dropdown' ? 'TH' : undefined}
          trailingIcons={iconEnd ? allIcons.slice(0, iconCount) : undefined}
          trailingIconSeparator={iconEnd ? hasSeparator : false}
          helperText={helperText && !isInvalid ? 'This is a hint text to help user.' : undefined}
          errorText={isInvalid && helperText ? 'Error message' : undefined}
          unit={showUnit ? 'Unit' : undefined}
          counter={showCounter ? { value: 0, max: 20 } : undefined}
        />
      </div>

      {/* ── Config sidebar ── */}
      <div style={{ width: 220, borderLeft: '1px solid #e5e7eb', background: '#ffffff', padding: '20px 16px', overflowY: 'auto', flexShrink: 0 }}>

        <SbLabel>Size</SbLabel>
        <SbSelect value={size} onChange={setSize} options={['Sm-32', 'Md-40', 'Lg-48']} />

        <SbLabel>State</SbLabel>
        <SbSelect value={state} onChange={v => setState(v as InputFieldState)} options={ALL_STATES} />

        <SbLabel>Leading</SbLabel>
        <SbSelect value={leading} onChange={setLeading} options={['None', 'Dropdown']} />

        <SbDivider />

        <SbTextInput label="Placeholder Text" value={placeholder} onChange={setPlaceholder} />

        <SbDivider />

        <SbToggle label="Label"       value={showLabel}   onChange={setShowLabel} />
        <SbToggle label="Remark"      value={showRemark}  onChange={setShowRemark} />
        <SbToggle label="Icon Start"  value={iconStart}   onChange={setIconStart} />
        <SbToggle label="Icon End"    value={iconEnd}     onChange={setIconEnd} />

        {iconEnd && (
          <>
            <SbLabel>Icon End Values</SbLabel>
            <SbSelect value={iconEndVal} onChange={setIconEndVal} options={['1', '2', '2 with separator']} />
          </>
        )}

        <SbToggle label="Helper Text" value={helperText}    onChange={setHelperText} />
        <SbToggle label="Unit"        value={showUnit}      onChange={setShowUnit} />
        <SbToggle label="Counter"     value={showCounter}   onChange={setShowCounter} />
      </div>
    </div>
  );
};

export const ComponentPlayground: StoryObj = {
  name: 'Component Playground',
  tags: ['!autodocs'],
  render: () => <PlaygroundWithSidebar />,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Interactive playground — ปรับ config ผ่าน panel ด้านขวาได้เลย ตรงกับ Figma frame `137-2141`',
      },
    },
  },
};

/* ------------------------------------------------------------------ */
/*  Variant Table — all Size × State × Leading combinations           */
/*  Matches Figma frame `43-4936` "[New] Input"                       */
/* ------------------------------------------------------------------ */

const allStates: InputFieldState[] = [
  'Idle',
  'Idle hover',
  'Active',
  'Idle invalid',
  'Idle invalid hover',
  'Idle invalid active',
  'Filled',
  'Filled hover',
  'Filled active',
  'Filled invalid',
  'Filled invalid hover',
  'Filled invalid active',
  'Disable',
  'Keyboard focus',
  'Skeleton',
];

const sizes: { key: InputFieldSize; label: string }[] = [
  { key: 'sm', label: 'Sm-32' },
  { key: 'md', label: 'Md-40' },
  { key: 'lg', label: 'Lg-48' },
];

const leadingVariants: { key: 'none' | 'dropdown'; label: string }[] = [
  { key: 'none', label: 'Default' },
  { key: 'dropdown', label: 'Leading Dropdown' },
];

const CELL_WIDTH = 344; // 320px input + 24px padding

const cellStyle: React.CSSProperties = {
  padding: '16px 12px',
  verticalAlign: 'top',
  borderBottom: '1px solid #EBECEF',
  borderRight: '1px solid #EBECEF',
};

const headerCellStyle: React.CSSProperties = {
  ...cellStyle,
  fontFamily: `'Sarabun', system-ui, sans-serif`,
  fontSize: 11,
  fontWeight: 700,
  color: '#6A6E83',
  textTransform: 'uppercase' as const,
  whiteSpace: 'nowrap' as const,
  position: 'sticky' as const,
  top: 0,
  background: '#fff',
  zIndex: 1,
  borderBottom: '2px solid #CFD1D9',
};

const rowLabelStyle: React.CSSProperties = {
  ...cellStyle,
  fontFamily: `'Sarabun', system-ui, sans-serif`,
  fontSize: 12,
  fontWeight: 700,
  color: '#1B1D22',
  whiteSpace: 'nowrap' as const,
  verticalAlign: 'middle',
  minWidth: 140,
  position: 'sticky' as const,
  left: 0,
  background: '#fff',
  zIndex: 1,
};

/** Thick separator row between size groups. */
const SizeGroupHeader = ({ label, colSpan }: { label: string; colSpan: number }) => (
  <tr>
    <td
      colSpan={colSpan}
      style={{
        fontFamily: `'Sarabun', system-ui, sans-serif`,
        fontSize: 13,
        fontWeight: 800,
        color: '#1B1D22',
        padding: '20px 10px 8px',
        borderBottom: '2px solid #5273A1',
        background: '#F8F8F9',
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
      }}
    >
      {label}
    </td>
  </tr>
);

const LABEL_COL_WIDTH = 160;

const VariantTableRender = () => {
  const totalCols = allStates.length + 1;
  const tableWidth = LABEL_COL_WIDTH + CELL_WIDTH * allStates.length;
  return (
    <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
      <table style={{ borderCollapse: 'collapse', borderSpacing: 0, tableLayout: 'fixed', width: tableWidth }}>
        <colgroup>
          <col style={{ width: LABEL_COL_WIDTH }} />
          {allStates.map((s) => (
            <col key={s} style={{ width: CELL_WIDTH }} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <th style={{ ...headerCellStyle, position: 'sticky', left: 0, zIndex: 2, width: LABEL_COL_WIDTH }}>Size / Leading</th>
            {allStates.map((s) => (
              <th key={s} style={headerCellStyle}>
                {s}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sizes.map((sz) => (
            <React.Fragment key={sz.key}>
              <SizeGroupHeader label={sz.label} colSpan={totalCols} />
              {leadingVariants.map((lv, lvIdx) => (
                <tr
                  key={`${sz.key}-${lv.key}`}
                  style={
                    lvIdx === leadingVariants.length - 1
                      ? { borderBottom: '1px solid #CFD1D9' }
                      : undefined
                  }
                >
                  <td style={rowLabelStyle}>
                    {lv.label}
                  </td>
                  {allStates.map((state) => {
                    const isFilled = state.includes('Filled');
                    const isInvalid = state.includes('invalid');
                    const props: InputFieldProps = {
                      label: 'Change Text',
                      required: false,
                      placeholder: 'Placeholder',
                      value: isFilled ? 'Main value' : '',
                      state,
                      size: sz.key,
                      ...(isInvalid ? { errorText: 'Error message' } : {}),
                      ...(lv.key === 'dropdown'
                        ? { leadingDropdownText: 'TH' }
                        : {}),
                    };
                    return (
                      <td key={state} style={cellStyle}>
                        <InputField {...props} />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const VariantTable: StoryObj = {
  render: () => <VariantTableRender />,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story:
          'Complete variant matrix: **3 sizes** (Sm-32, Md-40, Lg-48) × **2 leading types** (Default, Leading Dropdown) × **15 states**. Matches Figma frame `43-4936`.',
      },
    },
  },
};

