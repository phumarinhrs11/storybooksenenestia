import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Title, Description, Story, Stories } from '@storybook/addon-docs/blocks';
import type { CheckboxSize, CheckboxInputType, CheckboxState } from './Checkbox';
import { Checkbox } from './Checkbox';
import { font, grayNeutral } from './tokens';

// ─── Props data ───────────────────────────────────────────────────────────────

type PropRow = { name: string; type: string; defaultVal: string; description: string };

const PROPS: PropRow[] = [
  { name: 'checked',        type: 'boolean',                                          defaultVal: '—',           description: 'ควบคุม checked state จากภายนอก (controlled component)' },
  { name: 'defaultChecked', type: 'boolean',                                          defaultVal: 'false',       description: 'ค่า checked เริ่มต้นสำหรับ uncontrolled' },
  { name: 'indeterminate',  type: 'boolean',                                          defaultVal: 'false',       description: 'แสดง minus icon แทน checkmark — ใช้สำหรับ partial selection' },
  { name: 'size',           type: "'sm' | 'md'",                                      defaultVal: "'sm'",        description: 'ขนาด: sm = 16px, md = 20px' },
  { name: 'type',           type: "'checkbox' | 'radio'",                             defaultVal: "'checkbox'",  description: 'รูปแบบ: checkbox (สี่เหลี่ยม) หรือ radio (วงกลม)' },
  { name: 'state',          type: "'default' | 'hover' | 'focused' | 'disabled'",    defaultVal: "'default'",   description: 'บังคับ visual state (ปกติจะ auto จาก mouse/keyboard)' },
  { name: 'label',          type: 'string',                                           defaultVal: '—',           description: 'ข้อความ label หลักด้านขวา' },
  { name: 'supportingText', type: 'string',                                           defaultVal: '—',           description: 'ข้อความอธิบายเพิ่มเติมใต้ label' },
  { name: 'onChange',       type: '(checked: boolean) => void',                      defaultVal: '—',           description: 'Callback เมื่อ checked state เปลี่ยน' },
];

// ─── Color token data ─────────────────────────────────────────────────────────

type ColorToken = { tokenName: string; value: string; usage: string };

const COLOR_TOKENS: ColorToken[] = [
  { tokenName: 'Gray-Neutral/border/midgray',    value: '#CFD1D9', usage: 'เส้นขอบ — unchecked default' },
  { tokenName: 'Gray-Neutral/fg/mid',            value: '#6A6E83', usage: 'เส้นขอบ — checked / indeterminate / icon color' },
  { tokenName: 'Gray-Neutral/bg/white',          value: '#FFFFFF', usage: 'พื้นหลัง default' },
  { tokenName: 'Gray-Neutral/bg/lightgray',      value: '#F8F8F9', usage: 'พื้นหลัง hover' },
  { tokenName: 'interactive/focusRing',          value: '#D7DFEA', usage: 'Focus ring shadow (0 0 0 2px)' },
  { tokenName: 'Gray-Neutral/bgDisabledStrong',  value: '#EBECEF', usage: 'พื้นหลัง disabled' },
  { tokenName: 'Gray-Neutral/borderDisabled',    value: '#E5EAF1', usage: 'เส้นขอบ disabled' },
  { tokenName: 'Gray-Neutral/fg/high',           value: '#1B1D22', usage: 'Label text' },
  { tokenName: 'Gray-Neutral/fg/low',            value: '#9A9DAD', usage: 'Label text disabled / icon disabled' },
  { tokenName: 'oePrimary/p300',                 value: '#809BBF', usage: 'Supporting text color' },
];

// ─── Spacing token data ───────────────────────────────────────────────────────

type SpacingRow = { property: string; element: string; sm: string; md: string };

