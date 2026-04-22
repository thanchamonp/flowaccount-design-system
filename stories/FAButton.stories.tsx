import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { FAButton, type ButtonVariant } from '../src/components/FAButton';

const meta = {
  title: 'FlowAccount/Button',
  component: FAButton,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/CZ9CKhIvofoKeIhO0VDoO9/FA-Design-System?node-id=39-3946',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'success', 'danger', 'outline-primary', 'outline-secondary', 'outline-tertiary'],
    },
    size: { control: 'radio', options: ['medium', 'small'] },
    fontFamily: { control: 'text' },
    showIconLeft:  { control: 'boolean' },
    showIconRight: { control: 'boolean' },
    disabled:  { control: 'boolean' },
    fullWidth: { control: 'boolean' },
  },
  args: {
    onClick: fn(),
    disabled: false,
    showIconLeft: false,
    showIconRight: false,
    fullWidth: false,
  },
} satisfies Meta<typeof FAButton>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Single variant stories ─────────────────────────────────

export const Primary: Story = {
  args: {
    label: 'Button',
    variant: 'primary',
    fullWidth: true,
    disabled: false,
    showIconLeft: false,
    showIconRight: false,
    fontFamily: "Sarabun"
  },
};

export const Success: Story = {
  args: { label: 'Button', variant: 'success' },
};

export const Danger: Story = {
  args: { label: 'Button', variant: 'danger' },
};

export const OutlinePrimary: Story = {
  args: { label: 'Button', variant: 'outline-primary' },
};

export const OutlineSecondary: Story = {
  args: { label: 'Button', variant: 'outline-secondary' },
};

export const OutlineTertiary: Story = {
  args: { label: 'Button', variant: 'outline-tertiary' },
};

export const Small: Story = {
  args: { label: 'Button', variant: 'primary', size: 'small' },
};

export const Disabled: Story = {
  args: { label: 'Button', variant: 'primary', disabled: true },
};

export const WithLeadingIcon: Story = {
  args: { label: 'Button', variant: 'primary', showIconLeft: true },
};

export const WithTrailingIcon: Story = {
  args: { label: 'Button', variant: 'primary', showIconRight: true },
};

export const WithBothIcons: Story = {
  args: { label: 'Button', variant: 'primary', showIconLeft: true, showIconRight: true },
};

export const FullWidth: Story = {
  name: 'Fixed Width',
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <FAButton label="Button" variant="primary" fullWidth size="medium" />
      <FAButton label="Button" variant="primary" fullWidth size="small" />
    </div>
  ),
  parameters: { layout: 'padded' },
};

// ─── All variants ───────────────────────────────────────────

const variants: ButtonVariant[] = ['primary', 'success', 'danger', 'outline-primary', 'outline-secondary', 'outline-tertiary'];

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <div style={{ width: 130, fontSize: 11, color: '#aab2bd', fontFamily: 'sans-serif', textAlign: 'right', flexShrink: 0 }}>
      {label}
    </div>
    {children}
  </div>
);

const ColHeader = ({ label }: { label: string }) => (
  <div style={{ fontSize: 11, fontWeight: 600, color: '#aab2bd', fontFamily: 'sans-serif', textAlign: 'center', paddingLeft: 130 + 12 }}>
    {label}
  </div>
);

export const AllVariants: Story = {
  name: 'All Variants',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 24, background: '#fff', borderRadius: 12, border: '1px solid #e6e9ee' }}>
      <Row label="">
        {variants.map(v => (
          <div key={v} style={{ width: 140, textAlign: 'center', fontSize: 10, fontWeight: 600, color: '#aab2bd', fontFamily: 'sans-serif', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            {v}
          </div>
        ))}
      </Row>
      <Row label="Medium / Default">
        {variants.map(v => <FAButton key={v} label="Button" variant={v} />)}
      </Row>
      <Row label="Medium / Disabled">
        {variants.map(v => <FAButton key={v} label="Button" variant={v} disabled />)}
      </Row>
      <Row label="Small / Default">
        {variants.map(v => <FAButton key={v} label="Button" variant={v} size="small" />)}
      </Row>
      <Row label="Small / Disabled">
        {variants.map(v => <FAButton key={v} label="Button" variant={v} size="small" disabled />)}
      </Row>
      <Row label="Icon Left">
        {variants.map(v => <FAButton key={v} label="Button" variant={v} showIconLeft />)}
      </Row>
      <Row label="Icon Right">
        {variants.map(v => <FAButton key={v} label="Button" variant={v} showIconRight />)}
      </Row>
      <Row label="Both Icons">
        {variants.map(v => <FAButton key={v} label="Button" variant={v} showIconLeft showIconRight />)}
      </Row>
      <Row label="Icon Only (Medium)">
        {variants.map(v => <FAButton key={v} variant={v} showIconLeft />)}
      </Row>
      <Row label="Icon Only (Small)">
        {variants.map(v => <FAButton key={v} variant={v} size="small" showIconLeft />)}
      </Row>
    </div>
  ),
  parameters: { layout: 'padded' },
};

export const SizeComparison: Story = {
  name: 'Size Comparison',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 24, background: '#fff', borderRadius: 12, border: '1px solid #e6e9ee' }}>
      {variants.map(v => (
        <div key={v} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 130, fontSize: 11, color: '#aab2bd', fontFamily: 'sans-serif', textAlign: 'right', flexShrink: 0 }}>{v}</div>
          <FAButton label="Medium" variant={v} size="medium" />
          <FAButton label="Small"  variant={v} size="small"  />
        </div>
      ))}
    </div>
  ),
  parameters: { layout: 'padded' },
};
