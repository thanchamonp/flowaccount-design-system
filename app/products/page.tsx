'use client';

import { useState } from 'react';
import { FANavigation } from '../../src/components/FANavigation';
import { FAButton } from '../../src/components/FAButton';
import { FACheckbox } from '../../src/components/FACheckbox';
import { FAInputText, FAInputIcons } from '../../src/components/FAInput';
import { FASideMenu, type SideMenuSection } from '../../src/components/FASideMenu';
import { FATab, FATabGroup } from '../../src/components/FATabs';
import {
  LogoFlowAccount,
  topItems,
  midItems,
  bottomItems,
} from '../../src/components/FANavigationIcons';

// Tailwind SVG fix
const resetCSS = `
  .products-page svg {
    display: inline !important;
    box-sizing: content-box !important;
  }
`;

// ─── Menu config per nav item ──────────────────────────────

type MenuConfig = {
  title: string;
  sections: SideMenuSection[];
};

const menuMap: Record<string, MenuConfig> = {
  sell: {
    title: 'เอกสารขาย',
    sections: [
      { items: [
        { label: 'ใบเสนอราคา', active: true },
        { label: 'ใบวางบิล/ใบแจ้งหนี้' },
        { label: 'ใบกำกับภาษี' },
        { label: 'ใบเสร็จรับเงิน' },
      ]},
      { items: [{ label: 'ขายเงินสด' }] },
      { items: [{ label: 'ใบลดหนี้' }, { label: 'ใบเพิ่มหนี้' }] },
    ],
  },
  buy: {
    title: 'เอกสารซื้อ',
    sections: [
      { items: [
        { label: 'ใบสั่งซื้อ', active: true },
        { label: 'ใบรับสินค้า' },
      ]},
    ],
  },
  expenses: {
    title: 'ค่าใช้จ่าย',
    sections: [
      { items: [
        { label: 'ค่าใช้จ่าย', active: true },
        { label: 'ภาษี ณ ที่จ่าย' },
        { label: 'ตั้งค่าจ่ายชำระ' },
      ]},
      { items: [{ label: 'จัดการทรัพย์สิน' }] },
    ],
  },
  products: {
    title: 'สินค้า',
    sections: [
      { items: [
        { label: 'สินค้า', active: true },
        { label: 'โอนสินค้า' },
        { label: 'คลังสินค้า' },
      ]},
      { items: [{ label: 'สินค้าใกล้หมด' }] },
    ],
  },
  contacts: {
    title: 'ผู้ติดต่อ',
    sections: [
      { items: [
        { label: 'ลูกค้า', active: true },
        { label: 'ผู้จำหน่าย' },
      ]},
    ],
  },
  reports: {
    title: 'รายงาน',
    sections: [
      { items: [
        { label: 'ขาย', active: true },
        { label: 'ซื้อ' },
        { label: 'ค่าใช้จ่าย' },
        { label: 'วิเคราะห์' },
        { label: 'สินค้าคงเหลือ' },
        { label: 'ภาษี' },
        { label: 'บัญชี' },
      ]},
    ],
  },
  accounting: {
    title: 'บริหารบัญชี',
    sections: [
      { items: [
        { label: 'สมุดรายวัน', active: true },
        { label: 'สมุดรายวันซื้อ' },
        { label: 'สมุดรายวันขาย' },
        { label: 'สมุดรายวันรับ' },
        { label: 'สมุดรายวันจ่าย' },
      ]},
      { items: [{ label: 'ปิดบัญชี' }] },
    ],
  },
};

// ─── Small icons ───────────────────────────────────────────

const HeartIcon = () => (
  <svg width={14} height={14} viewBox="0 0 14 14" fill="none">
    <path d="M7 12.5s-5.5-3.5-5.5-7A3 3 0 017 3.5a3 3 0 015.5 2c0 3.5-5.5 7-5.5 7z" fill="#fff" />
  </svg>
);

const QuestionIcon = () => (
  <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="9" fill="#2898cb" />
    <text x="10" y="14" textAnchor="middle" fontSize="12" fill="white" fontFamily="sans-serif" fontWeight="700">?</text>
  </svg>
);

const CopyIcon = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
    <rect x="5" y="5" width="8" height="8" rx="1" stroke="#aab2bd" strokeWidth={1.2} fill="none" />
    <path d="M3 11V3a1 1 0 011-1h8" stroke="#aab2bd" strokeWidth={1.2} strokeLinecap="round" />
  </svg>
);

