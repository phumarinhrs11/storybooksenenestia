import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { font } from './tokens';

// ─── Token Data ───────────────────────────────────────────────────────────────

const PADDING_TOKENS = [
  { name: 'PD-0',  value: 0  },
  { name: 'PD-1',  value: 1  },
  { name: 'PD-2',  value: 2  },
  { name: 'PD-3',  value: 4  },
  { name: 'PD-4',  value: 6  },
  { name: 'PD-5',  value: 8  },
  { name: 'PD-6',  value: 12 },
  { name: 'PD-7',  value: 16 },
  { name: 'PD-8',  value: 24 },
  { name: 'PD-9',  value: 32 },
  { name: 'PD-10', value: 40 },
  { name: 'PD-11', value: 48 },
  { name: 'PD-12', value: 56 },
  { name: 'PD-13', value: 64 },
  { name: 'PD-14', value: 72 },
  { name: 'PD-15', value: 80 },
];

const MAX_VAL = Math.max(...PADDING_TOKENS.map((t) => t.value));

// ─── Component ────────────────────────────────────────────────────────────────

function SpacingPage() {
  return (
    <div style={{ fontFamily: font, background: '#F8F8FB', minHeight: '100vh', padding: '40px' }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, color: '#1B1D22', fontFamily: font }}>
            Spacing
          </h1>
          <span style={{
            fontSize: 12, fontWeight: 600, padding: '3px 10px', borderRadius: 8,
            background: '#F4F3FF', color: '#7C3AED', fontFamily: font,
          }}>
            PD · 16 steps
          </span>
        </div>
        <p style={{ margin: 0, fontSize: 14, color: '#6A6E83', fontFamily: font }}>
          Padding tokens ใช้กำหนด inner spacing ของ component — ตั้งแต่ PD-0 (0px) ถึง PD-15 (80px)
        </p>
      </div>

      {/* Table */}
      <div style={{ background: '#fff', border: '1px solid #E3E5EF', borderRadius: 12, overflow: 'hidden' }}>
        {/* Table header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '100px 100px 1fr',
          padding: '10px 20px', background: '#F4F6F9',
          borderBottom: '1px solid #E3E5EF', gap: 16,
        }}>
          {['Token', 'Value', 'Visual'].map((h) => (
            <span key={h} style={{
              fontFamily: font, fontSize: 11, fontWeight: 700,
              color: '#9EA3B8', textTransform: 'uppercase', letterSpacing: '0.08em',
            }}>
              {h}
            </span>
          ))}
        </div>

        {/* Rows */}
        {PADDING_TOKENS.map((token, i) => (
          <div
            key={token.name}
            style={{
              display: 'grid', gridTemplateColumns: '100px 100px 1fr',
              padding: '12px 20px', gap: 16,
              borderBottom: i < PADDING_TOKENS.length - 1 ? '1px solid #F0F0F3' : 'none',
              background: i % 2 === 0 ? '#fff' : '#FAFBFC',
              alignItems: 'center',
            }}
          >
            {/* Token */}
            <span style={{
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: 13, fontWeight: 600, color: '#7C3AED',
              background: '#F4F3FF', padding: '2px 8px',
              borderRadius: 5, display: 'inline-block',
            }}>
              {token.name}
            </span>

            {/* Value */}
            <span style={{
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: 13, fontWeight: 500, color: '#1B1D22',
            }}>
              {token.value}
              <span style={{ color: '#9EA3B8', fontSize: 11, marginLeft: 3 }}>px</span>
            </span>

            {/* Visual bar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {token.value === 0 ? (
                <span style={{ fontFamily: font, fontSize: 12, color: '#C0C4D6' }}>—</span>
              ) : (
                <div style={{
                  height: 10,
                  width: Math.max((token.value / MAX_VAL) * 320, 3),
                  background: 'linear-gradient(90deg, #7C3AED 0%, #A78BFA 100%)',
                  borderRadius: 99,
                }} />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Meta ─────────────────────────────────────────────────────────────────────

const Placeholder = () => null;

const meta = {
  title: 'Foundation/Spacing',
  component: Placeholder,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Padding tokens (PD) จาก Senestia Design System ใช้กำหนด inner spacing ของ component',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Placeholder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Spacing',
  render: () => <SpacingPage />,
};
