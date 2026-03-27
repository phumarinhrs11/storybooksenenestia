import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Components/All Components',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Central catalog for all design-system components. Use this page as the main entry point and add new cards as components are created.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const cardBaseStyle: React.CSSProperties = {
  border: '1px solid #e5e7eb',
  borderRadius: 12,
  padding: 16,
  textDecoration: 'none',
  color: 'inherit',
  background: '#ffffff',
  display: 'grid',
  gap: 8,
  minHeight: 128,
  boxShadow: '0 1px 2px rgba(16, 24, 40, 0.06)',
};

export const Catalog: Story = {
  render: () => (
    <div style={{ padding: 24, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>Components</h1>
        <p style={{ margin: '8px 0 0', color: '#667085' }}>
          All design-system components will be listed here. Click a card to open its Storybook section.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 16,
        }}
      >
        <a
          href="/?path=/docs/foundation-color-senestia-ci--docs"
          style={{ ...cardBaseStyle, borderColor: '#d9d6fe' }}
          title="Open Senestia CI"
        >
          <div
            style={{
              height: 40,
              borderRadius: 8,
              background:
                'linear-gradient(90deg, #f5f4fb 0%, #e4dff8 20%, #c4b3f6 45%, #996cf3 70%, #802ceb 100%)',
            }}
          />
          <div style={{ fontWeight: 700, fontSize: 18 }}>Senestia CI</div>
          <div style={{ fontSize: 13, color: '#6a6e83' }}>
            Foundation color scale for Senestia branding. Click to view the full scale and each step story.
          </div>
        </a>

        <a
          href="/?path=/docs/foundation-color-oe-theme--docs"
          style={{ ...cardBaseStyle, borderColor: '#c6d2e3' }}
          title="Open OE Theme"
        >
          <div
            style={{
              height: 40,
              borderRadius: 8,
              background:
                'linear-gradient(90deg, #f7f8fa 0%, #e5eaf1 20%, #b3c4dc 45%, #6e90bf 70%, #1a283c 100%)',
            }}
          />
          <div style={{ fontWeight: 700, fontSize: 18 }}>OE Theme</div>
          <div style={{ fontSize: 13, color: '#6a6e83' }}>
            Foundation color scale for OE branding. Click to view docs, full scale, and each color step.
          </div>
        </a>

        <a
          href="/?path=/docs/foundation-color-grayscale--docs"
          style={{ ...cardBaseStyle, borderColor: '#cfd1d9' }}
          title="Open Grayscale"
        >
          <div
            style={{
              height: 40,
              borderRadius: 8,
              background:
                'linear-gradient(90deg, #ffffff 0%, #ebecef 25%, #9a9dad 50%, #474b58 75%, #101114 100%)',
            }}
          />
          <div style={{ fontWeight: 700, fontSize: 18 }}>Grayscale</div>
          <div style={{ fontSize: 13, color: '#6a6e83' }}>
            Neutral foundation palette for surfaces, borders, and text hierarchy.
          </div>
        </a>

        <a
          href="/?path=/docs/foundation-typography--docs"
          style={{ ...cardBaseStyle, borderColor: '#eadf9f' }}
          title="Open Typography"
        >
          <div
            style={{
              height: 40,
              borderRadius: 8,
              background:
                'linear-gradient(90deg, #fff76b 0%, #ffe86a 20%, #ffd24d 45%, #ffb84a 70%, #fb7b2d 100%)',
            }}
          />
          <div style={{ fontWeight: 700, fontSize: 18 }}>Typography</div>
          <div style={{ fontSize: 13, color: '#6a6e83' }}>
            Type scale reference with real Figma metrics.
          </div>
        </a>

        <a
          href="/?path=/docs/forms-and-input-input-field--docs"
          style={{ ...cardBaseStyle, borderColor: '#e9e3c2', textDecoration: 'none' }}
          title="Open Input Field"
        >
          <div
            style={{
              height: 40,
              borderRadius: 8,
              background:
                'linear-gradient(90deg, #ffffff 0%, #fff7d6 25%, #ffe27a 50%, #ffc94a 75%, #ffae2e 100%)',
              border: '1px solid #f4e58b',
            }}
          />
          <div style={{ fontWeight: 700, fontSize: 18 }}>Input field</div>
          <div style={{ fontSize: 13, color: '#6a6e83' }}>
            Text input with states, label, helper/error, and prefix/suffix.
          </div>
        </a>
      </div>
    </div>
  ),
};
