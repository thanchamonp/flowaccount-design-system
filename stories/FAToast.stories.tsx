import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FAToast } from '../src/components/FAToast';

const meta = {
  title: 'FlowAccount/Toast',
  component: FAToast,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/0h5AUMlGLKmjyJlrpif88f/CRO-Experiment-Design-2026?node-id=1611-45',
    },
  },
  argTypes: {
    variant:   { control: 'select', options: ['info', 'warning', 'success', 'danger'] },
    layout:    { control: 'radio',  options: ['top-bar', 'side-bar', 'info-card'] },
    iconName:  { control: 'select', options: ['placeholder', 'info', 'warning', 'success', 'danger', 'lightbulb'] },
    subject:   { control: 'text' },
    body:      { control: 'text' },
    showIcon:  { control: 'boolean' },
    showClose: { control: 'boolean' },
    icon:      { table: { disable: true } },
    onClose:   { table: { disable: true } },
  },
  args: {
    variant: 'info',
    layout: 'top-bar',
    iconName: 'placeholder',
    subject: 'Subject Text',
    body: 'Body Text',
    showIcon: true,
    showClose: true,
  },
} satisfies Meta<typeof FAToast>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Top Bar ──────────────────────────────────────────────────

export const TopBarInfo: Story = {
  name: 'Top Bar — Info',
  args: { variant: 'info', layout: 'top-bar' },
};

export const TopBarWarning: Story = {
  name: 'Top Bar — Warning',
  args: { variant: 'warning', layout: 'top-bar' },
};

export const TopBarSuccess: Story = {
  name: 'Top Bar — Success',
  args: { variant: 'success', layout: 'top-bar' },
};

export const TopBarDanger: Story = {
  name: 'Top Bar — Danger',
  args: { variant: 'danger', layout: 'top-bar' },
};

// ─── Side Bar ─────────────────────────────────────────────────

export const SideBarInfo: Story = {
  name: 'Side Bar — Info',
  args: { variant: 'info', layout: 'side-bar' },
};

export const SideBarWarning: Story = {
  name: 'Side Bar — Warning',
  args: { variant: 'warning', layout: 'side-bar' },
};

export const SideBarSuccess: Story = {
  name: 'Side Bar — Success',
  args: { variant: 'success', layout: 'side-bar' },
};

export const SideBarDanger: Story = {
  name: 'Side Bar — Danger',
  args: { variant: 'danger', layout: 'side-bar' },
};

// ─── Info Card ────────────────────────────────────────────────

export const InfoCard: Story = {
  name: 'Info Card',
  args: { layout: 'info-card', subject: 'Title Text', body: 'Body Text' },
};

export const InfoCardNoIcon: Story = {
  name: 'Info Card — No Icon',
  args: { layout: 'info-card', subject: 'Title Text', body: 'Body Text', showIcon: false },
};

// ─── All Toasts ───────────────────────────────────────────────

const Section = ({ title }: { title: string }) => (
  <div style={{ fontSize: 11, fontWeight: 600, color: '#aab2bd', fontFamily: 'sans-serif', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 12 }}>
    {title}
  </div>
);

export const AllToasts: Story = {
  name: 'All Toasts',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, padding: 24, background: '#f6f7fb', borderRadius: 12 }}>
      <div>
        <Section title="Top Bar" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <FAToast variant="info"    layout="top-bar" />
          <FAToast variant="warning" layout="top-bar" />
          <FAToast variant="success" layout="top-bar" />
          <FAToast variant="danger"  layout="top-bar" />
        </div>
      </div>
      <div>
        <Section title="Side Bar" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <FAToast variant="info"    layout="side-bar" />
          <FAToast variant="warning" layout="side-bar" />
          <FAToast variant="success" layout="side-bar" />
          <FAToast variant="danger"  layout="side-bar" />
        </div>
      </div>
      <div>
        <Section title="Info Card" />
        <FAToast layout="info-card" subject="Title Text" body="Body Text" />
      </div>
    </div>
  ),
  parameters: { layout: 'padded' },
};
