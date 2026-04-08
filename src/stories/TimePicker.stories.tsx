import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Title, Description, Story, Stories } from '@storybook/addon-docs/blocks';
import { TimePicker, type TimeValue } from './TimePicker';
import { font, grayNeutral } from './tokens';

// ─── Props table data ─────────────────────────────────────────────────────────

type PropRow = { name: string; type: string; defaultVal: string; description: string };

const PROPS: PropRow[] = [
  { name: 'value',            type: 'TimeValue',                     defaultVal: '—',      description: 'ค่าเวลาปัจจุบัน { hour, minute, second } — controlled mode' },
  { name: 'showSeconds',      type: 'boolean',                       defaultVal: 'false',  description: 'แสดง column วินาที → HH:MM:SS แทน HH:MM (Second?)' },
  { name: 'showResetButton',  type: 'boolean',                       defaultVal: 'true',   description: 'แสดงปุ่ม "Set to now" ใน header (Reset Button)' },
  { name: 'showCurrentTime',  type: 'boolean',                       defaultVal: 'true',   description: 'แสดง header "Current Time" พร้อม time display' },
  { name: 'showLabel',        type: 'boolean',                       defaultVal: 'true',   description: 'แสดง row label คอลัมน์ (ชั่วโมง / นาที / วินาที)' },
  { name: 'disabled',         type: 'boolean',                       defaultVal: 'false',  description: 'ปิดการใช้งาน picker ทั้งหมด' },
  { name: 'onSave',           type: '(value: TimeValue) => void',    defaultVal: '—',      description: 'Callback เมื่อกดปุ่ม Save' },
  { name: 'onSetToNow',       type: '() => void',                    defaultVal: '—',      description: 'Callback เมื่อกด "Set to now"' },
  { name: 'onChange',         type: '(value: TimeValue) => void',    defaultVal: '—',      description: 'Callback เมื่อ selection เปลี่ยน (ทุก column)' },
];

// ─── Color token data ─────────────────────────────────────────────────────────

type ColorToken = { tokenName: string; value: string; usage: string };

const COLOR_TOKENS: ColorToken[] = [
  { tokenName: 'Gray-Neutral/bg/white',      value: '#FFFFFF', usage: 'พื้นหลัง container / item สถานะ Idle' },
  { tokenName: 'Gray-Neutral/border/light',  value: '#EBECEF', usage: 'เส้นขอบ container, divider ระหว่าง header/columns' },
  { tokenName: 'Gray-Neutral/bg/lightgray',  value: '#F8F8F9', usage: 'พื้นหลัง item สถานะ Hover' },
  { tokenName: 'oePrimary/bgLowest',         value: '#EFF2F6', usage: 'พื้นหลัง item สถานะ Selected / Focused' },
  { tokenName: 'oePrimary/fgLow',            value: '#5273A1', usage: 'ข้อความ item สถานะ Selected' },
  { tokenName: 'oePrimary/fgHigh',           value: '#3A5274', usage: 'ข้อความ item สถานะ Focused / Selected+Focused' },
  { tokenName: 'oePrimary/borderLowest',     value: '#C6D2E3', usage: 'เส้นขอบ item สถานะ Focused' },
  { tokenName: 'oePrimary/linkBlue',         value: '#3C5BD5', usage: 'ลิงก์ "Set to now"' },
  { tokenName: 'Gray-Neutral/fg/high',       value: '#1B1D22', usage: 'ข้อความ header time display / item Idle' },
  { tokenName: 'Gray-Neutral/fg/mid',        value: '#6A6E83', usage: 'ข้อความ column label / "Current Time" subtext' },
  { tokenName: 'Gray-Neutral/fg/low',        value: '#9A9DAD', usage: 'ข้อความทุก element สถานะ Disabled' },
  { tokenName: 'Gray-Neutral/bg/disabled',   value: '#F3F4F6', usage: 'พื้นหลัง Save button สถานะ Disabled' },
];

type SpacingRow = { property: string; element: string; value: string };

const SPACING_TOKENS: SpacingRow[] = [
  { property: 'Container border-radius', element: 'Picker card',          value: '8px' },
  { property: 'Column width',            element: 'Each time column',      value: '72px' },
  { property: 'Item height',             element: 'Each selectable row',   value: '36px' },
  { property: 'Visible rows',            element: 'Column scroll viewport',value: '5 items' },
  { property: 'Border radius',           element: 'Item row',              value: '4px' },
  { property: 'Font size',               element: 'Item value',            value: '14px' },
  { property: 'Font size',               element: 'Column label',          value: '12px' },
  { property: 'Font size',               element: 'Header time display',   value: '16px / bold' },
  { property: 'Save button border-radius', element: 'Save button',         value: '999px (pill)' },
  { property: 'Container shadow',        element: 'Picker card',           value: '0 4px 16px rgba(0,0,0,0.08)' },
];

