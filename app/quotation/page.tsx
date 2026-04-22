'use client';

import { FANavigation } from '../../src/components/FANavigation';
import { FAButton } from '../../src/components/FAButton';
import { FACheckbox } from '../../src/components/FACheckbox';
import { FASideMenu, type SideMenuSection } from '../../src/components/FASideMenu';
import {
  LogoFlowAccount,
  topItems,
  midItems,
  bottomItems,
} from '../../src/components/FANavigationIcons';

// Fix Tailwind preflight rules that break Storybook inline-style components
// Tailwind sets box-sizing:border-box on everything, but Storybook icons
// use padding on SVGs with content-box sizing to center within 32x32 area
const resetCSS = `
  .quotation-page svg {
    display: inline !important;
    box-sizing: content-box !important;
  }
`;

// ─── Sell menu sections ────────────────────────────────────

const sellSections: SideMenuSection[] = [
  { items: [
    { label: 'ใบเสนอราคา', active: true },
    { label: 'ใบวางบิล/ใบแจ้งหนี้' },
    { label: 'ใบกำกับภาษี' },
  ]},
  { items: [{ label: 'ขายเงินสด' }] },
  { items: [
    { label: 'ใบลดหนี้' },
    { label: 'ใบเพิ่มหนี้' },
  ]},
];

// ─── Small inline icons (not in Storybook) ─────────────────

const CopyIcon = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
    <rect x="5" y="5" width="8" height="8" rx="1" stroke="#aab2bd" strokeWidth={1.2} fill="none" />
    <path d="M3 11V3a1 1 0 011-1h8" stroke="#aab2bd" strokeWidth={1.2} strokeLinecap="round" />
  </svg>
);

const SearchBtn = () => (
  <svg width={18} height={18} viewBox="0 0 18 18" fill="none">
    <circle cx="8" cy="8" r="6" stroke="#aab2bd" strokeWidth={1.5} />
    <path d="M13 13l3.5 3.5" stroke="#aab2bd" strokeWidth={1.5} strokeLinecap="round" />
  </svg>
);

const HeartIcon = () => (
  <svg width={14} height={14} viewBox="0 0 14 14" fill="none">
    <path d="M7 12.5s-5.5-3.5-5.5-7A3 3 0 017 3.5a3 3 0 015.5 2c0 3.5-5.5 7-5.5 7z" fill="#fff" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg width={12} height={12} viewBox="0 0 12 12" fill="none">
    <path d="M3 4.5l3 3 3-3" stroke="#434a54" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MoreIcon = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
    <circle cx="4" cy="8" r="1.5" fill="#646e7a" />
    <circle cx="8" cy="8" r="1.5" fill="#646e7a" />
    <circle cx="12" cy="8" r="1.5" fill="#646e7a" />
  </svg>
);

const QuestionIcon = () => (
  <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="9" fill="#2898cb" />
    <text x="10" y="14" textAnchor="middle" fontSize="12" fill="white" fontFamily="sans-serif" fontWeight="700">?</text>
  </svg>
);

const ChatIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" fill="white" />
  </svg>
);

// ─── Page ──────────────────────────────────────────────────

export default function QuotationListPage() {
  return (
    <div className="quotation-page" style={{ display: 'flex', height: '100vh', fontFamily: 'Sarabun, sans-serif', background: '#f6f7f8' }}>
      <style dangerouslySetInnerHTML={{ __html: resetCSS }} />
      {/* Primary nav — exact same component & data as Storybook */}
      <FANavigation
        logoSlot={<LogoFlowAccount />}
        topItems={topItems}
        midItems={midItems}
        bottomItems={bottomItems}
        activeId="sell"
      />

      {/* Secondary sidebar — using FASideMenu from Storybook */}
      <FASideMenu
        title="เอกสารขาย"
        sections={sellSections}
        language="TH"
        customerId="N8574069"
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
                ใบเสนอราคา
              </h1>
              <div style={{ fontSize: 14, color: '#aab2bd', marginTop: 2, fontFamily: 'Sarabun, sans-serif' }}>
                ใบเสนอราคา {'>'} แสดงทั้งหมด
              </div>
            </div>
            <FAButton label="สร้างใหม่" variant="success" fullWidth />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16 }}>
            <FAButton label="แสดงทั้งหมด" variant="outline-primary" size="small" />
            <div style={{ cursor: 'pointer', display: 'flex', padding: 4 }}>
              <CopyIcon />
            </div>
            <div style={{ flex: 1 }} />
            <div style={{ cursor: 'pointer', display: 'flex', padding: 4 }}>
              <SearchBtn />
            </div>
          </div>
        </div>

        {/* Table */}
        <div style={{ flex: 1, padding: '0 24px', overflow: 'auto', background: '#fff' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '40px 120px 180px 1fr 150px 150px 40px',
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
            <div style={{ padding: '0 12px' }}>วันที่</div>
            <div style={{ padding: '0 12px' }}>เลขที่เอกสาร</div>
            <div style={{ padding: '0 12px' }}>ชื่อลูกค้า/ชื่อโปรเจค</div>
            <div style={{ padding: '0 12px', textAlign: 'right' }}>ยอดรวมสุทธิ</div>
            <div style={{ padding: '0 12px' }}>สถานะ</div>
            <div />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '40px 120px 180px 1fr 150px 150px 40px',
            alignItems: 'center',
            fontSize: 14,
            color: '#434a54',
            height: 44,
            borderBottom: '1px solid #e6e9ee',
            background: '#fff',
          }}>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <FACheckbox />
            </div>
            <div style={{ padding: '0 12px' }}>12-03-2026</div>
            <div style={{ padding: '0 12px', display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#aab2bd' }} />
              QT202603120001
            </div>
            <div style={{ padding: '0 12px' }}>บริษัท ตัวอย่าง จำกัด</div>
            <div style={{ padding: '0 12px', textAlign: 'right' }}>963.00</div>
            <div style={{ padding: '0 12px' }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                padding: '4px 8px', border: '1px solid #ccd0d9',
                borderRadius: 4, fontSize: 14, color: '#434a54',
                background: '#fff', cursor: 'pointer',
              }}>
                รออนุมัติ <ChevronDownIcon />
              </div>
            </div>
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
