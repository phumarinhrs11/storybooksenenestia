import type { Meta, StoryObj } from '@storybook/react-vite';
import { FoundationIcon } from './FoundationIcon';

const meta = {
  title: 'Foundation/Icons',
  component: FoundationIcon,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Icon library for Senestia Design System — powered by Lucide React. Browse icons by category, adjust size and color, and click any icon to copy its component name.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    defaultSize: {
      control: { type: 'range', min: 12, max: 48, step: 4 },
      description: 'Default icon size in px',
      defaultValue: 24,
    },
    defaultColor: {
      control: { type: 'color' },
      description: 'Default icon color',
      defaultValue: '#1B1D22',
    },
  },
} satisfies Meta<typeof FoundationIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Icon Sheet',
  args: {
    defaultSize: 24,
    defaultColor: '#1B1D22',
  },
};

export const LargePurple: Story = {
  name: 'Large / Brand Purple',
  args: {
    defaultSize: 36,
    defaultColor: '#7c3aed',
  },
};

export const Small: Story = {
  name: 'Small / 16px',
  args: {
    defaultSize: 16,
    defaultColor: '#6a6e83',
  },
};
