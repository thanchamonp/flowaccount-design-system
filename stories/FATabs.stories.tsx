import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import {
  FATab,
  FATabGroup,
  FATabMenu,
  FATabMenuS,
  FATableTab,
  FATableTabLine,
} from '../src/components/FATabs';

const meta = {
  title: 'FlowAccount/Tabs',
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/GapVRIymzO02sJTywH7amD/New-DS?node-id=4574-15282',
    },
  },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj;

// ─── Tab (underline) ───────────────────────────────────────

export const Tab: Story = {
  name: 'Tab',
  argTypes: {
    label: { control: 'text' },
    active: { control: 'boolean' },
  },
  args: {
    label: 'ชื่อหัวข้อ',
    active: true,
  } as any,
  render: (args: any) => <FATab label={args.label} active={args.active} />,
};

export const TabStates: Story = {
  name: 'Tab — All States',
  render: () => (
    <div style={{ display: 'flex', gap: 24 }}>
      <FATab label="Active" active />
      <FATab label="Inactive" active={false} />
    </div>
  ),
};

export const TabGroupInteractive: Story = {
  name: 'Tab Group — Interactive',
  argTypes: {
    tab1: { control: 'text', name: 'Tab 1' },
    tab2: { control: 'text', name: 'Tab 2' },
    tab3: { control: 'text', name: 'Tab 3' },
    tab4: { control: 'text', name: 'Tab 4' },
  },
  args: {
    tab1: 'ทั้งหมด',
    tab2: 'ฉบับร่าง',
    tab3: 'รออนุมัติ',
    tab4: 'อนุมัติแล้ว',
  } as any,
  render: (args: any) => {
    const [active, setActive] = useState(0);
    return (
      <FATabGroup
        tabs={[args.tab1, args.tab2, args.tab3, args.tab4].filter(Boolean)}
        activeIndex={active}
        onTabChange={setActive}
      />
    );
  },
};

// ─── Tab Menu (large) ──────────────────────────────────────

export const TabMenuControl: Story = {
  name: 'Tab Menu',
  argTypes: {
    label: { control: 'text' },
    selected: { control: 'boolean' },
  },
  args: {
    label: 'หัวข้อแถบเมนู',
    selected: true,
  } as any,
  render: (args: any) => <FATabMenu label={args.label} selected={args.selected} />,
};

export const TabMenuStates: Story = {
  name: 'Tab Menu — All States',
  render: () => (
    <div style={{ display: 'flex' }}>
      <FATabMenu label="Selected" selected />
      <FATabMenu label="Not Selected" selected={false} />
    </div>
  ),
};

export const TabMenuInteractive: Story = {
  name: 'Tab Menu — Interactive',
  argTypes: {
    tab1: { control: 'text', name: 'Tab 1' },
    tab2: { control: 'text', name: 'Tab 2' },
    tab3: { control: 'text', name: 'Tab 3' },
  },
  args: {
    tab1: 'รายรับ',
    tab2: 'รายจ่าย',
    tab3: 'สรุป',
  } as any,
  render: (args: any) => {
    const [selected, setSelected] = useState(0);
    const tabs = [args.tab1, args.tab2, args.tab3].filter(Boolean);
    return (
      <div style={{ display: 'flex' }}>
        {tabs.map((label: string, i: number) => (
          <FATabMenu
            key={i}
            label={label}
            selected={i === selected}
            onClick={() => setSelected(i)}
          />
        ))}
      </div>
    );
  },
};

// ─── Tab Menu S (small) ────────────────────────────────────

export const TabMenuSControl: Story = {
  name: 'Tab Menu S',
  argTypes: {
    label: { control: 'text' },
    selected: { control: 'boolean' },
  },
  args: {
    label: 'หัวข้อแถบเมนู',
    selected: true,
  } as any,
  render: (args: any) => <FATabMenuS label={args.label} selected={args.selected} />,
};

