import type { Meta, StoryObj } from '@storybook/react-vite';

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
    },
  },
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'color' },
  },
} satisfies Meta<typeof FoundationColor>;

export default meta;
type Story = StoryObj<typeof meta>;

const senestiaCiScale = [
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
] as const;

const buildColorStory = (step: number): Story => {
  const item = senestiaCiScale.find((entry) => entry.step === step);
  if (!item) {
    throw new Error(`Missing Senestia CI color step: ${step}`);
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
      name: `Foundation.Senestia CI.${item.step}`,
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
        {senestiaCiScale.map((item) => (
          <FoundationColor
            key={item.step}
            name={`Foundation.Senestia CI.${item.step}`}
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
