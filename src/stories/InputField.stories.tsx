import type { Meta, StoryObj } from '@storybook/react-vite';

import { InputField, type InputFieldProps, type InputFieldState } from './InputField';

const meta = {
  title: 'Forms and Input/Input Field',
  component: InputField,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `# input field

## input field

## Overview
อธิบายว่า Input field คืออะไร ทำหน้าที่อะไรใน UI

ใช้ Input เมื่อต้องการรับข้อมูลสั้น เช่น ชื่อ, รหัส, ตัวเลข

## Anatomy
- \`Label\` **must have**: ข้อความบอกว่า field นี้คืออะไร, required (*) หรือ optional
- \`Input container\` **must have**: กล่องหลัก — border, background, padding ตาม size
- \`Placeholder text\` **must have**: hint text ตอนยังไม่มีค่า
- \`Leading dropdown\` **must have**: เฉพาะ variant Dropdown — prefix element ด้านซ้าย
- \`Trailing icon\` **must have**: clear button, password toggle, search icon ด้านขวา
- \`Helper / Error text\` **must have**: ข้อความใต้ field — helper text ปกติ หรือ error message ตอน invalid
`,
      },
    },
  },
} satisfies Meta<typeof InputField>;

export default meta;
type Story = StoryObj<typeof meta>;

const baseArgs: Omit<InputFieldProps, 'state'> = {
  // Matched to Figma node `46-2501`.
  label: 'Change Text',
  required: false,
  placeholder: 'Placeholder',
  value: '',
  helperText: undefined,
  errorText: undefined,
  leadingDropdownText: undefined,
  trailingIcon: undefined,
};

const make = (state: InputFieldState, extra?: Partial<InputFieldProps>): Story => ({
  args: {
    ...baseArgs,
    state,
    ...(state.includes('invalid') ? { errorText: 'Error message' } : null),
    ...(state.includes('Filled') ? { value: 'Main value' } : null),
    ...(extra ?? {}),
  },
});

export const Idle: Story = make('Idle');
export const IdleHover: Story = make('Idle hover');
export const Active: Story = make('Active');

export const Invalid: Story = make('Idle invalid');
export const InvalidHover: Story = make('Idle invalid hover');

export const Filled: Story = make('Filled');
export const FilledHover: Story = make('Filled hover');
export const FilledInvalid: Story = make('Filled invalid');
export const FilledInvalidHover: Story = make('Filled invalid hover');

export const Disabled: Story = make('Disable');
export const KeyboardFocus: Story = make('Keyboard focus');

export const Skeleton: Story = make('Skeleton', {
  label: 'Change Text',
  required: false,
});

export const FullVariant: Story = {
  args: {
    ...baseArgs,
    state: 'Idle',
    // Matched to Figma node `137-2141` (full anatomy: optional label, leading icon, counter, unit, 2 trailing icons).
    labelRemark: '(optional)',
    leadingIcon: true,
    counter: { value: 0, max: 20 },
    unit: 'Unit',
    trailingIcons: ['clear', 'search'],
    helperText: 'This is a hint text to help user.',
  },
};

