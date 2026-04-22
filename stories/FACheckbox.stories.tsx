import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FACheckbox } from '../src/components/FACheckbox';

const meta = {
  title: 'FlowAccount/Checkbox',
  component: FACheckbox,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/GapVRIymzO02sJTywH7amD/New-DS?node-id=97-1028',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    checked: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    disabled: { control: 'boolean' },
    showLabel: { control: 'boolean' },
    label: { control: 'text' },
    showBackground: { control: 'boolean' },
  },
  args: {
    checked: false,
    indeterminate: false,
    disabled: false,
    showLabel: false,
    label: 'Body text',
    showBackground: false,
  },
} satisfies Meta<typeof FACheckbox>;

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
  args: { checked: false },
};

export const Checked: Story = {
  args: { checked: true },
};

export const Indeterminate: Story = {
  args: { indeterminate: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const CheckedDisabled: Story = {
  args: { checked: true, disabled: true },
};

export const Interactive: Story = {
  name: 'Interactive',
  render: () => {
    const [checked, setChecked] = useState(false);
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <FACheckbox checked={checked} onChange={setChecked} />
        <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, lineHeight: '18px', fontWeight: 400, color: '#434a54' }}>
          {checked ? 'เลือกแล้ว' : 'ยังไม่เลือก'}
        </span>
      </div>
    );
  },
};

export const AllStates: Story = {
  name: 'All States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 24, background: '#fff', borderRadius: 12, border: '1px solid #e6e9ee' }}>
      <Row label="Default"><FACheckbox /></Row>
      <Row label="Hover"><FACheckbox forceHover /></Row>
      <Row label="Checked"><FACheckbox checked /></Row>
      <Row label="Checked + Hover"><FACheckbox checked forceHover /></Row>
      <Row label="Indeterminate"><FACheckbox indeterminate /></Row>
      <Row label="Disabled"><FACheckbox disabled /></Row>
      <Row label="Checked + Disabled"><FACheckbox checked disabled /></Row>
      <Row label="Indeterminate + Disabled"><FACheckbox indeterminate disabled /></Row>
    </div>
  ),
  parameters: { layout: 'padded' },
};

const CheckboxWithText = ({ label = 'Body text', ...props }: { label?: string } & Parameters<typeof FACheckbox>[0]) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <FACheckbox {...props} />
    <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, lineHeight: '18px', fontWeight: 400, color: props.disabled ? '#aab2bd' : '#434a54' }}>{label}</span>
  </div>
);

export const WithText: Story = {
  name: 'Checkbox with Text',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 24, background: '#fff', borderRadius: 12, border: '1px solid #e6e9ee' }}>
      <Row label="Default"><CheckboxWithText /></Row>
      <Row label="Hover"><CheckboxWithText forceHover /></Row>
      <Row label="Checked"><CheckboxWithText checked /></Row>
      <Row label="Checked + Hover"><CheckboxWithText checked forceHover /></Row>
      <Row label="Indeterminate"><CheckboxWithText indeterminate /></Row>
      <Row label="Disabled"><CheckboxWithText disabled /></Row>
      <Row label="Checked + Disabled"><CheckboxWithText checked disabled /></Row>
      <Row label="Indeterminate + Disabled"><CheckboxWithText indeterminate disabled /></Row>
    </div>
  ),
  parameters: { layout: 'padded' },
};

const CheckboxWithBg = ({ label = 'Body text', ...props }: { label?: string } & Parameters<typeof FACheckbox>[0]) => {
  const isChecked = props.checked || props.indeterminate;
  const bgColor = props.disabled ? '#f6f7f8' : isChecked ? '#eaf6fc' : '#fff';
  const borderColor = props.disabled ? '#e6e9ee' : isChecked ? '#2898cb' : '#e6e9ee';
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      padding: '8px 12px', borderRadius: 4,
      background: bgColor, border: `1px solid ${borderColor}`,
    }}>
      <FACheckbox {...props} />
      <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, lineHeight: '18px', fontWeight: 400, color: props.disabled ? '#aab2bd' : '#434a54' }}>{label}</span>
    </div>
  );
};

export const WithTextAndBg: Story = {
  name: 'Checkbox with Text & BG',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 24, background: '#fff', borderRadius: 12, border: '1px solid #e6e9ee' }}>
      <Row label="Default"><CheckboxWithBg /></Row>
      <Row label="Hover"><CheckboxWithBg forceHover /></Row>
      <Row label="Checked"><CheckboxWithBg checked /></Row>
      <Row label="Checked + Hover"><CheckboxWithBg checked forceHover /></Row>
      <Row label="Indeterminate"><CheckboxWithBg indeterminate /></Row>
      <Row label="Disabled"><CheckboxWithBg disabled /></Row>
      <Row label="Checked + Disabled"><CheckboxWithBg checked disabled /></Row>
      <Row label="Indeterminate + Disabled"><CheckboxWithBg indeterminate disabled /></Row>
    </div>
  ),
  parameters: { layout: 'padded' },
};
