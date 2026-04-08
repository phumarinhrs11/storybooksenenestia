import type { Preview } from '@storybook/react-vite'

const preview: Preview = {
  parameters: {
    options: {
      storySort: {
        order: [
          'Getting Started',
          'Configuration',
          'Components',
          ['*'],
          'Foundation',
          ['*', 'Color', ['Semantic Color', '*'], 'Typography'],
          'Forms and Input',
          ['Input Field', 'Text Area', 'Checkbox', 'Time Picker', '*'],
          'Example',
        ],
      },
    },
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
};

export default preview;