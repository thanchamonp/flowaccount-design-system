import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FARadioCard, FARadioCardV2 } from '../src/components/FARadioCard';

const meta = {
  title: 'FlowAccount/Radio Card',
  component: FARadioCard,
  parameters: {
    layout: 'padded',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/vBdphBiQ4gtgNXhp3MYV3n/MD_Test?node-id=203-2351',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    subtitle: { control: 'text' },
    selected: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    title: 'Body text',
    subtitle: 'Body text',
    selected: false,
    disabled: false,
  },
} satisfies Meta<typeof FARadioCard>;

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

export const Disabled: Story = {
  args: { disabled: true },
};

export const InteractiveGroup: Story = {
  name: 'Interactive Group',
  render: () => {
    const [value, setValue] = useState('a');
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <FARadioCard title="ตัวเลือก A" subtitle="รายละเอียด A" selected={value === 'a'} onClick={() => setValue('a')} />
        <FARadioCard title="ตัวเลือก B" subtitle="รายละเอียด B" selected={value === 'b'} onClick={() => setValue('b')} />
        <FARadioCard title="ตัวเลือก C" subtitle="รายละเอียด C" selected={value === 'c'} onClick={() => setValue('c')} />
      </div>
    );
  },
};

export const AllStates: Story = {
  name: 'All States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 24, background: '#fff', borderRadius: 12, border: '1px solid #e6e9ee' }}>
      <Row label="Default"><FARadioCard /></Row>
      <Row label="Selected"><FARadioCard selected /></Row>
      <Row label="Disabled"><FARadioCard disabled /></Row>
    </div>
  ),
};

// ─── Radio Card V2 ──────────────────────────────────────────

export const V2Default: Story = {
  name: 'V2 — Default',
  argTypes: {
    title: { control: 'text' },
    subtitle: { control: 'text' },
    selected: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: { title: 'Topic', subtitle: 'Body text', selected: false, disabled: false } as any,
  render: (args: any) => <FARadioCardV2 title={args.title} subtitle={args.subtitle} selected={args.selected} disabled={args.disabled} />,
};

export const V2Selected: Story = {
  name: 'V2 — Selected',
  args: { title: 'Topic', subtitle: 'Body text', selected: true, disabled: false } as any,
  render: (args: any) => <FARadioCardV2 title={args.title} subtitle={args.subtitle} selected={args.selected} disabled={args.disabled} />,
};

export const V2InteractiveGroup: Story = {
  name: 'V2 — Interactive Group',
  render: () => {
    const [value, setValue] = useState('a');
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <FARadioCardV2 title="แพ็กเกจ A" subtitle="รายละเอียดแพ็กเกจ" selected={value === 'a'} onClick={() => setValue('a')} />
        <FARadioCardV2 title="แพ็กเกจ B" subtitle="รายละเอียดแพ็กเกจ" selected={value === 'b'} onClick={() => setValue('b')} />
        <FARadioCardV2 title="แพ็กเกจ C" subtitle="รายละเอียดแพ็กเกจ" selected={value === 'c'} onClick={() => setValue('c')} />
      </div>
    );
  },
};

export const V2AllStates: Story = {
  name: 'V2 — All States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 24, background: '#fff', borderRadius: 12, border: '1px solid #e6e9ee' }}>
      <Row label="Default"><FARadioCardV2 /></Row>
      <Row label="Selected"><FARadioCardV2 selected /></Row>
      <Row label="Disabled"><FARadioCardV2 disabled /></Row>
    </div>
  ),
};