const SPACING_TOKENS: SpacingRow[] = [
  { property: 'Box size',      element: 'Checkbox / Radio box',   sm: '16 × 16px', md: '20 × 20px' },
  { property: 'Border radius', element: 'Checkbox',               sm: '4px',       md: '6px' },
  { property: 'Border radius', element: 'Radio',                  sm: '8px',       md: '10px' },
  { property: 'Gap',           element: 'Box → Label',            sm: '8px',       md: '12px' },
  { property: 'Icon size',     element: 'Check / Minus icon',     sm: '9px',       md: '12px' },
  { property: 'Radio dot',     element: 'Inner dot',              sm: '6px',       md: '8px' },
  { property: 'Border width',  element: 'Box border',             sm: '1.5px',     md: '1.5px' },
];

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
            {['PROPERTY', 'ELEMENT', 'SM-16', 'MD-20'].map((h) => (
              <th key={h} style={TH}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SPACING_TOKENS.map((t, idx) => (
            <tr key={idx} style={{ background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
              <td style={{ ...TD, fontWeight: 600, color: '#111827', whiteSpace: 'nowrap' }}>{t.property}</td>
              <td style={{ ...TD, color: '#6a6e83' }}>{t.element}</td>
              {[t.sm, t.md].map((val, i) => (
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

// ─── Section heading helper ───────────────────────────────────────────────────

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

const SbTextInput = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => (
  <div style={{ marginBottom: 14 }}>
    <div style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6, fontFamily: SB_FONT }}>{label}</div>
    <input
      type="text"
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{ width: '100%', border: '1px solid #e5e7eb', borderRadius: 8, padding: '7px 10px', fontSize: 13, fontWeight: 500, color: '#111827', background: '#f9fafb', fontFamily: SB_FONT, outline: 'none', boxSizing: 'border-box' }}
    />
  </div>
);

const SbDivider = () => <div style={{ borderTop: '1px solid #f0f1f4', margin: '12px 0' }} />;

// ─── Playground with built-in sidebar ────────────────────────────────────────

const PlaygroundWithSidebar = () => {
  const [size, setSize]               = useState<CheckboxSize>('sm');
  const [type, setType]               = useState<CheckboxInputType>('checkbox');
  const [state, setState]             = useState<CheckboxState>('default');
  const [checked, setChecked]         = useState(false);
  const [indeterminate, setIndeterm]  = useState(false);
  const [labelText, setLabelText]     = useState('Remember me');
  const [supportText, setSupportText] = useState('Save my login details for next time.');
  const [showLabel, setShowLabel]     = useState(true);
  const [showSupport, setShowSupport] = useState(true);

  return (
    <div style={{ display: 'flex', border: '1px solid #e5e7eb', borderRadius: 12, overflow: 'hidden', minHeight: 320, background: '#fff' }}>

      {/* Preview area */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F8F8F9', padding: 48 }}>
        <Checkbox
          size={size}
          type={type}
          state={state}
          checked={checked}
          indeterminate={type === 'checkbox' ? indeterminate : false}
          label={showLabel ? labelText : undefined}
          supportingText={showLabel && showSupport ? supportText : undefined}
          onChange={setChecked}
        />
      </div>

      {/* Config sidebar */}
      <div style={{ width: 220, borderLeft: '1px solid #e5e7eb', background: '#ffffff', padding: '20px 16px', overflowY: 'auto', flexShrink: 0 }}>

        <SbLabel>Size</SbLabel>
        <SbSelect value={size} onChange={v => setSize(v as CheckboxSize)} options={['sm', 'md']} />

        <SbLabel>Type</SbLabel>
        <SbSelect value={type} onChange={v => setType(v as CheckboxInputType)} options={['checkbox', 'radio']} />

        <SbLabel>State</SbLabel>
        <SbSelect value={state} onChange={v => setState(v as CheckboxState)} options={['default', 'hover', 'focused', 'disabled']} />

        <SbDivider />

        <SbToggle label="Checked"       value={checked}     onChange={setChecked} />
        {type === 'checkbox' && (
          <SbToggle label="Indeterminate" value={indeterminate} onChange={setIndeterm} />
        )}

        <SbDivider />

        <SbToggle label="Label"          value={showLabel}   onChange={setShowLabel} />
        {showLabel && (
          <>
            <SbTextInput label="Label Text"    value={labelText}   onChange={setLabelText} />
            <SbToggle label="Supporting Text"  value={showSupport} onChange={setShowSupport} />
            {showSupport && (
              <SbTextInput label="Supporting" value={supportText} onChange={setSupportText} />
            )}
          </>
        )}
      </div>
    </div>
  );
};

// ─── Meta ─────────────────────────────────────────────────────────────────────

const meta = {
  title: 'Forms and Input/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `## Overview
Checkbox ใช้สำหรับรับ input แบบ boolean (เลือก/ไม่เลือก) หรือ multiple selection จาก list

รองรับทั้ง **Checkbox** (สี่เหลี่ยม) และ **Radio** (วงกลม) ใน 2 ขนาด พร้อม label และ supporting text

## Anatomy
- \`Box\` **must have**: กล่องหลัก — border, background, checkmark / dot ตาม type
- \`Label\` optional: ข้อความหลักอธิบาย option
- \`Supporting Text\` optional: ข้อความเสริมใต้ label
`,
      },
      page: () => (
        <>
          <Title />
          <Description />

          <SectionHeading>Properties Table</SectionHeading>
          <SectionDesc>
            All available props for the{' '}
            <code style={{ fontFamily: 'monospace', fontSize: 13, background: '#f5f4fb', color: '#802ceb', padding: '1px 6px', borderRadius: 4 }}>Checkbox</code>{' '}
            component.
          </SectionDesc>
          <PropertiesTable />

          <SectionHeading>Component Playground</SectionHeading>
          <SectionDesc>ปรับแต่งทุก prop แบบ real-time ผ่าน panel ด้านขวา</SectionDesc>
          <Story of={ComponentPlayground} />

          <SectionHeading>Design Tokens</SectionHeading>
          <SectionDesc>
            Design tokens ที่ใช้ใน{' '}
            <code style={{ fontFamily: 'monospace', fontSize: 13, background: '#f5f4fb', color: '#802ceb', padding: '1px 6px', borderRadius: 4 }}>Checkbox</code>{' '}
            แบ่งตาม Color และ Spacing &amp; Shape
          </SectionDesc>
          <DesignTokensTable />

          <SectionHeading>Stories</SectionHeading>
          <SectionDesc>ตัวอย่าง variant และ state ต่างๆ ของ Checkbox</SectionDesc>
          <Stories includePrimary={false} />
        </>
      ),
    },
  },
  argTypes: {
    size:           { control: 'select', options: ['sm', 'md'] },
    type:           { control: 'select', options: ['checkbox', 'radio'] },
    state:          { control: 'select', options: ['default', 'hover', 'focused', 'disabled'] },
    checked:        { control: 'boolean' },
    indeterminate:  { control: 'boolean' },
    label:          { control: 'text' },
    supportingText: { control: 'text' },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Stories ──────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default',
  args: {
    size: 'sm',
    type: 'checkbox',
    state: 'default',
    checked: false,
    label: 'Remember me',
    supportingText: 'Save my login details for next time.',
  },
};

export const AllStates: Story = {
  name: 'All States',
  render: () => {
    const states: CheckboxState[] = ['default', 'hover', 'focused', 'disabled'];
    const sizes: CheckboxSize[] = ['sm', 'md'];

    return (
      <div style={{ fontFamily: font, display: 'flex', flexDirection: 'column', gap: 48 }}>
        {sizes.map((size) => (
          <div key={size}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: grayNeutral.fgLow, textTransform: 'uppercase', marginBottom: 20 }}>
              Size — {size.toUpperCase()}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px 40px' }}>
              {states.map((state) => (
                <div key={state} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: grayNeutral.fgMid, textTransform: 'capitalize', marginBottom: 4 }}>{state}</div>
                  <Checkbox size={size} state={state} label="Unchecked" />
                  <Checkbox size={size} state={state} checked label="Checked" />
                  <Checkbox size={size} state={state} checked indeterminate label="Indeterminate" />
                  <Checkbox size={size} state={state} type="radio" label="Radio off" />
                  <Checkbox size={size} state={state} type="radio" checked label="Radio on" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  },
};

export const Sizes: Story = {
  name: 'Sizes',
  render: () => (
    <div style={{ display: 'flex', gap: 48, alignItems: 'flex-start' }}>
      {(['sm', 'md'] as CheckboxSize[]).map((size) => (
        <div key={size} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: grayNeutral.fgLow, textTransform: 'uppercase', marginBottom: 4 }}>
            {size.toUpperCase()} — {size === 'sm' ? '16px' : '20px'}
          </div>
          <Checkbox size={size} label="Unchecked" />
          <Checkbox size={size} checked label="Checked" />
          <Checkbox size={size} checked indeterminate label="Indeterminate" />
          <Checkbox size={size} type="radio" label="Radio off" />
          <Checkbox size={size} type="radio" checked label="Radio on" />
        </div>
      ))}
    </div>
  ),
};

export const Types: Story = {
  name: 'Types',
  render: () => (
    <div style={{ display: 'flex', gap: 48, alignItems: 'flex-start' }}>
      {(['checkbox', 'radio'] as CheckboxInputType[]).map((type) => (
        <div key={type} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: grayNeutral.fgLow, textTransform: 'uppercase', marginBottom: 4 }}>
            {type}
          </div>
          <Checkbox type={type} label="Unchecked" />
          <Checkbox type={type} checked label="Checked" />
          {type === 'checkbox' && <Checkbox type={type} checked indeterminate label="Indeterminate" />}
        </div>
      ))}
    </div>
  ),
};

export const WithSupportingText: Story = {
  name: 'With Supporting Text',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Checkbox size="sm" checked label="Remember me" supportingText="Save my login details for next time." />
      <Checkbox size="md" checked label="Remember me" supportingText="Save my login details for next time." />
      <Checkbox size="sm" type="radio" checked label="Send me updates" supportingText="You can unsubscribe at any time." />
      <Checkbox size="md" type="radio" checked label="Send me updates" supportingText="You can unsubscribe at any time." />
    </div>
  ),
};

export const Playground: Story = {
  name: '🎛️ Playground',
  args: {
    size: 'sm',
    type: 'checkbox',
    state: 'default',
    checked: false,
    indeterminate: false,
    label: 'Remember me',
    supportingText: 'Save my login details for next time.',
  },
  render: (args) => <Checkbox {...args} />,
};

export const ComponentPlayground: StoryObj = {
  name: 'Component Playground',
  tags: ['!autodocs'],
  render: () => <PlaygroundWithSidebar />,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Interactive playground — ปรับ config ผ่าน panel ด้านขวา',
      },
    },
  },
};