export const TabMenuSStates: Story = {
  name: 'Tab Menu S — All States',
  render: () => (
    <div style={{ display: 'flex' }}>
      <FATabMenuS label="Selected" selected />
      <FATabMenuS label="Not Selected" selected={false} />
    </div>
  ),
};

// ─── Table Tab (blue header) ───────────────────────────────

export const TableTabControl: Story = {
  name: 'Table Tab',
  argTypes: {
    label: { control: 'text' },
    active: { control: 'boolean' },
  },
  args: {
    label: 'ชื่อแถบ',
    active: true,
  } as any,
  render: (args: any) => <FATableTab label={args.label} active={args.active} />,
};

export const TableTabStates: Story = {
  name: 'Table Tab — All States',
  render: () => (
    <div style={{ display: 'flex' }}>
      <FATableTab label="Active" active />
      <FATableTab label="Inactive" active={false} />
    </div>
  ),
};

export const TableTabInteractive: Story = {
  name: 'Table Tab — Interactive',
  argTypes: {
    tab1: { control: 'text', name: 'Tab 1' },
    tab2: { control: 'text', name: 'Tab 2' },
    tab3: { control: 'text', name: 'Tab 3' },
  },
  args: {
    tab1: 'ทั้งหมด',
    tab2: 'รอดำเนินการ',
    tab3: 'เสร็จสิ้น',
  } as any,
  render: (args: any) => {
    const [active, setActive] = useState(0);
    const tabs = [args.tab1, args.tab2, args.tab3].filter(Boolean);
    return (
      <div style={{ display: 'flex' }}>
        {tabs.map((label: string, i: number) => (
          <FATableTab
            key={i}
            label={label}
            active={i === active}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    );
  },
};

// ─── Table Tab Line ────────────────────────────────────────

export const TableTabLineControl: Story = {
  name: 'Table Tab Line',
  argTypes: {
    width: { control: { type: 'range', min: 50, max: 400, step: 10 } },
  },
  args: {
    width: 200,
  } as any,
  render: (args: any) => <FATableTabLine width={args.width} />,
};

// ─── All Tabs ──────────────────────────────────────────────

export const AllTabs: Story = {
  name: 'All Tabs',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 48, padding: 32, background: '#fff', borderRadius: 12, border: '1px solid #e6e9ee', minWidth: 600 }}>
      <div>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#aab2bd', marginBottom: 16, fontFamily: 'sans-serif' }}>Tab (Underline)</div>
        <FATabGroup tabs={['ชื่อหัวข้อ', 'ชื่อหัวข้อ', 'ชื่อหัวข้อ', 'ชื่อหัวข้อ']} activeIndex={1} />
      </div>

      <div>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#aab2bd', marginBottom: 16, fontFamily: 'sans-serif' }}>Tab Menu (Large)</div>
        <div style={{ display: 'flex' }}>
          <FATabMenu label="หัวข้อแถบเมนู" selected />
          <FATabMenu label="หัวข้อแถบเมนู" />
        </div>
      </div>

      <div>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#aab2bd', marginBottom: 16, fontFamily: 'sans-serif' }}>Tab Menu S (Small)</div>
        <div style={{ display: 'flex' }}>
          <FATabMenuS label="หัวข้อแถบเมนู" selected />
          <FATabMenuS label="หัวข้อแถบเมนู" />
        </div>
      </div>

      <div>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#aab2bd', marginBottom: 16, fontFamily: 'sans-serif' }}>Table Tab (Blue Header)</div>
        <div style={{ display: 'flex' }}>
          <FATableTab label="ชื่อแถบ" active />
          <FATableTab label="ชื่อแถบ" />
        </div>
      </div>

      <div>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#aab2bd', marginBottom: 16, fontFamily: 'sans-serif' }}>Table Tab Line</div>
        <FATableTabLine width={200} />
      </div>
    </div>
  ),
};
