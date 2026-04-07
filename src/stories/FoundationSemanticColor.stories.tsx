import type { Meta, StoryObj } from '@storybook/react-vite';
import { Description } from '@storybook/addon-docs/blocks';
import { FoundationColor } from './FoundationColor';

// ─── Color data ──────────────────────────────────────────────────────────────

type SemanticToken = {
  token: string;
  hex: string;
  reference: string;
};

const ciPrimary: SemanticToken[] = [
  { token: 'Semantic.CI Primary.fg.low',    hex: '#C4B3F6', reference: 'Foundation.Senestia CI.400' },
  { token: 'Semantic.CI Primary.fg.high',   hex: '#802CEB', reference: 'Foundation.Senestia CI.900' },
  { token: 'Semantic.CI Primary.bg.low',    hex: '#D4C9F6', reference: 'Foundation.Senestia CI.300' },
  { token: 'Semantic.CI Primary.bg.mid',    hex: '#802CEB', reference: 'Foundation.Senestia CI.900' },
  { token: 'Semantic.CI Primary.bg.high',   hex: '#5A1DA9', reference: 'Foundation.Senestia CI.1100' },
  { token: 'Semantic.CI Primary.border.mid', hex: '#996CF3', reference: 'Foundation.Senestia CI.700' },
  { token: 'Semantic.CI Primary.border.high', hex: '#802CEB', reference: 'Foundation.Senestia CI.900' },
];

const oePrimary: SemanticToken[] = [
  { token: 'Semantic.OE Primary.fg.low',     hex: '#5273A1', reference: 'Foundation.OE Theme.1000' },
  { token: 'Semantic.OE Primary.fg.high',    hex: '#3A5274', reference: 'Foundation.OE Theme.1200' },
  { token: 'Semantic.OE Primary.bg.low',     hex: '#6E90BF', reference: 'Foundation.OE Theme.900' },
  { token: 'Semantic.OE Primary.bg.mid',     hex: '#5273A1', reference: 'Foundation.OE Theme.1000' },
  { token: 'Semantic.OE Primary.bg.high',    hex: '#3A5274', reference: 'Foundation.OE Theme.1200' },
  { token: 'Semantic.OE Primary.border.low', hex: '#9CB3D2', reference: 'Foundation.OE Theme.700' },
  { token: 'Semantic.OE Primary.border.mid', hex: '#5273A1', reference: 'Foundation.OE Theme.1000' },
];

const ciSecondary: SemanticToken[] = [
  { token: 'Semantic.CI Secondary.fg.low',         hex: '#D4C9F6', reference: 'Foundation.Senestia CI.300' },
  { token: 'Semantic.CI Secondary.fg.high',        hex: '#996CF3', reference: 'Foundation.Senestia CI.700' },
  { token: 'Semantic.CI Secondary.bg.lowest',      hex: '#F5F4FB', reference: 'Foundation.Senestia CI.100' },
  { token: 'Semantic.CI Secondary.bg.low',         hex: '#E4DFF8', reference: 'Foundation.Senestia CI.200' },
  { token: 'Semantic.CI Secondary.bg.high',        hex: '#996CF3', reference: 'Foundation.Senestia CI.700' },
  { token: 'Semantic.CI Secondary.border.low',     hex: '#D4C9F6', reference: 'Foundation.Senestia CI.300' },
  { token: 'Semantic.CI Secondary.border.high',    hex: '#996CF3', reference: 'Foundation.Senestia CI.700' },
];

const oeSecondary: SemanticToken[] = [
  { token: 'Semantic.OE Secondary.fg.low',      hex: '#B3C4DC', reference: 'Foundation.OE Theme.600' },
  { token: 'Semantic.OE Secondary.fg.high',     hex: '#5273A1', reference: 'Foundation.OE Theme.1000' },
  { token: 'Semantic.OE Secondary.bg.lowest',   hex: '#F7F8FA', reference: 'Foundation.OE Theme.100' },
  { token: 'Semantic.OE Secondary.bg.low',      hex: '#EFF2F6', reference: 'Foundation.OE Theme.200' },
  { token: 'Semantic.OE Secondary.bg.high',     hex: '#6E90BF', reference: 'Foundation.OE Theme.900' },
  { token: 'Semantic.OE Secondary.border.low',  hex: '#C6D2E3', reference: 'Foundation.OE Theme.500' },
  { token: 'Semantic.OE Secondary.border.high', hex: '#9CB3D2', reference: 'Foundation.OE Theme.700' },
];

// ─── Shared sub-components ────────────────────────────────────────────────────

const FONT = "'Sarabun', sans-serif";
const MONO = "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace";

