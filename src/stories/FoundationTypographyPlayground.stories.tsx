import type { Meta, StoryObj } from '@storybook/react-vite';
import { FoundationTypographyPlayground } from './FoundationTypographyPlayground';

const meta = {
  title: 'Foundation/Typography/Playground',
  component: FoundationTypographyPlayground,
  parameters: {
    layout: 'fullscreen',
    docs: { disable: true },
  },
  tags: ['!autodocs'],
} satisfies Meta<typeof FoundationTypographyPlayground>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Type Scale Playground',
};
