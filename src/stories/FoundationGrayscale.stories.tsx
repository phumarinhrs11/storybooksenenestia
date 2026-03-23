import type { Meta, StoryObj } from '@storybook/react-vite';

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
    name: `${step}`,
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

export const Scale: Story = {
  render: () => (
    <div style={{ padding: 16, overflowX: 'auto' }}>
      <div style={{ display: 'flex', gap: 16, width: 'max-content' }}>
        {grayscaleScale.map((item) => (
          <FoundationColor
            key={item.step}
            name={`Foundation.Grayscale.${item.step}`}
            value={item.value}
            contrast="Lc 00 / Lc 00"
            note={item.note}
          />
        ))}
      </div>
    </div>
  ),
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
