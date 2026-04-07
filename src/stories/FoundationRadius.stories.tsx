import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { font } from './tokens';

// ─── Token Data ───────────────────────────────────────────────────────────────

const RADIUS_TOKENS = [
  { name: 'CR-0',  value: 0   },
  { name: 'CR-1',  value: 2   },
  { name: 'CR-2',  value: 4   },
  { name: 'CR-3',  value: 8   },
  { name: 'CR-4',  value: 12  },
  { name: 'CR-5',  value: 16  },
  { name: 'CR-6',  value: 20  },
  { name: 'CR-7',  value: 24  },
  { name: 'CR-8',  value: 32  },
  { name: 'CR-9',  value: 48  },
  { name: 'CR-10', value: 100 },
];

// ─── Component ────────────────────────────────────────────────────────────────

function RadiusPage() {
  return (
    <div style={{ fontFamily: font, background: '#F8F8FB', minHeight: '100vh', padding: '40px' }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, color: '#1B1D22', fontFamily: font }}>
            Corner Radius
          </h1>
          <span style={{
            fontSize: 12, fontWeight: 600, padding: '3px 10px', borderRadius: 8,
            background: '#F4F3FF', color: '#7C3AED', fontFamily: font,
          }}>
            CR · 11 steps
          </span>
        </div>
        <p style={{ margin: 0, fontSize: 14, color: '#6A6E83', fontFamily: font }}>
          Corner radius tokens กำหนดความโค้งมนของ element — ตั้งแต่ CR-0 (0px / sharp) ถึง CR-10 (100% / full pill)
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
        {RADIUS_TOKENS.map((token, i) => (
          <div
            key={token.name}
            style={{
              display: 'grid', gridTemplateColumns: '100px 100px 1fr',
              padding: '14px 20px', gap: 16,
              borderBottom: i < RADIUS_TOKENS.length - 1 ? '1px solid #F0F0F3' : 'none',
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
              <span style={{ color: '#9EA3B8', fontSize: 11, marginLeft: 3 }}>
                {token.value === 100 ? '%' : 'px'}
              </span>
            </span>

            {/* Visual preview */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {/* Small box */}
              <div style={{
                width: 40, height: 24, flexShrink: 0,
                background: 'linear-gradient(135deg, #EDE9FE 0%, #DDD6FE 100%)',
                border: '1.5px solid #A78BFA',
                borderRadius: token.value === 100 ? 999 : token.value,
              }} />
              {/* Medium box */}
              <div style={{
                width: 56, height: 32, flexShrink: 0,
                background: 'linear-gradient(135deg, #EDE9FE 0%, #DDD6FE 100%)',
                border: '1.5px solid #A78BFA',
                borderRadius: token.value === 100 ? 999 : token.value,
              }} />
              {/* Large box */}
              <div style={{
                width: 80, height: 44, flexShrink: 0,
                background: 'linear-gradient(135deg, #EDE9FE 0%, #DDD6FE 100%)',
                border: '1.5px solid #A78BFA',
                borderRadius: token.value === 100 ? 999 : token.value,
              }} />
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
  title: 'Foundation/Radius',
  component: Placeholder,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Corner Radius tokens (CR) จาก Senestia Design System กำหนดความโค้งมนของ UI element',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Placeholder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Corner Radius',
  render: () => <RadiusPage />,
};
