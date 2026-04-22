import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FAMainMenuTab, FASubMenuTab, FASellMenuTab, FANavTabGroup } from '../src/components/FANavTab';

const meta = {
  title: 'FlowAccount/Navigation Tab',
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/vBdphBiQ4gtgNXhp3MYV3n/MD_Test?node-id=199-2991',
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

// ─── Main Menu Tab ──────────────────────────────────────────

export const MainMenuTab: Story = {
  name: 'Main Menu Tab',
  argTypes: {
    label: { control: 'text' },
    selected: { control: 'boolean' },
    forceHover: { control: 'boolean' },
  },
  args: {
    label: 'ชื่อเมนู',
    selected: false,
    forceHover: false,
  } as any,
  render: (args: any) => <FAMainMenuTab label={args.label} selected={args.selected} forceHover={args.forceHover} />,
};

export const MainMenuAllStates: Story = {
  name: 'Main Menu — All States',
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <FAMainMenuTab label="Default" />
      <FAMainMenuTab label="Hover" forceHover />
      <FAMainMenuTab label="Selected" selected />
    </div>
  ),
};

// ─── Sub Menu Tab ───────────────────────────────────────────

export const SubMenuTab: Story = {
  name: 'Sub Menu Tab',
  argTypes: {
    label: { control: 'text' },
    selected: { control: 'boolean' },
    forceHover: { control: 'boolean' },
  },
  args: {
    label: 'ชื่อเมนู',
    selected: false,
    forceHover: false,
  } as any,
  render: (args: any) => <FASubMenuTab label={args.label} selected={args.selected} forceHover={args.forceHover} />,
};

export const SubMenuAllStates: Story = {
  name: 'Sub Menu — All States',
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <FASubMenuTab label="Default" />
      <FASubMenuTab label="Hover" forceHover />
      <FASubMenuTab label="Selected" selected />
    </div>
  ),
};

// ─── Sell Menu Tab ──────────────────────────────────────────

export const SellMenuTab: Story = {
  name: 'Sell Menu Tab',
  argTypes: {
    label: { control: 'text' },
    selected: { control: 'boolean' },
    showCrown: { control: 'boolean' },
  },
  args: {
    label: 'ชื่อเมนู',
    selected: false,
    showCrown: false,
  } as any,
  render: (args: any) => <FASellMenuTab label={args.label} selected={args.selected} forceHover={args.forceHover} showCrown={args.showCrown} />,
};

export const SellMenuAllStates: Story = {
  name: 'Sell Menu — All States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <FASellMenuTab label="Default" />
        <FASellMenuTab label="Hover" forceHover />
        <FASellMenuTab label="Selected" selected />
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <FASellMenuTab label="Default" showCrown />
        <FASellMenuTab label="Hover" forceHover showCrown />
        <FASellMenuTab label="Selected" selected showCrown />
      </div>
    </div>
  ),
};

// ─── Interactive Tab Group ──────────────────────────────────

export const NavTabGroupMain: Story = {
  name: 'Tab Group — Main Menu',
  argTypes: {
    variant: { control: 'select', options: ['main', 'sub', 'sell', 'sell-crown'] },
    tab1: { control: 'text', name: 'Tab 1' },
    tab2: { control: 'text', name: 'Tab 2' },
    tab3: { control: 'text', name: 'Tab 3' },
  },
  args: {
    variant: 'main',
    tab1: 'รายรับ',
    tab2: 'ใบเสนอราคา',
    tab3: 'ใบแจ้งหนี้',
  } as any,
  render: (args: any) => (
    <FANavTabGroup
      variant={args.variant}
      tabs={[
        { label: args.tab1 },
        { label: args.tab2 },
        { label: args.tab3 },
      ]}
    />
  ),
};

export const NavTabGroupSub: Story = {
  name: 'Tab Group — Sub Menu',
  render: () => (
    <FANavTabGroup
      variant="sub"
      tabs={[
        { label: 'ทั้งหมด' },
        { label: 'ฉบับร่าง' },
        { label: 'รออนุมัติ' },
        { label: 'อนุมัติแล้ว' },
      ]}
    />
  ),
};

export const NavTabGroupSellCrown: Story = {
  name: 'Tab Group — Sell with Crown',
  render: () => (
    <FANavTabGroup
      variant="sell-crown"
      tabs={[
        { label: 'ใบเสนอราคา' },
        { label: 'ใบแจ้งหนี้' },
        { label: 'ใบเสร็จรับเงิน' },
      ]}
    />
  ),
};

// ─── All Navigation Tabs ────────────────────────────────────

export const AllNavigationTabs: Story = {
  name: 'All Navigation Tabs',
  render: () => (
    <div style={{ display: 'flex', gap: 32 }}>
      <div>
        <h3 style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 12, fontWeight: 400, color: '#636e7a', marginBottom: 6 }}>Main Menu → Tabs</h3>
        <div style={{ display: 'flex', gap: 8 }}>
          <FAMainMenuTab label="Default" />
          <FAMainMenuTab label="Selected" selected />
        </div>
      </div>
      <div>
        <h3 style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 12, fontWeight: 400, color: '#636e7a', marginBottom: 6 }}>Sub Menu → Tabs</h3>
        <div style={{ display: 'flex', gap: 8 }}>
          <FASubMenuTab label="Default" />
          <FASubMenuTab label="Selected" selected />
        </div>
      </div>
      <div>
        <h3 style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 12, fontWeight: 400, color: '#636e7a', marginBottom: 6 }}>Sell Menu → Tabs</h3>
        <div style={{ display: 'flex', gap: 8 }}>
          <FASellMenuTab label="Default" />
          <FASellMenuTab label="Selected" selected />
        </div>
      </div>
      <div>
        <h3 style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 12, fontWeight: 400, color: '#636e7a', marginBottom: 6 }}>Sell Menu with Crown → Tabs</h3>
        <div style={{ display: 'flex', gap: 8 }}>
          <FASellMenuTab label="Default" showCrown />
          <FASellMenuTab label="Selected" selected showCrown />
        </div>
      </div>
    </div>
  ),
};
