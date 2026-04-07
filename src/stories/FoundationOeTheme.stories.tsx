import type { Meta, StoryObj } from '@storybook/react-vite';
import { Description, Stories } from '@storybook/addon-docs/blocks';

import { FoundationColor } from './FoundationColor';

const meta = {
  title: 'Foundation/Color/OE Theme',
  component: FoundationColor,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'OE Theme is the foundation color scale for OE brand surfaces and interface accents. Use lighter steps for backgrounds and containers, and use deeper steps for emphasis and high-contrast UI moments.',
      },
      page: () => (
        <>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#1B1D22', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif', lineHeight: 1.3, margin: '20px 0 8px' }}>OE Theme</div>
          <Description />
          <div
            style={{
              width: '100%',
              border: '1px solid #ebecef',
              borderRadius: 12,
              overflow: 'hidden',
              background: '#ffffff',
              margin: '16px 0 24px',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 16px',
                borderBottom: '1px solid #ebecef',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ fontSize: 30, fontWeight: 700, lineHeight: '38px' }}>OE Theme</div>
                <div
                  style={{
                    fontSize: 18,
                    lineHeight: '28px',
                    padding: '2px 10px',
                    borderRadius: 8,
                    background: '#e5eaf1',
                    color: '#3a5274',
                    fontWeight: 600,
                  }}
                >
                  Brand
                </div>
              </div>
              <div style={{ color: '#6a6e83', fontSize: 16, lineHeight: '24px' }}>100-1400 • 14 steps</div>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${oeThemeScale.length}, minmax(0, 1fr))`,
                width: '100%',
                minHeight: 92,
              }}
            >
              {oeThemeScale.map((item) => (
                <div
                  key={item.step}
                  style={{ background: item.value, minHeight: 92, position: 'relative' }}
                  title={`OE Theme.${item.step}`}
                >
                  {item.isMainColor ? (
                    <div
                      style={{
                        position: 'absolute',
                        top: 6,
                        right: 6,
                        fontSize: 11,
                        lineHeight: '16px',
                        padding: '2px 6px',
                        borderRadius: 999,
                        border: '1px solid rgba(255, 255, 255, 0.5)',
                        background: 'rgba(252, 243, 196, 0.95)',
                        color: '#2b3e59',
                        fontWeight: 700,
                      }}
                    >
                      Main Color
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
          {/* ── TOKEN TABLE ── */}
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#6a6e83',
              textTransform: 'uppercase',
              margin: '32px 0 12px',
            }}
          >
            Design Tokens
          </div>
          <div style={{ overflowX: 'auto', marginBottom: 40 }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
                background: '#ffffff',
                border: '1px solid #ebecef',
                borderRadius: 12,
                overflow: 'hidden',
              }}
            >
              <thead>
                <tr>
                  {['TOKEN NAME', 'SWATCH', 'HEX VALUE', 'USAGE / NOTE'].map((h) => (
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
                {oeThemeScale.map((item, idx) => (
                  <tr key={item.step} style={{ background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
                    {/* TOKEN NAME */}
                    <td
                      style={{
                        padding: '12px 16px',
                        borderBottom: '1px solid #f0f1f4',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            padding: '4px 10px',
                            borderRadius: 8,
                            border: '1px solid #eef2ff',
                            background: '#f8fafc',
                            color: '#374151',
                            fontWeight: 700,
                            fontSize: 12,
                            fontFamily: `'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace`,
                          }}
                        >
                          Foundation.OE Theme.{item.step}
                        </span>
                        {item.isMainColor && (
                          <span
                            style={{
                              background: '#e5eaf1',
                              color: '#3a5274',
                              border: '1px solid #c6d2e3',
                              borderRadius: 6,
                              padding: '2px 8px',
                              fontSize: 11,
                              fontWeight: 700,
                            }}
                          >
                            ★ Main
                          </span>
                        )}
                      </div>
                    </td>
                    {/* SWATCH */}
                    <td
                      style={{
                        padding: '12px 16px',
                        borderBottom: '1px solid #f0f1f4',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <div
                        style={{
                          width: 48,
                          height: 28,
                          borderRadius: 6,
                          background: item.value,
                          border: '1px solid rgba(0,0,0,0.08)',
                          display: 'inline-block',
                        }}
                      />
                    </td>
                    {/* HEX VALUE */}
                    <td
                      style={{
                        padding: '12px 16px',
                        borderBottom: '1px solid #f0f1f4',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: `'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace`,
                          fontSize: 13,
                          fontWeight: 600,
                          color: '#111827',
                          background: '#f3f4f6',
                          padding: '2px 8px',
                          borderRadius: 4,
                        }}
                      >
                        {item.value.toUpperCase()}
                      </span>
                    </td>
                    {/* USAGE / NOTE */}
                    <td
                      style={{
                        padding: '12px 16px',
                        borderBottom: '1px solid #f0f1f4',
                        fontSize: 13,
                        color: '#6a6e83',
                      }}
                    >
                      {item.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Stories title="List of color code" />
        </>
      ),
    },
  },
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'color' },
  },
} satisfies Meta<typeof FoundationColor>;