function ColorCard({ token, hex, reference }: SemanticToken) {
  return (
    <div
      style={{
        border: '1px solid #EBECEF',
        borderRadius: 8,
        overflow: 'hidden',
        background: '#ffffff',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'stretch',
      }}
    >
      {/* swatch */}
      <div style={{ background: hex, width: 56, flexShrink: 0 }} />
      {/* content */}
      <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
        <div style={{ fontSize: 12, fontFamily: FONT, fontWeight: 700, color: '#1B1D22', lineHeight: '18px' }}>
          {token}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              fontSize: 12,
              fontFamily: MONO,
              fontWeight: 600,
              color: '#111827',
              background: '#F3F4F6',
              padding: '1px 6px',
              borderRadius: 4,
            }}
          >
            {hex.toUpperCase()}
          </span>
          <span style={{ fontSize: 11, fontFamily: FONT, color: '#9A9DAD' }}>
            {reference}
          </span>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({
  title,
  badge,
  badgeBg,
  badgeColor,
}: {
  title: string;
  badge: string;
  badgeBg: string;
  badgeColor: string;
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginBottom: 16,
      }}
    >
      <div
        style={{
          fontSize: 20,
          fontWeight: 700,
          fontFamily: FONT,
          color: '#1B1D22',
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: 13,
          fontFamily: FONT,
          fontWeight: 600,
          padding: '2px 10px',
          borderRadius: 8,
          background: badgeBg,
          color: badgeColor,
        }}
      >
        {badge}
      </div>
    </div>
  );
}

function ColorGrid({ tokens }: { tokens: SemanticToken[] }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        marginBottom: 24,
      }}
    >
      {tokens.map((t) => (
        <ColorCard key={t.token} {...t} />
      ))}
    </div>
  );
}