const MoreIcon = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
    <circle cx="4" cy="8" r="1.5" fill="#646e7a" />
    <circle cx="8" cy="8" r="1.5" fill="#646e7a" />
    <circle cx="12" cy="8" r="1.5" fill="#646e7a" />
  </svg>
);

const SortIcon = () => (
  <svg width={10} height={10} viewBox="0 0 10 10" fill="none">
    <path d="M5 2l3 4H2l3-4z" fill="#fff" />
  </svg>
);

const ImagePlaceholder = () => (
  <div style={{
    width: 40, height: 40, borderRadius: 4,
    background: '#e6e9ee', display: 'flex',
    alignItems: 'center', justifyContent: 'center',
  }}>
    <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
      <rect x="2" y="4" width="16" height="12" rx="1" stroke="#aab2bd" strokeWidth={1.2} fill="none" />
      <circle cx="7" cy="9" r="1.5" stroke="#aab2bd" strokeWidth={1} fill="none" />
      <path d="M2 14l4-3 3 2 4-4 5 5" stroke="#aab2bd" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

const BoxIcon = () => (
  <svg width={14} height={14} viewBox="0 0 14 14" fill="none">
    <path d="M7 1L1 4v6l6 3 6-3V4L7 1z" stroke="#434a54" strokeWidth={1} strokeLinejoin="round" fill="none" />
    <path d="M1 4l6 3 6-3M7 7v6" stroke="#434a54" strokeWidth={1} strokeLinejoin="round" />
  </svg>
);

const ChatIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" fill="white" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg width={12} height={12} viewBox="0 0 12 12" fill="none">
    <path d="M3 4.5l3 3 3-3" stroke="#434a54" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ─── Page ──────────────────────────────────────────────────

export default function ProductsPage() {
  const [activeNav, setActiveNav] = useState('products');
  const currentMenu = menuMap[activeNav] ?? menuMap.products;
  const [sections, setSections] = useState(currentMenu.sections);

  const handleNavClick = (id: string) => {
    setActiveNav(id);
    const menu = menuMap[id];
    if (menu) setSections(menu.sections);
  };

  const handleMenuClick = (label: string) => {
    setSections(prev =>
      prev.map(section => ({
        items: section.items.map(item => ({
          ...item,
          active: item.label === label,
        })),
      }))
    );
  };

  return (
    <div className="products-page" style={{ display: 'flex', height: '100vh', fontFamily: 'Sarabun, sans-serif', background: '#f6f7f8' }}>
      <style dangerouslySetInnerHTML={{ __html: resetCSS }} />

      {/* Primary nav — click to switch side menu */}
      <FANavigation
        logoSlot={<LogoFlowAccount />}
        topItems={topItems}
        midItems={midItems}
        bottomItems={bottomItems}
        activeId={activeNav}
        onItemClick={handleNavClick}
      />

      {/* Side menu — linked to nav selection */}
      <FASideMenu
        title={currentMenu.title}
        sections={sections}
        language="TH"
        customerId="N8574069"
        onItemClick={handleMenuClick}
      />

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Top banner */}
        <div style={{
          background: '#e8f4f8',
          borderBottom: '1px solid #cce8f0',
          padding: '8px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          fontSize: 14,
          color: '#434a54',
          position: 'relative',
        }}>
          <span>แพ็กเกจทดลองใช้งานฟรีของคุณหมดอายุแล้ว สามารถอัปเกรดได้ที่นี่</span>
          <button style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: '#ed5564', border: 'none', borderRadius: 20,
            padding: '6px 16px', color: '#fff', fontSize: 14,
            fontFamily: 'Sarabun, sans-serif', cursor: 'pointer', fontWeight: 500,
          }}>
            <HeartIcon /> สมัครแพ็กเกจ
          </button>
          <div style={{ position: 'absolute', right: 20 }}>
            <QuestionIcon />
          </div>
        </div>

        {/* Page header */}
        <div style={{ padding: '20px 24px 0', background: '#fff' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h1 style={{ fontSize: 28, fontWeight: 400, color: '#2898cb', margin: 0, fontFamily: "'Prompt', Sarabun, sans-serif", lineHeight: '38px' }}>
                รายการสินค้าทั้งหมด
              </h1>
              <div style={{ fontSize: 14, color: '#aab2bd', marginTop: 2, fontFamily: 'Sarabun, sans-serif' }}>
                รายการสินค้า
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <FAButton label="นำเข้ารายการสินค้า" variant="outline-primary" />
              <FAButton label="สร้างใหม่" variant="success" fullWidth />
            </div>
          </div>

          {/* Filter tabs — using FATab from Storybook */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginTop: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <FAButton label="แสดงทั้งหมด" variant="outline-primary" size="small" />

              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: 8 }}>
                {[
                  { label: 'บริการ', icon: '▲' },
                  { label: 'สินค้าไม่นับสต็อก', icon: '▲' },
                  { label: 'สินค้านับสต็อก', icon: '▲' },
                ].map((tab, i) => (
                  <div key={i} style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    padding: '4px 16px', border: '1px solid #ccd0d9',
                    borderRadius: 15, fontSize: 14, color: '#434a54',
                    background: '#fff', cursor: 'pointer', height: 30,
                    fontFamily: 'Sarabun, sans-serif',
                  }}>
                    <BoxIcon /> {tab.label}
                  </div>
                ))}
              </div>

              {/* Warehouse dropdown */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '4px 12px', border: '1px solid #ccd0d9',
                borderRadius: 4, fontSize: 14, color: '#434a54',
                background: '#fff', cursor: 'pointer', height: 30,
                marginLeft: 8, fontFamily: 'Sarabun, sans-serif',
              }}>
                คลังทั้งหมด <ChevronDownIcon />
              </div>

              <div style={{ cursor: 'pointer', display: 'flex', padding: 4, marginLeft: 8 }}>
                <CopyIcon />
              </div>
            </div>

            <div style={{ flex: 1 }} />

            {/* Search input — from Storybook */}
            <FAInputText
              placeholder="ค้นหาจาก ชื่อ, รหัสสินค้า หรือบาร์โค้ด"
              iconLeft={FAInputIcons.search()}
              showClear
            />
          </div>
        </div>

        {/* Table */}
        <div style={{ flex: 1, padding: '0 24px', overflow: 'auto', background: '#fff' }}>
          {/* Table header */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '40px 120px 1fr 160px 140px 140px 40px',
            alignItems: 'center',
            background: '#2898cb',
            color: '#fff',
            fontSize: 14,
            fontWeight: 500,
            height: 40,
            borderRadius: '4px 4px 0 0',
            marginTop: 12,
          }}>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <FACheckbox />
            </div>
            <div style={{ padding: '0 12px' }}>รหัสสินค้า</div>
            <div style={{ padding: '0 12px', display: 'flex', alignItems: 'center', gap: 4 }}>
              ชื่อสินค้า <SortIcon />
            </div>
            <div style={{ padding: '0 12px', textAlign: 'right' }}>ราคาต่อหน่วย</div>
            <div style={{ padding: '0 12px', textAlign: 'right' }}>จำนวนคงคลัง</div>
            <div style={{ padding: '0 12px' }}>หมวดสินค้า</div>
            <div />
          </div>

          {/* Table row */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '40px 120px 1fr 160px 140px 140px 40px',
            alignItems: 'center',
            fontSize: 14,
            color: '#434a54',
            height: 56,
            borderBottom: '1px solid #e6e9ee',
            background: '#fff',
          }}>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <FACheckbox />
            </div>
            <div style={{ padding: '0 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
              <ImagePlaceholder />
            </div>
            <div style={{ padding: '0 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
              <BoxIcon />
              สินค้าตัวอย่าง
            </div>
            <div style={{ padding: '0 12px', textAlign: 'right' }}>900.00</div>
            <div style={{ padding: '0 12px', textAlign: 'right' }}>-</div>
            <div style={{ padding: '0 12px' }} />
            <div style={{ display: 'flex', justifyContent: 'center', cursor: 'pointer' }}>
              <MoreIcon />
            </div>
          </div>
        </div>

        {/* Pagination */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '8px 24px', borderTop: '1px solid #e6e9ee',
          background: '#fff', fontSize: 14, color: '#434a54',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>รายการต่อหน้า</span>
            <select style={{
              padding: '4px 8px', border: '1px solid #ccd0d9',
              borderRadius: 4, fontSize: 14, fontFamily: 'Sarabun, sans-serif',
              color: '#434a54', background: '#fff',
            }}>
              <option>20</option>
              <option>50</option>
              <option>100</option>
            </select>
          </div>
          <span style={{ color: '#2898cb', cursor: 'pointer' }}>แสดงยอดรวมทั้งหมด</span>
        </div>
      </div>

      {/* Chat FAB */}
      <div style={{
        position: 'fixed', bottom: 24, right: 24,
        width: 48, height: 48, borderRadius: '50%',
        background: '#2898cb', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
      }}>
        <ChatIcon />
      </div>
    </div>
  );
}