export default meta;
type Story = StoryObj<typeof meta>;

const oeThemeScale = [
  { step: 100, value: '#F7F8FA', note: 'Background with Dark Color Text', opacityInfo: '100%' },
  { step: 200, value: '#EFF2F6', note: 'Background with Dark Color Text', opacityInfo: '100%' },
  { step: 300, value: '#E5EAF1', note: 'Border', opacityInfo: '100%' },
  { step: 400, value: '#D7DFEA', note: 'Border', opacityInfo: '100%' },
  { step: 500, value: '#C6D2E3', note: '1.53:1', opacityInfo: '100%' },
  { step: 600, value: '#B3C4DC', note: '1.77:1', opacityInfo: '100%' },
  { step: 700, value: '#9CB3D2', note: '2.14:1', opacityInfo: '100%' },
  { step: 800, value: '#86A2C9', note: '2.62:1', opacityInfo: '100%' },
  { step: 900, value: '#6E90BF', note: '3.3:1', opacityInfo: '100%' },
  { step: 1000, value: '#5273A1', note: 'Main Color', opacityInfo: '100%', isMainColor: true },
  { step: 1100, value: '#496791', note: '5.75:1', opacityInfo: '100%' },
  { step: 1200, value: '#3A5274', note: '7.94:1', opacityInfo: '100%' },
  { step: 1300, value: '#2B3E59', note: '10.87:1', opacityInfo: '100%' },
  { step: 1400, value: '#1A283C', note: '14.83:1', opacityInfo: '100%' },
] as const;

const buildColorStory = (step: number): Story => {
  const item = oeThemeScale.find((entry) => entry.step === step);
  if (!item) {
    throw new Error(`Missing OE Theme color step: ${step}`);
  }

  return {
    name: `OE Theme.${item.step}`,
    parameters: {
      docs: {
        description: {
          story: `${item.isMainColor ? 'This is the main color. ' : ''}${item.note} | Opacity usage: ${item.opacityInfo}`,
        },
      },
    },
    args: {
      name: `Foundation.OE Theme.${item.step}`,
      value: item.value,
      contrast: 'Lc 00 / Lc 00',
      note: item.note,
      opacityInfo: item.opacityInfo,
      isMainColor: item.isMainColor,
    },
  };
};

export const OE100 = buildColorStory(100);
export const OE200 = buildColorStory(200);
export const OE300 = buildColorStory(300);
export const OE400 = buildColorStory(400);
export const OE500 = buildColorStory(500);
export const OE600 = buildColorStory(600);
export const OE700 = buildColorStory(700);
export const OE800 = buildColorStory(800);
export const OE900 = buildColorStory(900);
export const OE1000 = buildColorStory(1000);
export const OE1100 = buildColorStory(1100);
export const OE1200 = buildColorStory(1200);
export const OE1300 = buildColorStory(1300);
export const OE1400 = buildColorStory(1400);
