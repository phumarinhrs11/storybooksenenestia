import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Bell, Star, Heart, Check, Zap, Tag } from 'lucide-react';
import { Badge } from './Badge';
import type { BadgeColor, BadgeSize, BadgeType } from './Badge';

// ─── Font ────────────────────────────────────────────────────────────────────
const font = 'Sarabun, sans-serif';

// ─── Meta ────────────────────────────────────────────────────────────────────
const meta = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Badge component from Senestia Design System. Supports 12 color variants, 3 sizes (sm / md / lg), and 4 types (Idle, Status Dot, Closable, Pill color).',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label text displayed inside the badge',
    },
    color: {
      control: 'select',
      options: [
        'Gray', 'Primary', 'Error', 'Warning', 'Success',
        'Blue light', 'Blue', 'Indigo', 'Purple', 'Pink', 'Orange', 'Gray blue',
      ],
      description: 'Color variant',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size variant',
    },
    type: {
      control: 'select',
      options: ['Idle', 'Status Dot', 'Closable', 'Pill color'],
      description: 'Badge type / style',
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Default ─────────────────────────────────────────────────────────────────

export const Default: Story = {
  args: {
    label: 'Label',
    color: 'Gray',
    size: 'sm',
    type: 'Idle',
  },
};

// ─── All Colors ──────────────────────────────────────────────────────────────

const COLORS: BadgeColor[] = [
  'Gray', 'Primary', 'Error', 'Warning', 'Success',
  'Blue light', 'Blue', 'Indigo', 'Purple', 'Pink', 'Orange', 'Gray blue',
];

export const AllColors: Story = {
  name: '🎨 All Colors',
  render: () => (
    <div style={{ fontFamily: font, display: 'flex', flexDirection: 'column', gap: 32, padding: 24 }}>
      {(['Idle', 'Status Dot', 'Closable', 'Pill color'] as BadgeType[]).map((type) => (
        <div key={type}>
          <p style={{ fontSize: 12, fontWeight: 700, color: '#9ea3b8', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 12px', fontFamily: font }}>
            {type}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            {COLORS.map((color) => (
              <Badge
                key={color}
                label={color}
                color={color}
                size="sm"
                type={type}
                icon={type === 'Pill color' ? Star : undefined}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
};

// ─── All Sizes ───────────────────────────────────────────────────────────────

export const AllSizes: Story = {
  name: '📐 All Sizes',
  render: () => (
    <div style={{ fontFamily: font, display: 'flex', flexDirection: 'column', gap: 32, padding: 24 }}>
      {(['sm', 'md', 'lg'] as BadgeSize[]).map((size) => (
        <div key={size}>
          <p style={{ fontSize: 12, fontWeight: 700, color: '#9ea3b8', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 12px', fontFamily: font }}>
            Size — {size}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <Badge label="Idle"       color="Primary" size={size} type="Idle" />
            <Badge label="Status Dot" color="Success" size={size} type="Status Dot" />
            <Badge label="Closable"   color="Warning" size={size} type="Closable" onClose={() => alert('close')} />
            <Badge color="Error"  size={size} type="Pill color" icon={Bell} />
            <Badge color="Purple" size={size} type="Pill color" icon={Heart} />
          </div>
        </div>
      ))}
    </div>
  ),
};

// ─── Full Sheet ──────────────────────────────────────────────────────────────

export const FullSheet: Story = {
  name: '📋 Full Sheet',
  parameters: { layout: 'fullscreen' },
  render: () => {
    const TYPES: BadgeType[] = ['Idle', 'Status Dot', 'Closable', 'Pill color'];
    const SIZES: BadgeSize[] = ['sm', 'md', 'lg'];
    const pillIcons = [Bell, Star, Heart, Check, Zap, Tag, Bell, Star, Heart, Check, Zap, Tag];

    return (
      <div style={{ fontFamily: font, padding: '40px', background: '#f8f8fb', minHeight: '100vh' }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ margin: '0 0 4px', fontSize: 28, fontWeight: 800, color: '#1B1D22', fontFamily: font }}>
            Badge
          </h1>
          <p style={{ margin: 0, fontSize: 14, color: '#6a6e83', fontFamily: font }}>
            12 colors · 3 sizes · 4 types
          </p>
        </div>

        {/* Size sections */}
        {SIZES.map((size) => (
          <div key={size} style={{ marginBottom: 48 }}>
            {/* Section header */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: 20,
              background: '#1B1D22',
              color: '#fff',
              padding: '4px 14px',
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontFamily: font,
            }}>
              Size — {size}
            </div>

            {/* Table */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ borderCollapse: 'collapse', width: '100%' }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', padding: '8px 16px', fontSize: 11, fontWeight: 700, color: '#9ea3b8', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: font, borderBottom: '1px solid #e3e5ef', background: '#fff', width: 120 }}>
                      Color
                    </th>
                    {TYPES.map((t) => (
                      <th key={t} style={{ textAlign: 'center', padding: '8px 24px', fontSize: 11, fontWeight: 700, color: '#9ea3b8', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: font, borderBottom: '1px solid #e3e5ef', background: '#fff' }}>
                        {t}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COLORS.map((color, ci) => (
                    <tr key={color} style={{ background: ci % 2 === 0 ? '#fff' : '#fafafa' }}>
                      <td style={{ padding: '10px 16px', fontSize: 12, fontWeight: 600, color: '#6a6e83', fontFamily: font, borderBottom: '1px solid #f0f0f3' }}>
                        {color}
                      </td>
                      {TYPES.map((type) => (
                        <td key={type} style={{ padding: '10px 24px', textAlign: 'center', borderBottom: '1px solid #f0f0f3' }}>
                          <div style={{ display: 'inline-flex', justifyContent: 'center' }}>
                            <Badge
                              label="Label"
                              color={color}
                              size={size}
                              type={type}
                              icon={type === 'Pill color' ? pillIcons[ci] : undefined}
                              onClose={() => {}}
                            />
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    );
  },
};

// ─── Props Table ─────────────────────────────────────────────────────────────

const PROP_ROWS = [
  {
    name: 'label',
    type: 'string',
    default: '"Label"',
    required: false,
    description: 'ข้อความที่แสดงภายใน Badge (ใช้กับ Idle, Status Dot, Closable)',
  },
  {
    name: 'color',
    type: '"Gray" | "Primary" | "Error" | "Warning" | "Success" | "Blue light" | "Blue" | "Indigo" | "Purple" | "Pink" | "Orange" | "Gray blue"',
    default: '"Gray"',
    required: false,
    description: 'สีของ Badge — มี 12 ตัวเลือก',
  },
  {
    name: 'size',
    type: '"sm" | "md" | "lg"',
    default: '"sm"',
    required: false,
    description: 'ขนาดของ Badge\n• sm — font 12px, padding 2×8px\n• md — font 14px, padding 2×8px\n• lg — font 14px, padding 4×12px',
  },
  {
    name: 'type',
    type: '"Idle" | "Status Dot" | "Closable" | "Pill color"',
    default: '"Idle"',
    required: false,
    description: 'รูปแบบของ Badge\n• Idle — แสดงแค่ label\n• Status Dot — dot สี + label\n• Closable — label + ปุ่ม ✕\n• Pill color — icon เท่านั้น (ไม่มี label)',
  },
  {
    name: 'icon',
    type: 'React.ElementType',
    default: '—',
    required: false,
    description: 'Lucide icon component สำหรับ type="Pill color" ถ้าไม่ส่งจะใช้ dot สีแทน',
  },
  {
    name: 'onClose',
    type: '() => void',
    default: '—',
    required: false,
    description: 'Callback เมื่อกดปุ่ม ✕ — ใช้กับ type="Closable" เท่านั้น',
  },
];

type TypeChipColor = 'blue' | 'purple' | 'green' | 'gray';

const TYPE_CHIP: Record<string, TypeChipColor> = {
  string: 'blue',
  'React.ElementType': 'purple',
  '() => void': 'green',
};

function getChipColor(type: string): TypeChipColor {
  if (type in TYPE_CHIP) return TYPE_CHIP[type];
  if (type.includes('|')) return 'purple';
  return 'gray';
}

const CHIP_STYLES: Record<TypeChipColor, React.CSSProperties> = {
  blue:   { background: '#eff8ff', color: '#175cd3', border: '1px solid #b2ddff' },
  purple: { background: '#f4f3ff', color: '#5925dc', border: '1px solid #d9d6fe' },
  green:  { background: '#f0fdfa', color: '#15a686', border: '1px solid #d2f9f1' },
  gray:   { background: '#f9fafb', color: '#344054', border: '1px solid #eaecf0' },
};

export const PropsTable: Story = {
  name: '⚙️ Props',
  parameters: { layout: 'fullscreen', controls: { disable: true }, actions: { disable: true } },
  render: () => (
    <div style={{ fontFamily: font, padding: '40px', background: '#f8f8fb', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h2 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 800, color: '#1B1D22', fontFamily: font }}>
          Badge — Properties
        </h2>
        <p style={{ margin: 0, fontSize: 14, color: '#6a6e83', fontFamily: font }}>
          รายละเอียด props ทั้งหมดของ Badge component
        </p>
      </div>

      {/* Table */}
      <div style={{ background: '#fff', border: '1px solid #e3e5ef', borderRadius: 12, overflow: 'hidden' }}>
        {/* Table Header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '140px 1fr 110px 72px 1fr',
          padding: '10px 20px',
          background: '#f4f6f9',
          borderBottom: '1px solid #e3e5ef',
          gap: 16,
        }}>
          {['Prop', 'Type', 'Default', 'Required', 'Description'].map((h) => (
            <span key={h} style={{ fontSize: 11, fontWeight: 700, color: '#9ea3b8', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: font }}>
              {h}
            </span>
          ))}
        </div>

        {/* Rows */}
        {PROP_ROWS.map((row, i) => (
          <div
            key={row.name}
            style={{
              display: 'grid',
              gridTemplateColumns: '140px 1fr 110px 72px 1fr',
              padding: '14px 20px',
              gap: 16,
              borderBottom: i < PROP_ROWS.length - 1 ? '1px solid #f0f0f3' : 'none',
              alignItems: 'start',
              background: i % 2 === 0 ? '#fff' : '#fafbfc',
            }}
          >
            {/* Prop name */}
            <span style={{
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: 13,
              fontWeight: 600,
              color: '#7c3aed',
              background: '#f4f3ff',
              padding: '2px 7px',
              borderRadius: 5,
              display: 'inline-block',
              whiteSpace: 'nowrap',
            }}>
              {row.name}
            </span>

            {/* Type */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
              {row.type.split(' | ').map((t) => {
                const chip = getChipColor(row.type.includes('|') ? 'union' : t.trim());
                return (
                  <span key={t} style={{
                    ...CHIP_STYLES[row.type.includes('|') ? 'purple' : chip],
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                    fontSize: 11,
                    padding: '1px 7px',
                    borderRadius: 4,
                    whiteSpace: 'nowrap',
                  }}>
                    {t.trim().replace(/"/g, '')}
                  </span>
                );
              })}
            </div>

            {/* Default */}
            <span style={{
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: 12,
              color: row.default === '—' ? '#c0c4d6' : '#344054',
              background: row.default === '—' ? 'transparent' : '#f9fafb',
              border: row.default === '—' ? 'none' : '1px solid #eaecf0',
              padding: row.default === '—' ? '0' : '2px 7px',
              borderRadius: 4,
              display: 'inline-block',
            }}>
              {row.default}
            </span>

            {/* Required */}
            <span style={{
              fontSize: 12,
              fontWeight: 600,
              color: row.required ? '#cc1a11' : '#9ea3b8',
              fontFamily: font,
            }}>
              {row.required ? '✓ Yes' : 'No'}
            </span>

            {/* Description */}
            <span style={{ fontSize: 13, color: '#4a4f68', lineHeight: 1.6, fontFamily: font, whiteSpace: 'pre-line' }}>
              {row.description}
            </span>
          </div>
        ))}
      </div>

      {/* Size reference sub-table */}
      <div style={{ marginTop: 40 }}>
        <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 700, color: '#1B1D22', fontFamily: font }}>
          Size Reference
        </h3>
        <div style={{ background: '#fff', border: '1px solid #e3e5ef', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '80px 100px 100px 120px 120px', padding: '10px 20px', background: '#f4f6f9', borderBottom: '1px solid #e3e5ef', gap: 16 }}>
            {['Size', 'Font', 'Line height', 'Padding (X)', 'Padding (Y)'].map((h) => (
              <span key={h} style={{ fontSize: 11, fontWeight: 700, color: '#9ea3b8', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: font }}>
                {h}
              </span>
            ))}
          </div>
          {[
            { size: 'sm', font: '12px', lh: '18px', px: '8px', py: '2px' },
            { size: 'md', font: '14px', lh: '20px', px: '8px', py: '2px' },
            { size: 'lg', font: '14px', lh: '20px', px: '12px', py: '4px' },
          ].map((row, i) => (
            <div key={row.size} style={{ display: 'grid', gridTemplateColumns: '80px 100px 100px 120px 120px', padding: '12px 20px', gap: 16, borderBottom: i < 2 ? '1px solid #f0f0f3' : 'none', background: i % 2 === 0 ? '#fff' : '#fafbfc', alignItems: 'center' }}>
              <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 13, fontWeight: 700, color: '#7c3aed', background: '#f4f3ff', padding: '2px 8px', borderRadius: 5, display: 'inline-block' }}>
                {row.size}
              </span>
              {[row.font, row.lh, row.px, row.py].map((v, vi) => (
                <span key={vi} style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 12, color: '#344054', background: '#f9fafb', border: '1px solid #eaecf0', padding: '2px 7px', borderRadius: 4, display: 'inline-block' }}>
                  {v}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Color reference */}
      <div style={{ marginTop: 40 }}>
        <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 700, color: '#1B1D22', fontFamily: font }}>
          Color Reference
        </h3>
        <div style={{ background: '#fff', border: '1px solid #e3e5ef', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '130px 100px 100px 100px 1fr', padding: '10px 20px', background: '#f4f6f9', borderBottom: '1px solid #e3e5ef', gap: 16 }}>
            {['Color', 'Background', 'Border', 'Text', 'Preview'].map((h) => (
              <span key={h} style={{ fontSize: 11, fontWeight: 700, color: '#9ea3b8', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: font }}>
                {h}
              </span>
            ))}
          </div>
          {([
            { name: 'Gray',       bg: '#f9fafb', border: '#eaecf0', text: '#06080b' },
            { name: 'Primary',    bg: '#f4f6f9', border: '#e6ebf2', text: '#1e2b3b' },
            { name: 'Error',      bg: '#fef0ef', border: '#fbd2d0', text: '#cc1a11' },
            { name: 'Warning',    bg: '#fff9ee', border: '#ffedcc', text: '#db8f02' },
            { name: 'Success',    bg: '#f0fdfa', border: '#d2f9f1', text: '#15a686' },
            { name: 'Blue light', bg: '#f0f9ff', border: '#b9e6fe', text: '#026aa2' },
            { name: 'Blue',       bg: '#eff8ff', border: '#b2ddff', text: '#175cd3' },
            { name: 'Indigo',     bg: '#eef4ff', border: '#c7d7fe', text: '#3538cd' },
            { name: 'Purple',     bg: '#f4f3ff', border: '#d9d6fe', text: '#5925dc' },
            { name: 'Pink',       bg: '#fef6fb', border: '#fce7f6', text: '#c11574' },
            { name: 'Orange',     bg: '#fef6ee', border: '#ffd6ae', text: '#b93815' },
            { name: 'Gray blue',  bg: '#f8f9fc', border: '#d5d9eb', text: '#363f72' },
          ] as const).map((row, i) => (
            <div key={row.name} style={{ display: 'grid', gridTemplateColumns: '130px 100px 100px 100px 1fr', padding: '10px 20px', gap: 16, borderBottom: i < 11 ? '1px solid #f0f0f3' : 'none', background: i % 2 === 0 ? '#fff' : '#fafbfc', alignItems: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#1B1D22', fontFamily: font }}>{row.name}</span>
              {[row.bg, row.border, row.text].map((hex) => (
                <div key={hex} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ display: 'inline-block', width: 14, height: 14, borderRadius: 3, background: hex, border: '1px solid #e3e5ef', flexShrink: 0 }} />
                  <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 11, color: '#4a4f68' }}>{hex}</span>
                </div>
              ))}
              <div>
                <Badge label={row.name} color={row.name as BadgeColor} size="sm" type="Idle" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};

// ─── Playground ──────────────────────────────────────────────────────────────

export const Playground: Story = {
  name: '🎛️ Playground',
  args: {
    label: 'Label',
    color: 'Primary',
    size: 'md',
    type: 'Status Dot',
  },
};

// ─── Individual Type Stories ──────────────────────────────────────────────────

export const Idle: Story = {
  name: 'Type — Idle',
  args: { label: 'Label', color: 'Success', size: 'md', type: 'Idle' },
};

export const StatusDot: Story = {
  name: 'Type — Status Dot',
  args: { label: 'Active', color: 'Success', size: 'md', type: 'Status Dot' },
};

export const Closable: Story = {
  name: 'Type — Closable',
  args: {
    label: 'Removable',
    color: 'Primary',
    size: 'md',
    type: 'Closable',
    onClose: () => alert('Badge closed!'),
  },
};

export const PillColor: Story = {
  name: 'Type — Pill color',
  args: {
    color: 'Purple',
    size: 'md',
    type: 'Pill color',
    icon: Bell,
  },
};
