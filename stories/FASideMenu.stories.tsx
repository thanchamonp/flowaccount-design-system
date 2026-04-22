import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FASideMenu, type SideMenuSection } from '../src/components/FASideMenu';

const meta = {
  title: 'FlowAccount/Side Menu',
  component: FASideMenu,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/GapVRIymzO02sJTywH7amD/New-DS?node-id=151-2871',
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof FASideMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── TH Menu Data ──────────────────────────────────────────

const sellSectionsTH: SideMenuSection[] = [
  { items: [
    { label: 'ใบเสนอราคา', active: true },
    { label: 'ใบวางบิล' },
    { label: 'ใบกำกับภาษี' },
    { label: 'ใบเสร็จรับเงิน' },
  ]},
  { items: [{ label: 'ขายเงินสด' }] },
  { items: [
    { label: 'ใบลดหนี้' },
    { label: 'ใบเพิ่มหนี้' },
  ]},
];

const buySectionsTH: SideMenuSection[] = [
  { items: [
    { label: 'ใบสั่งซื้อ', active: true },
    { label: 'ใบรับสินค้า' },
  ]},
];

const expenseSectionsTH: SideMenuSection[] = [
  { items: [
    { label: 'ค่าใช้จ่าย', active: true },
    { label: 'ภาษี ณ ที่จ่าย' },
    { label: 'ตั้งค่าจ่ายชำระ' },
  ]},
  { items: [{ label: 'จัดการทรัพย์สิน' }] },
];

const accountingSectionsTH: SideMenuSection[] = [
  { items: [
    { label: 'สมุดรายวัน', active: true },
    { label: 'สมุดรายวันซื้อ' },
    { label: 'สมุดรายวันขาย' },
    { label: 'สมุดรายวันรับ' },
    { label: 'สมุดรายวันจ่าย' },
    { label: 'สมุดรายวันทั่วไป' },
  ]},
  { items: [{ label: 'ปิดบัญชี' }] },
  { items: [{ label: 'ทะเบียนภาษีขาย' }] },
  { items: [{ label: 'บริหารภาษีมูลค่าเพิ่ม' }] },
];

const reportSectionsTH: SideMenuSection[] = [
  { items: [
    { label: 'ขาย', active: true },
    { label: 'ยอดขายรวม' },
    { label: 'ยอดขายตามสินค้า' },
    { label: 'ยอดขายตามพนักงาน' },
    { label: 'ยอดขายตามลูกค้า' },
    { label: 'ใบวางบิล' },
    { label: 'การเก็บเงิน' },
  ]},
  { items: [{ label: 'ซื้อ' }] },
  { items: [{ label: 'ค่าใช้จ่าย' }] },
  { items: [{ label: 'วิเคราะห์' }] },
  { items: [{ label: 'สินค้าคงเหลือ' }] },
  { items: [{ label: 'ภาษี' }] },
  { items: [{ label: 'บัญชี' }] },
];

const settingSectionsTH: SideMenuSection[] = [
  { items: [
    { label: 'ตั้งค่าเอกสาร', active: true },
    { label: 'ฟังก์ชัน' },
    { label: 'เลขที่และหมวดหมู่' },
    { label: 'รูปแบบเอกสาร' },
    { label: 'โลโก้และตราประทับ' },
    { label: 'วิธีชำระเงิน' },
    { label: 'ธนาคาร' },
    { label: 'สกุลเงิน' },
    { label: 'หมายเหตุเริ่มต้น' },
  ]},
  { items: [{ label: 'บัญชี' }] },
  { items: [
    { label: 'ตั้งค่าผู้ใช้งาน' },
    { label: 'ตั้งค่าสินค้า' },
    { label: 'บริษัทของฉัน' },
  ]},
];

const productSectionsTH: SideMenuSection[] = [
  { items: [
    { label: 'สินค้า', active: true },
    { label: 'โอนสินค้า' },
    { label: 'คลังสินค้า' },
    { label: 'นำเข้าสินค้า' },
    { label: 'คลังสินค้า' },
  ]},
  { items: [
    { label: 'สินค้าใกล้หมด' },
    { label: 'สต็อกต่ำ' },
    { label: 'ตั้งค่าสินค้า' },
  ]},
];

const financeSectionsTH: SideMenuSection[] = [
  { items: [
    { label: 'บัญชีธนาคาร', active: true },
  ]},
];

// ─── EN Menu Data ──────────────────────────────────────────

const sellSectionsEN: SideMenuSection[] = [
  { items: [
    { label: 'Quotation', active: true },
    { label: 'Billing Note/Invoice' },
    { label: 'Tax Invoice' },
    { label: 'Receipt' },
  ]},
  { items: [{ label: 'Cash Sale' }] },
  { items: [
    { label: 'Credit Note' },
    { label: 'Debit Note' },
  ]},
];

const buySectionsEN: SideMenuSection[] = [
  { items: [
    { label: 'Purchase Order', active: true },
    { label: 'Receiving Inventory' },
  ]},
];

const expenseSectionsEN: SideMenuSection[] = [
  { items: [
    { label: 'Expense', active: true },
    { label: 'Withholding Tax' },
    { label: 'Schedule Payment' },
  ]},
  { items: [{ label: 'Asset Management' }] },
];

// ─── Stories ───────────────────────────────────────────────

export const SellTH: Story = {
  name: 'Sell — TH',
  args: {
    title: 'เอกสารขาย',
    sections: sellSectionsTH,
    language: 'TH',
  },
};

export const SellEN: Story = {
  name: 'Sell — EN',
  args: {
    title: 'Sell',
    sections: sellSectionsEN,
    language: 'EN',
  },
};

export const BuyTH: Story = {
  name: 'Buy — TH',
  args: {
    title: 'เอกสารซื้อ',
    sections: buySectionsTH,
    language: 'TH',
  },
};

export const ExpenseTH: Story = {
  name: 'Expense — TH',
  args: {
    title: 'ค่าใช้จ่าย',
    sections: expenseSectionsTH,
    language: 'TH',
  },
};

export const AccountingTH: Story = {
  name: 'Accounting — TH',
  args: {
    title: 'บริหารบัญชี',
    sections: accountingSectionsTH,
    language: 'TH',
  },
};

export const ReportTH: Story = {
  name: 'Report — TH',
  args: {
    title: 'รายงาน',
    sections: reportSectionsTH,
    language: 'TH',
  },
};

export const SettingTH: Story = {
  name: 'Setting — TH',
  args: {
    title: 'การตั้งค่า',
    sections: settingSectionsTH,
    language: 'TH',
  },
};

export const ProductTH: Story = {
  name: 'Product — TH',
  args: {
    title: 'สินค้า',
    sections: productSectionsTH,
    language: 'TH',
  },
};

export const FinanceTH: Story = {
  name: 'Finance — TH',
  args: {
    title: 'การเงิน',
    sections: financeSectionsTH,
    language: 'TH',
  },
};

// ─── Interactive ───────────────────────────────────────────

export const Interactive: Story = {
  name: 'Interactive',
  args: {
    title: 'เอกสารขาย',
    sections: sellSectionsTH,
    language: 'TH',
  },
  render: (args) => {
    const [sections, setSections] = useState(args.sections);

    const handleClick = (label: string) => {
      setSections(prev =>
        prev.map(section => ({
          items: section.items.map(item => ({
            ...item,
            active: item.label === label,
          })),
        }))
      );
    };

    return <FASideMenu {...args} sections={sections} onItemClick={handleClick} />;
  },
};

// ─── All Menus (TH) ───────────────────────────────────────

export const AllMenusTH: Story = {
  name: 'All Menus — TH',
  render: () => (
    <div style={{ display: 'flex', gap: 20 }}>
      <FASideMenu title="เอกสารขาย" sections={sellSectionsTH} language="TH" />
      <FASideMenu title="เอกสารซื้อ" sections={buySectionsTH} language="TH" />
      <FASideMenu title="ค่าใช้จ่าย" sections={expenseSectionsTH} language="TH" />
      <FASideMenu title="บริหารบัญชี" sections={accountingSectionsTH} language="TH" />
      <FASideMenu title="รายงาน" sections={reportSectionsTH} language="TH" />
      <FASideMenu title="การตั้งค่า" sections={settingSectionsTH} language="TH" />
      <FASideMenu title="สินค้า" sections={productSectionsTH} language="TH" />
      <FASideMenu title="การเงิน" sections={financeSectionsTH} language="TH" />
    </div>
  ),
};
