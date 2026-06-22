import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { FALink } from '../src/components/FALink';

const meta = {
  title: 'FlowAccount/Link',
  component: FALink,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/vBdphBiQ4gtgNXhp3MYV3n/MD_Test?node-id=438-9303',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant:      { control: 'select',  options: ['default', 'back', 'icon-only', 'icon-doc'] },
    size:         { control: 'radio',   options: ['md', 'sm'] },
    iconPosition: { control: 'radio',   options: ['left', 'right'] },
    showIcon:     { control: 'boolean' },
    forceHover:   { control: 'boolean' },
    disabled:     { control: 'boolean' },
    label:        { control: 'text' },
    icon:         { control: false },
  },
  args: {
    label: 'ข้อความลิงก์',
    variant: 'default',
    size: 'md',
    iconPosition: 'right',
    showIcon: false,
    forceHover: false,
    disabled: false,
    onClick: fn(),
  },
} satisfies Meta<typeof FALink>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Default ─────────────────────────────────────────────────

export const Default: Story = {
  args: { label: 'ข้อความลิงก์', variant: 'default', size: 'md' },
};

export const DefaultHover: Story = {
  name: 'Default (Hover)',
  args: { label: 'ข้อความลิงก์', variant: 'default', size: 'md', forceHover: true },
};

export const DefaultSmall: Story = {
  name: 'Default (Small)',
  args: { label: 'ข้อความลิงก์', variant: 'default', size: 'sm' },
};

export const DefaultDisabled: Story = {
  name: 'Default (Disabled)',
  args: { label: 'ข้อความลิงก์', variant: 'default', disabled: true },
};

// ─── With icon ────────────────────────────────────────────────

export const IconRight: Story = {
  name: 'Icon Right',
  args: { label: 'ลิงก์', variant: 'default', size: 'md', showIcon: true, iconPosition: 'right' },
};

export const IconRightHover: Story = {
  name: 'Icon Right (Hover)',
  args: { label: 'ลิงก์', variant: 'default', size: 'md', showIcon: true, iconPosition: 'right', forceHover: true },
};

export const IconLeft: Story = {
  name: 'Icon Left',
  args: { label: 'ลิงก์', variant: 'default', size: 'md', showIcon: true, iconPosition: 'left' },
};

export const IconLeftHover: Story = {
  name: 'Icon Left (Hover)',
  args: { label: 'ลิงก์', variant: 'default', size: 'md', showIcon: true, iconPosition: 'left', forceHover: true },
};

export const IconSmall: Story = {
  name: 'Icon Right (Small)',
  args: { label: 'ลิงก์', variant: 'default', size: 'sm', showIcon: true, iconPosition: 'right' },
};

export const IconDisabled: Story = {
  name: 'Icon (Disabled)',
  args: { label: 'ลิงก์', variant: 'default', size: 'md', showIcon: true, disabled: true },
};

// ─── Icon only ────────────────────────────────────────────────

export const IconOnly: Story = {
  name: 'Icon Only',
  args: { variant: 'icon-only', size: 'md' },
};

export const IconOnlyHover: Story = {
  name: 'Icon Only (Hover)',
  args: { variant: 'icon-only', size: 'md', forceHover: true },
};

export const IconOnlyDisabled: Story = {
  name: 'Icon Only (Disabled)',
  args: { variant: 'icon-only', disabled: true },
};

// ─── Icon Doc (stacked icon + label) ─────────────────────────

export const IconDoc: Story = {
  name: 'Icon Doc',
  args: { label: 'ชื่อคำสั่ง', variant: 'icon-doc' },
};

export const IconDocHover: Story = {
  name: 'Icon Doc (Hover)',
  args: { label: 'ชื่อคำสั่ง', variant: 'icon-doc', forceHover: true },
};

export const IconDocDisabled: Story = {
  name: 'Icon Doc (Disabled)',
  args: { label: 'ชื่อคำสั่ง', variant: 'icon-doc', disabled: true },
};

// ─── Back ─────────────────────────────────────────────────────

export const Back: Story = {
  args: { label: 'ย้อนกลับ', variant: 'back' },
};

export const BackHover: Story = {
  name: 'Back (Hover)',
  args: { label: 'ย้อนกลับ', variant: 'back', forceHover: true },
};

export const BackDisabled: Story = {
  name: 'Back (Disabled)',
  args: { label: 'ย้อนกลับ', variant: 'back', disabled: true },
};

// ─── All variants ─────────────────────────────────────────────

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
    <div style={{ width: 160, fontSize: 11, color: '#aab2bd', fontFamily: 'sans-serif', textAlign: 'right', flexShrink: 0 }}>
      {label}
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      {children}
    </div>
  </div>
);

const ColHeader = ({ labels }: { labels: string[] }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 24, paddingLeft: 160 + 24 }}>
    {labels.map(l => (
      <div key={l} style={{ fontSize: 10, fontWeight: 600, color: '#ccd0d9', fontFamily: 'sans-serif', textTransform: 'uppercase', letterSpacing: '0.5px', width: 80 }}>
        {l}
      </div>
    ))}
  </div>
);

export const AllLinks: Story = {
  name: 'All Links',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 24, background: '#fff', borderRadius: 12, border: '1px solid #e6e9ee' }}>
      <ColHeader labels={['Default', 'Hover', 'Disabled']} />

      <Row label="Text / md">
        <FALink label="ข้อความลิงก์" size="md" />
        <FALink label="ข้อความลิงก์" size="md" forceHover />
        <FALink label="ข้อความลิงก์" size="md" disabled />
      </Row>
      <Row label="Text / sm">
        <FALink label="ข้อความลิงก์" size="sm" />
        <FALink label="ข้อความลิงก์" size="sm" forceHover />
        <FALink label="ข้อความลิงก์" size="sm" disabled />
      </Row>
      <Row label="Icon right / md">
        <FALink label="ลิงก์" size="md" showIcon iconPosition="right" />
        <FALink label="ลิงก์" size="md" showIcon iconPosition="right" forceHover />
        <FALink label="ลิงก์" size="md" showIcon iconPosition="right" disabled />
      </Row>
      <Row label="Icon left / md">
        <FALink label="ลิงก์" size="md" showIcon iconPosition="left" />
        <FALink label="ลิงก์" size="md" showIcon iconPosition="left" forceHover />
        <FALink label="ลิงก์" size="md" showIcon iconPosition="left" disabled />
      </Row>
      <Row label="Icon right / sm">
        <FALink label="ลิงก์" size="sm" showIcon iconPosition="right" />
        <FALink label="ลิงก์" size="sm" showIcon iconPosition="right" forceHover />
        <FALink label="ลิงก์" size="sm" showIcon iconPosition="right" disabled />
      </Row>
      <Row label="Icon only">
        <FALink variant="icon-only" />
        <FALink variant="icon-only" forceHover />
        <FALink variant="icon-only" disabled />
      </Row>
      <Row label="Icon doc">
        <FALink label="ชื่อคำสั่ง" variant="icon-doc" />
        <FALink label="ชื่อคำสั่ง" variant="icon-doc" forceHover />
        <FALink label="ชื่อคำสั่ง" variant="icon-doc" disabled />
      </Row>
      <Row label="Back">
        <FALink label="ย้อนกลับ" variant="back" />
        <FALink label="ย้อนกลับ" variant="back" forceHover />
        <FALink label="ย้อนกลับ" variant="back" disabled />
      </Row>
    </div>
  ),
  parameters: { layout: 'padded' },
};
