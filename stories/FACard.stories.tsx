import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FABankAccountCard, FAPackageHoverCard, FARowSelectSupplierDoc } from '../src/components/FACard';

const meta = {
  title: 'FlowAccount/Card',
  parameters: {
    layout: 'padded',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/vBdphBiQ4gtgNXhp3MYV3n/MD_Test?node-id=199-172',
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

// ─── Bank Account Card ──────────────────────────────────────

export const BankAccountCard: Story = {
  name: 'Bank Account Card',
  argTypes: {
    bankName: { control: 'text' },
    accountNumber: { control: 'text' },
    accountType: { control: 'text' },
    companyName: { control: 'text' },
    flowAccountBalance: { control: 'text' },
    isFavourite: { control: 'boolean' },
    isActive: { control: 'boolean' },
  },
  args: {
    bankName: 'ธ.กสิกรไทย',
    accountNumber: '002-5-93141-4',
    accountType: 'ออมทรัพย์ (บางนา)',
    companyName: 'บริษัท วันทูทรี จำกัด',
    flowAccountBalance: '4,989,200.00',
    isFavourite: false,
    isActive: true,
  } as any,
  render: (args: any) => <FABankAccountCard {...args} />,
};

export const BankAccountAllStates: Story = {
  name: 'Bank Account — All States',
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {/* Default: active, not favourite */}
      <FABankAccountCard />
      {/* Disabled: inactive, grey bg */}
      <FABankAccountCard isActive={false} />
      {/* Active + favourite (hover to see blue bg) */}
      <FABankAccountCard isFavourite />
      {/* Inactive + favourite (hover to see blue bg) */}
      <FABankAccountCard isActive={false} isFavourite />
    </div>
  ),
};

// ─── Package Hover Card ─────────────────────────────────────

export const PackageHover: Story = {
  name: 'Package Hover',
  argTypes: {
    title: { control: 'text' },
    buttonText: { control: 'text' },
  },
  args: {
    title: 'ใช้ฟีเจอร์นี้ได้ในแพ็กเกจ:',
    buttonText: 'สมัครแพ็กเกจเลย',
  } as any,
  render: (args: any) => <FAPackageHoverCard title={args.title} buttonText={args.buttonText} />,
};

// ─── Row Select Supplier Doc ────────────────────────────────

export const RowSelectDoc: Story = {
  name: 'Row Select Supplier Doc',
  argTypes: {
    docNumber: { control: 'text' },
    companyName: { control: 'text' },
    projectName: { control: 'text' },
    date: { control: 'text' },
    amount: { control: 'text' },
    currency: { control: 'text' },
    checked: { control: 'boolean' },
  },
  args: {
    docNumber: 'EXP202506200009',
    companyName: 'บริษัท อินเตอร์เนชั่น ตัวอย่าง จำกัด',
    projectName: 'ชื่อโปรเจ็ค (รายละเอียด)',
    date: '30-04-2025',
    amount: '1,500.00',
    currency: 'AUD',
    checked: false,
  } as any,
  render: (args: any) => (
    <div style={{ width: 800, border: '1px solid #e6e9ee', borderRadius: 8, overflow: 'hidden' }}>
      <FARowSelectSupplierDoc {...args} />
    </div>
  ),
};

export const RowSelectInteractive: Story = {
  name: 'Row Select — Interactive',
  render: () => {
    const [selected, setSelected] = useState<Set<number>>(new Set());
    const toggle = (i: number) => {
      setSelected(prev => {
        const next = new Set(prev);
        next.has(i) ? next.delete(i) : next.add(i);
        return next;
      });
    };
    const docs = [
      { docNumber: 'EXP202506200009', companyName: 'บริษัท อินเตอร์เนชั่น ตัวอย่าง จำกัด', amount: '1,500.00' },
      { docNumber: 'EXP202506200010', companyName: 'บริษัท เทคโนโลยี จำกัด', amount: '3,200.00' },
      { docNumber: 'EXP202506200011', companyName: 'บริษัท ดิจิทัล จำกัด', amount: '850.00' },
    ];
    return (
      <div style={{ width: 800, border: '1px solid #e6e9ee', borderRadius: 8, overflow: 'hidden' }}>
        {docs.map((doc, i) => (
          <FARowSelectSupplierDoc
            key={doc.docNumber}
            {...doc}
            checked={selected.has(i)}
            onChange={() => toggle(i)}
          />
        ))}
      </div>
    );
  },
};

export const AllCards: Story = {
  name: 'All Cards',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div>
        <h3 style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, color: '#aab2bd', marginBottom: 12 }}>Bank Account Card</h3>
        <FABankAccountCard isFavourite />
      </div>
      <div>
        <h3 style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, color: '#aab2bd', marginBottom: 12 }}>Package Hover</h3>
        <FAPackageHoverCard />
      </div>
      <div>
        <h3 style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, color: '#aab2bd', marginBottom: 12 }}>Row Select Supplier Doc</h3>
        <div style={{ width: 800, border: '1px solid #e6e9ee', borderRadius: 8, overflow: 'hidden' }}>
          <FARowSelectSupplierDoc />
          <FARowSelectSupplierDoc checked />
        </div>
      </div>
    </div>
  ),
};