function TokenTable({ tokens }: { tokens: SemanticToken[] }) {
  return (
    <div style={{ overflowX: 'auto', marginBottom: 40 }}>
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontFamily: FONT,
          background: '#ffffff',
          border: '1px solid #EBECEF',
          borderRadius: 12,
          overflow: 'hidden',
        }}
      >
        <thead>
          <tr>
            {['TOKEN NAME', 'SWATCH', 'HEX VALUE', 'FOUNDATION REFERENCE'].map((h) => (
              <th
                key={h}
                style={{
                  textAlign: 'left',
                  padding: '12px 16px',
                  borderBottom: '1px solid #EBECEF',
                  color: '#6A6E83',
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  whiteSpace: 'nowrap',
                  background: '#FBFBFD',
                  fontFamily: FONT,
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tokens.map((item, idx) => (
            <tr key={item.token} style={{ background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
              <td style={{ padding: '12px 16px', borderBottom: '1px solid #F0F1F4', whiteSpace: 'nowrap' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '4px 10px',
                    borderRadius: 8,
                    border: '1px solid #EEF2FF',
                    background: '#F8FAFC',
                    color: '#374151',
                    fontWeight: 700,
                    fontSize: 12,
                    fontFamily: MONO,
                  }}
                >
                  {item.token}
                </span>
              </td>
              <td style={{ padding: '12px 16px', borderBottom: '1px solid #F0F1F4' }}>
                <div
                  style={{
                    width: 48,
                    height: 28,
                    borderRadius: 6,
                    background: item.hex,
                    border: '1px solid rgba(0,0,0,0.08)',
                    display: 'inline-block',
                  }}
                />
              </td>
              <td style={{ padding: '12px 16px', borderBottom: '1px solid #F0F1F4', whiteSpace: 'nowrap' }}>
                <span
                  style={{
                    fontFamily: MONO,
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#111827',
                    background: '#F3F4F6',
                    padding: '2px 8px',
                    borderRadius: 4,
                  }}
                >
                  {item.hex.toUpperCase()}
                </span>
              </td>
              <td style={{ padding: '12px 16px', borderBottom: '1px solid #F0F1F4', fontSize: 13, color: '#6A6E83', fontFamily: FONT }}>
                {item.reference}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Story meta ───────────────────────────────────────────────────────────────

const meta = {
  title: 'Foundation/Color/Semantic Color',
  component: FoundationColor,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Semantic color tokens map foundation color steps to purpose-driven roles such as foreground, background, and border. Use semantic tokens instead of raw foundation values so that theme changes propagate automatically across components.',
      },
      page: () => (
        <>
          <div
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#1B1D22',
              fontFamily: FONT,
              lineHeight: 1.3,
              margin: '20px 0 8px',
            }}
          >
            Semantic Color
          </div>
          <Description />

          {/* ══ Senestia CI Group ══ */}
          <div style={{ marginTop: 40, border: '1px solid #EBECEF', borderRadius: 12, overflow: 'hidden' }}>
            {/* Group header */}
            <div style={{ padding: '12px 16px', borderBottom: '1px solid #EBECEF', background: '#F5F4FB', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#1B1D22', fontFamily: FONT }}>Senestia CI</span>
              <span style={{ fontSize: 12, fontWeight: 600, padding: '2px 8px', borderRadius: 6, background: '#EDE9FE', color: '#6C23C8', fontFamily: FONT }}>Brand</span>
            </div>
            {/* Paired columns */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 0 }}>
              <div style={{ padding: '16px', borderRight: '1px solid #EBECEF' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1B1D22', fontFamily: FONT, marginBottom: 12 }}>Primary</div>
                <ColorGrid tokens={ciPrimary} />
              </div>
              <div style={{ padding: '16px' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1B1D22', fontFamily: FONT, marginBottom: 12 }}>Secondary</div>
                <ColorGrid tokens={ciSecondary} />
              </div>
            </div>
          </div>
          {/* CI Token tables */}
          <div style={{ marginTop: 24 }}>
            <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.08em', color: '#6C23C8', textTransform: 'uppercase', fontFamily: FONT, marginBottom: 8 }}>Senestia CI — Primary tokens</div>
            <TokenTable tokens={ciPrimary} />
          </div>
          <div style={{ marginTop: 8 }}>
            <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.08em', color: '#6C23C8', textTransform: 'uppercase', fontFamily: FONT, marginBottom: 8 }}>Senestia CI — Secondary tokens</div>
            <TokenTable tokens={ciSecondary} />
          </div>

          {/* ══ OE Theme Group ══ */}
          <div style={{ marginTop: 48, border: '1px solid #EBECEF', borderRadius: 12, overflow: 'hidden' }}>
            {/* Group header */}
            <div style={{ padding: '12px 16px', borderBottom: '1px solid #EBECEF', background: '#E5EAF1', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#1B1D22', fontFamily: FONT }}>OE Theme</span>
              <span style={{ fontSize: 12, fontWeight: 600, padding: '2px 8px', borderRadius: 6, background: '#D1E0F0', color: '#3A5274', fontFamily: FONT }}>OE</span>
            </div>
            {/* Paired columns */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 0 }}>
              <div style={{ padding: '16px', borderRight: '1px solid #EBECEF' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1B1D22', fontFamily: FONT, marginBottom: 12 }}>Primary</div>
                <ColorGrid tokens={oePrimary} />
              </div>
              <div style={{ padding: '16px' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1B1D22', fontFamily: FONT, marginBottom: 12 }}>Secondary</div>
                <ColorGrid tokens={oeSecondary} />
              </div>
            </div>
          </div>
          {/* OE Token tables */}
          <div style={{ marginTop: 24 }}>
            <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.08em', color: '#3A5274', textTransform: 'uppercase', fontFamily: FONT, marginBottom: 8 }}>OE Theme — Primary tokens</div>
            <TokenTable tokens={oePrimary} />
          </div>
          <div style={{ marginTop: 8, marginBottom: 40 }}>
            <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.08em', color: '#3A5274', textTransform: 'uppercase', fontFamily: FONT, marginBottom: 8 }}>OE Theme — Secondary tokens</div>
            <TokenTable tokens={oeSecondary} />
          </div>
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

// ─── Individual stories ───────────────────────────────────────────────────────

const buildStory = (item: SemanticToken): Story => ({
  name: item.token,
  parameters: {
    docs: {
      description: {
        story: `Foundation reference: \`${item.reference}\``,
      },
    },
  },
  args: {
    name: item.token,
    value: item.hex,
    contrast: '',
    note: item.reference,
  },
});

// CI Primary
export const CIPrimaryFgLow    = buildStory(ciPrimary[0]);
export const CIPrimaryFgHigh   = buildStory(ciPrimary[1]);
export const CIPrimaryBgLow    = buildStory(ciPrimary[2]);
export const CIPrimaryBgMid    = buildStory(ciPrimary[3]);
export const CIPrimaryBgHigh   = buildStory(ciPrimary[4]);
export const CIPrimaryBorderMid  = buildStory(ciPrimary[5]);
export const CIPrimaryBorderHigh = buildStory(ciPrimary[6]);

// OE Primary
export const OEPrimaryFgLow      = buildStory(oePrimary[0]);
export const OEPrimaryFgHigh     = buildStory(oePrimary[1]);
export const OEPrimaryBgLow      = buildStory(oePrimary[2]);
export const OEPrimaryBgMid      = buildStory(oePrimary[3]);
export const OEPrimaryBgHigh     = buildStory(oePrimary[4]);
export const OEPrimaryBorderLow  = buildStory(oePrimary[5]);
export const OEPrimaryBorderMid  = buildStory(oePrimary[6]);

// CI Secondary
export const CISecondaryFgLow       = buildStory(ciSecondary[0]);
export const CISecondaryFgHigh      = buildStory(ciSecondary[1]);
export const CISecondaryBgLowest    = buildStory(ciSecondary[2]);
export const CISecondaryBgLow       = buildStory(ciSecondary[3]);
export const CISecondaryBgHigh      = buildStory(ciSecondary[4]);
export const CISecondaryBorderLow   = buildStory(ciSecondary[5]);
export const CISecondaryBorderHigh  = buildStory(ciSecondary[6]);

// OE Secondary
export const OESecondaryFgLow       = buildStory(oeSecondary[0]);
export const OESecondaryFgHigh      = buildStory(oeSecondary[1]);
export const OESecondaryBgLowest    = buildStory(oeSecondary[2]);
export const OESecondaryBgLow       = buildStory(oeSecondary[3]);
export const OESecondaryBgHigh      = buildStory(oeSecondary[4]);
export const OESecondaryBorderLow   = buildStory(oeSecondary[5]);
export const OESecondaryBorderHigh  = buildStory(oeSecondary[6]);
