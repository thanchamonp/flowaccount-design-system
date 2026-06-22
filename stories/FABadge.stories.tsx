import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FABadge, type BadgeVariant } from '../src/components/FABadge';

const meta = {
  title: 'FlowAccount/Badge',
  component: FABadge,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/vBdphBiQ4gtgNXhp3MYV3n/MD_Test?node-id=415-10883',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['neutral', 'info', 'warning', 'success', 'danger', 'pink', 'deleted', 'trial', 'trial-outline'],
    },
    shape: {
      control: 'radio',
      options: ['pill', 'rect'],
    },
    label:         { control: 'text' },
    showIconLeft:  { control: 'boolean' },
    showIconRight: { control: 'boolean' },
    iconLeft:      { control: false },
    iconRight:     { control: false },
  },
  args: {
    label: 'Status',
    variant: 'neutral',
    shape: 'pill',
    showIconLeft: false,
    showIconRight: false,
  },
} satisfies Meta<typeof FABadge>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Pill (inline status) ─────────────────────────────────────

export const Neutral: Story = {
  args: { label: 'Draft', variant: 'neutral', shape: 'pill' },
};

export const Info: Story = {
  args: { label: 'In Progress', variant: 'info', shape: 'pill' },
};

export const Warning: Story = {
  args: { label: 'Pending', variant: 'warning', shape: 'pill' },
};

export const Success: Story = {
  args: { label: 'Approved', variant: 'success', shape: 'pill' },
};

export const Danger: Story = {
  args: { label: 'Rejected', variant: 'danger', shape: 'pill' },
};

export const Pink: Story = {
  args: { label: 'Partials', variant: 'pink', shape: 'pill' },
};

export const Trial: Story = {
  args: { label: 'Trial', variant: 'trial' },
};

export const TrialOutline: Story = {
  name: 'Trial (Outline)',
  args: { label: 'Trial', variant: 'trial-outline' },
};

// ─── Rect (document status) ───────────────────────────────────

export const DocAwaiting: Story = {
  name: 'Doc / Awaiting',
  args: { label: 'รออนุมัติ', variant: 'neutral', shape: 'rect' },
};

export const DocApproved: Story = {
  name: 'Doc / Approved',
  args: { label: 'อนุมัติ', variant: 'warning', shape: 'rect' },
};

export const DocIssued: Story = {
  name: 'Doc / Issued',
  args: { label: 'ดำเนินการแล้ว', variant: 'info', shape: 'rect' },
};

export const DocRejected: Story = {
  name: 'Doc / Rejected',
  args: { label: 'ไม่อนุมัติ', variant: 'danger', shape: 'rect' },
};

export const DocPartials: Story = {
  name: 'Doc / Partials',
  args: { label: 'แบ่งจ่าย', variant: 'pink', shape: 'rect' },
};

export const DocDeposited: Story = {
  name: 'Doc / Deposited',
  args: { label: 'มัดจำแล้ว', variant: 'pink', shape: 'rect' },
};

export const DocDeleted: Story = {
  name: 'Doc / Deleted',
  args: { label: 'Deleted item', variant: 'deleted', shape: 'rect' },
};

// ─── Doc rect with icons ──────────────────────────────────────

export const DocWithIconLeft: Story = {
  name: 'Doc / With Left Icon',
  args: { label: 'อนุมัติ', variant: 'warning', shape: 'rect', showIconLeft: true },
};

export const DocWithIconRight: Story = {
  name: 'Doc / With Right Icon',
  args: { label: 'ดำเนินการแล้ว', variant: 'info', shape: 'rect', showIconRight: true },
};

export const DocWithBothIcons: Story = {
  name: 'Doc / With Both Icons',
  args: { label: 'รออนุมัติ', variant: 'neutral', shape: 'rect', showIconLeft: true, showIconRight: true },
};

// ─── All variants ─────────────────────────────────────────────

const pillVariants: { variant: BadgeVariant; label: string }[] = [
  { variant: 'neutral', label: 'Draft' },
  { variant: 'info',    label: 'In Progress' },
  { variant: 'warning', label: 'Pending' },
  { variant: 'success', label: 'Approved' },
  { variant: 'danger',  label: 'Rejected' },
  { variant: 'pink',    label: 'Partials' },
];

const rectVariants: { variant: BadgeVariant; labelTH: string; labelEN: string }[] = [
  { variant: 'neutral', labelTH: 'รออนุมัติ',      labelEN: 'Awaiting' },
  { variant: 'warning', labelTH: 'อนุมัติ',         labelEN: 'Approved' },
  { variant: 'info',    labelTH: 'ดำเนินการแล้ว',  labelEN: 'Issued' },
  { variant: 'danger',  labelTH: 'ไม่อนุมัติ',      labelEN: 'Rejected' },
  { variant: 'pink',    labelTH: 'แบ่งจ่าย',        labelEN: 'Partials' },
  { variant: 'pink',    labelTH: 'มัดจำแล้ว',       labelEN: 'Deposited' },
  { variant: 'deleted', labelTH: 'ลบแล้ว',          labelEN: 'Deleted item' },
];

const Section = ({ title }: { title: string }) => (
  <div style={{ fontSize: 11, fontWeight: 600, color: '#aab2bd', fontFamily: 'sans-serif', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 12 }}>
    {title}
  </div>
);

export const AllBadges: Story = {
  name: 'All Badges',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, padding: 24, background: '#fff', borderRadius: 12, border: '1px solid #e6e9ee' }}>

      <div>
        <Section title="Pill — Inline Status" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {pillVariants.map(({ variant, label }) => (
            <FABadge key={variant} label={label} variant={variant} shape="pill" />
          ))}
        </div>
      </div>

      <div>
        <Section title="Pill — Trial Tags" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FABadge label="Trial" variant="trial" />
          <FABadge label="Trial" variant="trial-outline" />
        </div>
      </div>

      <div>
        <Section title="Rect — Document Status (TH / EN)" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {rectVariants.map(({ variant, labelTH, labelEN }, i) => (
            <div key={i} style={{ display: 'flex', gap: 12 }}>
              <FABadge label={labelTH} variant={variant} shape="rect" />
              <FABadge label={labelEN} variant={variant} shape="rect" />
            </div>
          ))}
        </div>
      </div>

      <div>
        <Section title="Rect — With Icons" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <FABadge label="Left icon" variant="info"    shape="rect" showIconLeft />
          <FABadge label="Right icon" variant="warning" shape="rect" showIconRight />
          <FABadge label="Both icons" variant="neutral" shape="rect" showIconLeft showIconRight />
        </div>
      </div>

    </div>
  ),
  parameters: { layout: 'padded' },
};
