import type { Meta, StoryObj } from '@storybook/react-vite';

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
  { step: 100, value: '#F7F8FA', note: 'Background with Dark Color Text' },
  { step: 200, value: '#EFF2F6', note: 'Background with Dark Color Text' },
  { step: 300, value: '#E5EAF1', note: 'Border' },
  { step: 400, value: '#D7DFEA', note: 'Border' },
  { step: 500, value: '#C6D2E3', note: '1.53:1' },
  { step: 600, value: '#B3C4DC', note: '1.77:1' },
  { step: 700, value: '#9CB3D2', note: '2.14:1' },
  { step: 800, value: '#86A2C9', note: '2.62:1' },
  { step: 900, value: '#6E90BF', note: '3.3:1' },
  { step: 1000, value: '#5273A1', note: 'Main Color', isMainColor: true },
  { step: 1100, value: '#496791', note: '5.75:1' },
  { step: 1200, value: '#3A5274', note: '7.94:1' },
  { step: 1300, value: '#2B3E59', note: '10.87:1' },
  { step: 1400, value: '#1A283C', note: '14.83:1' },
] as const;

const buildColorStory = (step: number): Story => {
  const item = oeThemeScale.find((entry) => entry.step === step);
  if (!item) {
    throw new Error(`Missing OE Theme color step: ${step}`);
  }

  return {
    name: `${step}`,
    parameters: {
      docs: {
        description: {
          story: item.isMainColor ? 'This is the main color' : item.note,
        },
      },
    },
    args: {
      name: `Foundation.OE Theme.${item.step}`,
      value: item.value,
      contrast: 'Lc 00 / Lc 00',
      note: item.note,
      isMainColor: item.isMainColor,
    },
  };
};

export const Scale: Story = {
  render: () => (
    <div style={{ padding: 16, overflowX: 'auto' }}>
      <div style={{ display: 'flex', gap: 16, width: 'max-content' }}>
        {oeThemeScale.map((item) => (
          <FoundationColor
            key={item.step}
            name={`Foundation.OE Theme.${item.step}`}
            value={item.value}
            contrast="Lc 00 / Lc 00"
            note={item.note}
            isMainColor={item.isMainColor}
          />
        ))}
      </div>
    </div>
  ),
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
