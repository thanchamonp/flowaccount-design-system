import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FARadioButton } from '../src/components/FARadioButton';

const meta = {
  title: 'FlowAccount/Radio Button',
  component: FARadioButton,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/GapVRIymzO02sJTywH7amD/New-DS?node-id=955-4333',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    selected: { control: 'boolean' },
    disabled: { control: 'boolean' },
    error: { control: 'boolean' },
    showLabel: { control: 'boolean' },
    label: { control: 'text' },
    showBackground: { control: 'boolean' },
  },
  args: {
    selected: false,
    disabled: false,
    error: false,
    showLabel: false,
    label: 'Body text',
    showBackground: false,
  },
} satisfies Meta<typeof FARadioButton>;

export default meta;
type Story = StoryObj<typeof meta>;

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <div style={{ width: 130, fontSize: 11, color: '#aab2bd', fontFamily: 'sans-serif', textAlign: 'right', flexShrink: 0 }}>
      {label}
    </div>
    {children}
  </div>
);

export const Default: Story = {
  args: { selected: false },
};

export const Selected: Story = {
  args: { selected: true },
};

export const Error: Story = {
  args: { error: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const SelectedDisabled: Story = {
  args: { selected: true, disabled: true },
};

export const Interactive: Story = {
  name: 'Interactive Group',
  render: () => {
    const [value, setValue] = useState('a');
    const options = [
      { id: 'a', label: 'ตัวเลือก A' },
      { id: 'b', label: 'ตัวเลือก B' },
      { id: 'c', label: 'ตัวเลือก C' },
    ];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {options.map(opt => (
          <div key={opt.id} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <FARadioButton selected={value === opt.id} onChange={() => setValue(opt.id)} />
            <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, lineHeight: '18px', fontWeight: 400, color: '#434a54' }}>
              {opt.label}
            </span>
          </div>
        ))}
      </div>
    );
  },
};

export const AllStates: Story = {
  name: 'All States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 24, background: '#fff', borderRadius: 12, border: '1px solid #e6e9ee' }}>
      <Row label="Default"><FARadioButton /></Row>
      <Row label="Hover"><FARadioButton forceHover /></Row>
      <Row label="Selected"><FARadioButton selected /></Row>
      <Row label="Selected + Hover"><FARadioButton selected forceHover /></Row>
      <Row label="Error"><FARadioButton error /></Row>
      <Row label="Disabled"><FARadioButton disabled /></Row>
      <Row label="Selected + Disabled"><FARadioButton selected disabled /></Row>
    </div>
  ),
  parameters: { layout: 'padded' },
};

const RadioWithText = ({ label = 'Body text', ...props }: { label?: string } & Parameters<typeof FARadioButton>[0]) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <FARadioButton {...props} />
    <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, lineHeight: '18px', fontWeight: 400, color: props.disabled ? '#aab2bd' : '#434a54' }}>{label}</span>
  </div>
);

export const WithText: Story = {
  name: 'Radio with Text',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 24, background: '#fff', borderRadius: 12, border: '1px solid #e6e9ee' }}>
      <Row label="Default"><RadioWithText /></Row>
      <Row label="Hover"><RadioWithText forceHover /></Row>
      <Row label="Selected"><RadioWithText selected /></Row>
      <Row label="Selected + Hover"><RadioWithText selected forceHover /></Row>
      <Row label="Error"><RadioWithText error /></Row>
      <Row label="Disabled"><RadioWithText disabled /></Row>
      <Row label="Selected + Disabled"><RadioWithText selected disabled /></Row>
    </div>
  ),
  parameters: { layout: 'padded' },
};

const RadioWithBg = ({ label = 'Body text', ...props }: { label?: string } & Parameters<typeof FARadioButton>[0]) => {
  const bgColor = props.disabled ? '#f6f7f8' : props.selected ? '#eaf6fc' : '#fff';
  const borderColor = props.disabled ? '#e6e9ee' : props.selected ? '#2898cb' : '#e6e9ee';
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      padding: '8px 12px', borderRadius: 4,
      background: bgColor, border: `1px solid ${borderColor}`,
    }}>
      <FARadioButton {...props} />
      <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, lineHeight: '18px', fontWeight: 400, color: props.disabled ? '#aab2bd' : '#434a54' }}>{label}</span>
    </div>
  );
};

export const WithTextAndBg: Story = {
  name: 'Radio with Text & BG',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 24, background: '#fff', borderRadius: 12, border: '1px solid #e6e9ee' }}>
      <Row label="Default"><RadioWithBg /></Row>
      <Row label="Hover"><RadioWithBg forceHover /></Row>
      <Row label="Selected"><RadioWithBg selected /></Row>
      <Row label="Selected + Hover"><RadioWithBg selected forceHover /></Row>
      <Row label="Disabled"><RadioWithBg disabled /></Row>
      <Row label="Selected + Disabled"><RadioWithBg selected disabled /></Row>
    </div>
  ),
  parameters: { layout: 'padded' },
};
