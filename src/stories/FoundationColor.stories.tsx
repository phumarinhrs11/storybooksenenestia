import type { Meta, StoryObj } from '@storybook/react-vite';
import { Description, Stories } from '@storybook/addon-docs/blocks';

import { FoundationColor } from './FoundationColor';

const meta = {
  title: 'Foundation/Color/Senestia CI',
  component: FoundationColor,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Senestia CI is the core foundation color scale for Senestia branding. Use this palette to build consistent UI surfaces, borders, and emphasis across product experiences. The lighter steps are suitable for backgrounds and subtle containers, while deeper steps provide stronger contrast for accents and brand-forward moments.',
      },
      page: () => (
        <>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#1B1D22', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif', lineHeight: 1.3, margin: '20px 0 8px' }}>Senestia CI</div>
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
                <div style={{ fontSize: 30, fontWeight: 700, lineHeight: '38px' }}>Senestia CI</div>
                <div
                  style={{
                    fontSize: 18,
                    lineHeight: '28px',
                    padding: '2px 10px',
                    borderRadius: 8,
                    background: '#f5f4fb',
                    color: '#6c23c8',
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
                gridTemplateColumns: `repeat(${senestiaCiScale.length}, minmax(0, 1fr))`,
                width: '100%',
                minHeight: 92,
              }}
            >
              {senestiaCiScale.map((item) => (
                <div
                  key={item.step}
                  style={{ background: item.value, minHeight: 92 }}
                  title={`Senestia CI.${item.step}`}
                />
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
                {senestiaCiScale.map((item, idx) => (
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
                          Foundation.Senestia CI.{item.step}
                        </span>
                        {item.isMainColor && (
                          <span
                            style={{
                              background: '#f5f4fb',
                              color: '#6c23c8',
                              border: '1px solid #d4c9f6',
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

const senestiaCiScale: ReadonlyArray<{
  step: number;
  value: string;
  note: string;
  isMainColor?: boolean;
}> = [
  { step: 100, value: '#F5F4FB', note: 'Background with Dark Color Text' },
  { step: 200, value: '#E4DFF8', note: 'Border' },
  { step: 300, value: '#D4C9F6', note: 'Border' },
  { step: 400, value: '#C4B3F6', note: '1.88:1' },
  { step: 500, value: '#B59CF6', note: '2.31:1' },
  { step: 600, value: '#A785F4', note: '2.88:1' },
  { step: 700, value: '#996CF3', note: '3.64:1' },
  { step: 800, value: '#8843F0', note: '00:1' },
  { step: 900, value: '#802CEB', note: 'Main Color', isMainColor: true },
  { step: 1000, value: '#6C23C8', note: '7.73:1' },
  { step: 1100, value: '#5A1DA9', note: '9.62:1' },
  { step: 1200, value: '#49158C', note: '11.86:1' },
  { step: 1300, value: '#390F6F', note: '14.29:1' },
  { step: 1400, value: '#290953', note: '16.68:1' },
];

const buildColorStory = (step: number): Story => {
  const item = senestiaCiScale.find((entry) => entry.step === step);
  if (!item) {
    throw new Error(`Missing Senestia CI color step: ${step}`);
  }

  return {
    name: `Senestia CI.${item.step}`,
    parameters: {
      docs: {
        description: {
          story: item.isMainColor ? 'This is the main color' : item.note,
        },
      },
    },
    args: {
      name: `Foundation.Senestia CI.${item.step}`,
      value: item.value,
      contrast: 'Lc 00 / Lc 00',
      note: item.note,
      isMainColor: item.isMainColor,
    },
  };
};

export const CI100 = buildColorStory(100);
export const CI200 = buildColorStory(200);
export const CI300 = buildColorStory(300);
export const CI400 = buildColorStory(400);
export const CI500 = buildColorStory(500);
export const CI600 = buildColorStory(600);
export const CI700 = buildColorStory(700);
export const CI800 = buildColorStory(800);
export const CI900 = buildColorStory(900);
export const CI1000 = buildColorStory(1000);
export const CI1100 = buildColorStory(1100);
export const CI1200 = buildColorStory(1200);
export const CI1300 = buildColorStory(1300);
export const CI1400 = buildColorStory(1400);
