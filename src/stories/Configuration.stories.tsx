import type { Meta, StoryObj } from '@storybook/react-vite';
import { Configuration } from './Configuration';

const meta = {
  title: 'Configuration',
  component: Configuration,
  parameters: {
    layout: 'fullscreen',
    docs: { disable: true },
  },
  tags: ['!autodocs'],
} satisfies Meta<typeof Configuration>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Theme Configurator',
};