// ─── Table styles ─────────────────────────────────────────────────────────────

const MONO = `'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace`;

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

// ─── Properties Table ─────────────────────────────────────────────────────────

const PropertiesTable = () => (
  <div style={{ overflowX: 'auto', margin: '0 0 40px' }}>
    <table style={BASE_TABLE}>
      <thead>
        <tr>
          {['PROPERTY', 'TYPE', 'DEFAULT', 'DESCRIPTION'].map((h) => (
            <th key={h} style={TH}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {PROPS.map((p, idx) => (
          <tr key={p.name} style={{ background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
            <td style={{ ...TD, whiteSpace: 'nowrap', verticalAlign: 'top' }}>
              <code style={{ fontFamily: MONO, fontSize: 12, fontWeight: 700, color: '#802ceb', background: '#f5f4fb', padding: '2px 7px', borderRadius: 5, border: '1px solid #e4dff8' }}>
                {p.name}
              </code>
            </td>
            <td style={{ ...TD, whiteSpace: 'nowrap', verticalAlign: 'top' }}>
              <code style={{ fontFamily: MONO, fontSize: 12, color: '#374151', background: '#f3f4f6', padding: '2px 7px', borderRadius: 5 }}>
                {p.type}
              </code>
            </td>
            <td style={{ ...TD, whiteSpace: 'nowrap', verticalAlign: 'top' }}>
              {p.defaultVal === '—' ? (
                <span style={{ color: '#9ca3af', fontSize: 13 }}>—</span>
              ) : (
                <code style={{ fontFamily: MONO, fontSize: 12, color: '#065f46', background: '#d1fae5', padding: '2px 7px', borderRadius: 5 }}>
                  {p.defaultVal}
                </code>
              )}
            </td>
            <td style={{ ...TD, color: '#374151', lineHeight: '20px', verticalAlign: 'top', minWidth: 260 }}>
              {p.description}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ─── Design Tokens Table ──────────────────────────────────────────────────────

const DesignTokensTable = () => (
  <div style={{ margin: '0 0 40px' }}>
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
            <tr key={idx} style={{ background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
              <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', padding: '3px 9px', borderRadius: 7, border: '1px solid #eef2ff', background: '#f8fafc', color: '#374151', fontWeight: 700, fontSize: 12, fontFamily: MONO }}>
                  {t.tokenName}
                </span>
              </td>
              <td style={TD}>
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

    <div style={SUB_HEADER}>Spacing &amp; Shape Tokens</div>
    <div style={TABLE_WRAP}>
      <table style={BASE_TABLE}>
        <thead>
          <tr>
            {['PROPERTY', 'ELEMENT', 'VALUE'].map((h) => (
              <th key={h} style={TH}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SPACING_TOKENS.map((t, idx) => (
            <tr key={idx} style={{ background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
              <td style={{ ...TD, fontWeight: 600, color: '#111827', whiteSpace: 'nowrap' }}>{t.property}</td>
              <td style={{ ...TD, color: '#6a6e83' }}>{t.element}</td>
              <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                <code style={{ fontFamily: MONO, fontSize: 12, color: '#374151', background: '#f3f4f6', padding: '2px 7px', borderRadius: 4 }}>
                  {t.value}
                </code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// ─── Section helpers ──────────────────────────────────────────────────────────

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1b1d22', margin: '48px 0 8px', fontFamily: 'system-ui, sans-serif', paddingBottom: 12, borderBottom: '1px solid #ebecef' }}>
    {children}
  </h2>
);

const SectionDesc = ({ children }: { children: React.ReactNode }) => (
  <p style={{ fontSize: 14, color: '#6a6e83', margin: '0 0 20px', fontFamily: 'system-ui, sans-serif', lineHeight: '22px' }}>
    {children}
  </p>
);

// ─── Sidebar sub-components ───────────────────────────────────────────────────

const SB_FONT = `'Sarabun', system-ui, -apple-system, sans-serif`;

const SbLabel = ({ children }: { children: React.ReactNode }) => (
  <div style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6, fontFamily: SB_FONT }}>
    {children}
  </div>
);

const SbSelect = ({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) => (
  <div style={{ position: 'relative', marginBottom: 14 }}>
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{ width: '100%', appearance: 'none', border: '1px solid #e5e7eb', borderRadius: 8, padding: '7px 32px 7px 10px', fontSize: 13, fontWeight: 500, color: '#111827', background: '#f9fafb', cursor: 'pointer', fontFamily: SB_FONT, outline: 'none' }}
    >
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
    <span style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#6b7280', fontSize: 9 }}>▼</span>
  </div>
);

const SbToggle = ({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
    <span style={{ fontSize: 13, fontWeight: 500, color: '#374151', fontFamily: SB_FONT }}>{label}</span>
    <div
      onClick={() => onChange(!value)}
      style={{ width: 36, height: 20, borderRadius: 999, cursor: 'pointer', flexShrink: 0, background: value ? '#5273A1' : '#d1d5db', position: 'relative', transition: 'background 0.2s' }}
    >
      <div style={{ position: 'absolute', top: 2, left: value ? 18 : 2, width: 16, height: 16, borderRadius: '50%', background: '#fff', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
    </div>
  </div>
);

const SbDivider = () => <div style={{ borderTop: '1px solid #f0f1f4', margin: '12px 0' }} />;

// ─── Playground with sidebar ──────────────────────────────────────────────────

const PlaygroundWithSidebar = () => {
  // Props matching Figma: Second?, Reset Button, Current Time, Label
  const [showSeconds,      setShowSeconds]      = useState(false);
  const [showResetButton,  setShowResetButton]  = useState(true);
  const [showCurrentTime,  setShowCurrentTime]  = useState(true);
  const [showLabel,        setShowLabel]        = useState(true);
  const [disabled,         setDisabled]         = useState(false);
  const [hour,             setHour]             = useState(9);
  const [minute,           setMinute]           = useState(30);
  const [second,           setSecond]           = useState(0);

  const value: TimeValue = { hour, minute, second };

  return (
    <div style={{ display: 'flex', border: '1px solid #e5e7eb', borderRadius: 12, overflow: 'hidden', minHeight: 480, background: '#fff' }}>

      {/* Preview area */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F8F8F9', padding: 24, minWidth: 260 }}>
        <TimePicker
          value={value}
          showSeconds={showSeconds}
          showResetButton={showResetButton}
          showCurrentTime={showCurrentTime}
          showLabel={showLabel}
          disabled={disabled}
          onChange={v => { setHour(v.hour); setMinute(v.minute); setSecond(v.second); }}
          onSave={v => alert(`Save: ${String(v.hour).padStart(2,'0')}:${String(v.minute).padStart(2,'0')}${showSeconds ? ':' + String(v.second).padStart(2,'0') : ''}`)}
        />
      </div>

      {/* Config sidebar — order matches Figma component props */}
      <div style={{ width: 200, borderLeft: '1px solid #e5e7eb', background: '#ffffff', padding: '20px 14px', overflowY: 'auto', flexShrink: 0 }}>

        <SbToggle label="Second ?"      value={showSeconds}     onChange={setShowSeconds} />
        <SbToggle label="Reset Button"  value={showResetButton} onChange={setShowResetButton} />
        <SbToggle label="Current Time"  value={showCurrentTime} onChange={setShowCurrentTime} />
        <SbToggle label="Label"         value={showLabel}       onChange={setShowLabel} />

        <SbDivider />

        <SbToggle label="Disabled" value={disabled} onChange={setDisabled} />

        <SbDivider />

        <SbLabel>Hour (0–23)</SbLabel>
        <SbSelect
          value={String(hour)}
          onChange={v => setHour(Number(v))}
          options={Array.from({ length: 24 }, (_, i) => String(i))}
        />

        <SbLabel>Minute (0–59)</SbLabel>
        <SbSelect
          value={String(minute)}
          onChange={v => setMinute(Number(v))}
          options={Array.from({ length: 60 }, (_, i) => String(i))}
        />

        {showSeconds && (
          <>
            <SbLabel>Second (0–59)</SbLabel>
            <SbSelect
              value={String(second)}
              onChange={v => setSecond(Number(v))}
              options={Array.from({ length: 60 }, (_, i) => String(i))}
            />
          </>
        )}
      </div>
    </div>
  );
};

// ─── Meta ─────────────────────────────────────────────────────────────────────

const meta = {
  title: 'Forms and Input/Time Picker',
  component: TimePicker,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `## Overview
Time Picker ใช้สำหรับให้ผู้ใช้เลือกเวลาในรูปแบบ **HH:MM** หรือ **HH:MM:SS** โดย scroll column

รองรับทั้ง header "Current Time" พร้อมลิงก์ "Set to now" และปุ่ม "บันทึก" ที่ด้านล่าง

## Anatomy
- \`Header\` optional: แสดงเวลาปัจจุบัน + ลิงก์ "Set to now"
- \`Column: ชั่วโมง\` **required**: เลือกชั่วโมง 00–23
- \`Column: นาที\` **required**: เลือกนาที 00–59
- \`Column: วินาที\` optional (เมื่อ \`showSeconds\` = true): เลือกวินาที 00–59
- \`Save button\` **required**: ปุ่ม "บันทึก" รูปแบบ pill
`,
      },
      page: () => (
        <>
          <Title />
          <Description />

          <SectionHeading>Properties Table</SectionHeading>
          <SectionDesc>
            All available props for the{' '}
            <code style={{ fontFamily: 'monospace', fontSize: 13, background: '#f5f4fb', color: '#802ceb', padding: '1px 6px', borderRadius: 4 }}>TimePicker</code>{' '}
            component.
          </SectionDesc>
          <PropertiesTable />

          <SectionHeading>Component Playground</SectionHeading>
          <SectionDesc>ปรับแต่งทุก prop แบบ real-time ผ่าน panel ด้านขวา</SectionDesc>
          <Story of={ComponentPlayground} />

          <SectionHeading>Design Tokens</SectionHeading>
          <SectionDesc>
            Design tokens ที่ใช้ใน{' '}
            <code style={{ fontFamily: 'monospace', fontSize: 13, background: '#f5f4fb', color: '#802ceb', padding: '1px 6px', borderRadius: 4 }}>TimePicker</code>{' '}
            แบ่งตาม Color และ Spacing &amp; Shape
          </SectionDesc>
          <DesignTokensTable />

          <SectionHeading>Stories</SectionHeading>
          <SectionDesc>ตัวอย่าง variant และ state ต่างๆ ของ Time Picker</SectionDesc>
          <Stories includePrimary={false} />
        </>
      ),
    },
  },
  argTypes: {
    showSeconds:     { control: 'boolean' },
    showResetButton: { control: 'boolean' },
    showCurrentTime: { control: 'boolean' },
    showLabel:       { control: 'boolean' },
    disabled:        { control: 'boolean' },
  },
} satisfies Meta<typeof TimePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Component Playground (embedded in docs page) ─────────────────────────────

export const ComponentPlayground: StoryObj = {
  name: 'Component Playground',
  tags: ['!autodocs'],
  render: () => <PlaygroundWithSidebar />,
  parameters: { layout: 'fullscreen' },
};

// ─── Stories ──────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default (HH:MM)',
  args: {
    value: { hour: 9, minute: 30, second: 0 },
    showSeconds: false,
    showResetButton: true,
    showCurrentTime: true,
    showLabel: true,
    disabled: false,
  },
};

export const WithSeconds: Story = {
  name: 'With Seconds (HH:MM:SS)',
  args: {
    value: { hour: 14, minute: 45, second: 30 },
    showSeconds: true,
    showResetButton: true,
    showCurrentTime: true,
    showLabel: true,
  },
};

export const NoHeader: Story = {
  name: 'No Header',
  args: {
    value: { hour: 8, minute: 0, second: 0 },
    showCurrentTime: false,
    showResetButton: false,
    showLabel: true,
  },
};

export const Disabled: Story = {
  name: 'Disabled',
  args: {
    value: { hour: 9, minute: 30, second: 0 },
    disabled: true,
    showCurrentTime: true,
    showResetButton: true,
    showLabel: true,
  },
};

export const AllVariants: Story = {
  name: 'All Variants',
  render: () => (
    <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'flex-start', fontFamily: font }}>
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: grayNeutral.fgLow, textTransform: 'uppercase', marginBottom: 12 }}>
          HH:MM (default)
        </div>
        <TimePicker value={{ hour: 9, minute: 30, second: 0 }} showSeconds={false} showResetButton showCurrentTime showLabel />
      </div>
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: grayNeutral.fgLow, textTransform: 'uppercase', marginBottom: 12 }}>
          HH:MM:SS
        </div>
        <TimePicker value={{ hour: 14, minute: 45, second: 20 }} showSeconds showResetButton showCurrentTime showLabel />
      </div>
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: grayNeutral.fgLow, textTransform: 'uppercase', marginBottom: 12 }}>
          Disabled
        </div>
        <TimePicker value={{ hour: 9, minute: 30, second: 0 }} disabled showResetButton showCurrentTime showLabel />
      </div>
    </div>
  ),
};
