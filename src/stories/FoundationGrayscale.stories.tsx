import type { Meta, StoryObj } from '@storybook/react-vite';
import { Description, Stories } from '@storybook/addon-docs/blocks';

import { FoundationColor } from './FoundationColor';

const meta = {
  title: 'Foundation/Color/Grayscale',
  component: FoundationColor,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Grayscale is the neutral foundation scale used for backgrounds, borders, and text hierarchy. Use lighter values for surfaces and deeper values for readable text and high-emphasis neutral UI.',
      },
      page: () => (
        <>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#1B1D22', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif', lineHeight: 1.3, margin: '20px 0 8px' }}>Grayscale</div>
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
                <div style={{ fontSize: 30, fontWeight: 700, lineHeight: '38px' }}>Grayscale</div>
                <div
                  style={{
                    fontSize: 18,
                    lineHeight: '28px',
                    padding: '2px 10px',
                    borderRadius: 8,
                    background: '#f3f4f6',
                    color: '#3f414e',
                    fontWeight: 600,
                  }}
                >
                  Neutral
                </div>
              </div>
              <div style={{ color: '#6a6e83', fontSize: 16, lineHeight: '24px' }}>50-1400 • 16 steps</div>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${grayscaleScale.length}, minmax(0, 1fr))`,
                width: '100%',
                minHeight: 92,
              }}
            >
              {grayscaleScale.map((item) => (
                <div key={item.step} style={{ background: item.value, minHeight: 92 }} title={`Grayscale.${item.step}`} />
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
                {grayscaleScale.map((item, idx) => (
                  <tr key={item.step} style={{ background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
                    {/* TOKEN NAME */}
                    <td
                      style={{
                        padding: '12px 16px',
                        borderBottom: '1px solid #f0f1f4',
                        whiteSpace: 'nowrap',
                      }}
                    >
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
                        Foundation.Grayscale.{item.step}
                      </span>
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

const grayscaleScale = [
  { step: 50, value: '#FFFFFF', note: 'White Background' },
  { step: 75, value: '#F8F8F9', note: 'Off-White Background' },
  { step: 100, value: '#F6F6F8', note: 'Super Light Gray Background and Border' },
  { step: 200, value: '#EBECEF', note: 'Light Gray Background, Border, Disable Background' },
  { step: 300, value: '#CFD1D9', note: 'Border and Remark Text Color' },
  { step: 400, value: '#B5B7C3', note: 'Support Gray' },
  { step: 500, value: '#9A9DAD', note: 'Disabled Text Color and Remark Text' },
  { step: 600, value: '#808599', note: 'Support Gray' },
  { step: 700, value: '#6A6E83', note: 'Text Description on Light-100 to 300' },
  { step: 800, value: '#585B6D', note: 'Support Gray' },
  { step: 900, value: '#474B58', note: 'Support Gray' },
  { step: 1000, value: '#3F414E', note: 'Text Description on Light-100 to 400' },
  { step: 1100, value: '#333540', note: 'Support Gray' },
  { step: 1200, value: '#272930', note: 'Support Gray' },
  { step: 1300, value: '#1B1D22', note: 'Text Description on Light-100 to 400' },
  { step: 1400, value: '#101114', note: 'Text Description on Light-100 to 400' },
] as const;

const buildColorStory = (step: number): Story => {
  const item = grayscaleScale.find((entry) => entry.step === step);
  if (!item) {
    throw new Error(`Missing Grayscale color step: ${step}`);
  }

  return {
    name: `Grayscale.${item.step}`,
    parameters: {
      docs: {
        description: {
          story: item.note,
        },
      },
    },
    args: {
      name: `Foundation.Grayscale.${item.step}`,
      value: item.value,
      contrast: 'Lc 00 / Lc 00',
      note: item.note,
    },
  };
};

export const G50 = buildColorStory(50);
export const G75 = buildColorStory(75);
export const G100 = buildColorStory(100);
export const G200 = buildColorStory(200);
export const G300 = buildColorStory(300);
export const G400 = buildColorStory(400);
export const G500 = buildColorStory(500);
export const G600 = buildColorStory(600);
export const G700 = buildColorStory(700);
export const G800 = buildColorStory(800);
export const G900 = buildColorStory(900);
export const G1000 = buildColorStory(1000);
export const G1100 = buildColorStory(1100);
export const G1200 = buildColorStory(1200);
export const G1300 = buildColorStory(1300);
export const G1400 = buildColorStory(1400);
