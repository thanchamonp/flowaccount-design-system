'use client';

import { useState } from 'react';
import { FAButton } from '../../../src/components/FAButton';
import { FAInputText, FAInputIcons } from '../../../src/components/FAInput';

// Tailwind SVG fix
const resetCSS = `
  .invoice-page svg {
    display: inline !important;
    box-sizing: content-box !important;
  }
  .invoice-page input::placeholder,
  .invoice-page textarea::placeholder,
  .invoice-page select.placeholder {
    font-weight: 400 !important;
    color: #aab2bd !important;
  }
`;

// ─── Small icons ───────────────────────────────────────────

const EditIcon = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
    <path d="M11.5 1.5l3 3L5 14H2v-3L11.5 1.5z" stroke="#434a54" strokeWidth={1.2} strokeLinejoin="round" fill="none" />
  </svg>
);

const HistoryIcon = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
    <path d="M2 8a6 6 0 1112 0A6 6 0 012 8z" stroke="#434a54" strokeWidth={1.2} fill="none" />
    <path d="M8 5v3l2 2" stroke="#434a54" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M1 5l1.5 3L5 5" stroke="#434a54" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

const ShareIcon = () => (
  <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
    <circle cx="15" cy="4" r="2.5" stroke="#646e7a" strokeWidth={1.2} fill="none" />
    <circle cx="5" cy="10" r="2.5" stroke="#646e7a" strokeWidth={1.2} fill="none" />
    <circle cx="15" cy="16" r="2.5" stroke="#646e7a" strokeWidth={1.2} fill="none" />
    <path d="M7.5 8.8l5-3.6M7.5 11.2l5 3.6" stroke="#646e7a" strokeWidth={1.2} />
  </svg>
);

const PrintIcon = () => (
  <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
    <rect x="5" y="2" width="10" height="6" rx="1" stroke="#646e7a" strokeWidth={1.2} fill="none" />
    <rect x="3" y="7" width="14" height="8" rx="1" stroke="#646e7a" strokeWidth={1.2} fill="none" />
    <rect x="6" y="12" width="8" height="5" rx="1" stroke="#646e7a" strokeWidth={1.2} fill="none" />
  </svg>
);

const DownloadIcon = () => (
  <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
    <path d="M10 3v10M6 9l4 4 4-4" stroke="#646e7a" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 14v2a2 2 0 002 2h10a2 2 0 002-2v-2" stroke="#646e7a" strokeWidth={1.2} strokeLinecap="round" />
  </svg>
);

const MoreCircleIcon = () => (
  <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
    <circle cx="5" cy="10" r="1.5" fill="#646e7a" />
    <circle cx="10" cy="10" r="1.5" fill="#646e7a" />
    <circle cx="15" cy="10" r="1.5" fill="#646e7a" />
  </svg>
);

const InfoIcon = () => (
  <svg width={14} height={14} viewBox="0 0 14 14" fill="none">
    <circle cx="7" cy="7" r="6" stroke="#2898cb" strokeWidth={1.2} fill="none" />
    <path d="M7 6v4M7 4.5v.5" stroke="#2898cb" strokeWidth={1.5} strokeLinecap="round" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg width={12} height={12} viewBox="0 0 12 12" fill="none">
    <path d="M3 4.5l3 3 3-3" stroke="#fff" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" />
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

const FlagTH = () => (
  <svg width={24} height={16} viewBox="0 0 24 16" style={{ flexShrink: 0 }}>
    <rect width="24" height="16" rx="2" fill="#ED1C24" />
    <rect y="2.67" width="24" height="10.67" fill="#fff" />
    <rect y="5.33" width="24" height="5.33" fill="#241D4F" />
  </svg>
);

// ─── Reusable form elements ────────────────────────────────

const Label = ({ children, style: s }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <span style={{ fontSize: 14, color: '#434a54', fontWeight: 400, whiteSpace: 'nowrap', ...s }}>{children}</span>
);

const Select = ({ children, style: s }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <select style={{
    height: 30, padding: '0 8px', border: '1px solid #ccd0d9', borderRadius: 4,
    fontSize: 14, fontFamily: 'Sarabun, sans-serif', color: '#434a54', background: '#fff',
    minWidth: 160, ...s,
  }}>
    {children}
  </select>
);

const Input = ({ placeholder, style: s }: { placeholder?: string; style?: React.CSSProperties }) => (
  <input
    type="text"
    placeholder={placeholder}
    style={{
      height: 30, padding: '0 8px', border: '1px solid #ccd0d9', borderRadius: 4,
      fontSize: 14, fontFamily: 'Sarabun, sans-serif', color: '#434a54', background: '#fff',
      outline: 'none', flex: 1, minWidth: 0, ...s,
    }}
  />
);

const ActionIcon = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, cursor: 'pointer', width: 60, height: 60, borderRadius: 6 }}>
    <div style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
    <span style={{ fontSize: 12, color: '#646e7a', whiteSpace: 'nowrap' }}>{label}</span>
  </div>
);

// ─── Page ──────────────────────────────────────────────────

export default function InvoiceCreatePage() {
  return (
    <div className="invoice-page" style={{ minHeight: '100vh', fontFamily: 'Sarabun, sans-serif', background: '#fff' }}>
      <style dangerouslySetInnerHTML={{ __html: resetCSS }} />

      {/* Header bar */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '16px 24px', borderBottom: '1px solid #e6e9ee',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 16, color: '#434a54' }}>
            <svg width={16} height={16} viewBox="0 0 16 16" fill="none"><path d="M4 1h5.5L13 4.5V14a1 1 0 01-1 1H4a1 1 0 01-1-1V2a1 1 0 011-1z" stroke="#434a54" strokeWidth={1.2} fill="none" /><path d="M9 1v4h4" stroke="#434a54" strokeWidth={1.2} fill="none" /></svg>
            สร้างใบส่งสินค้า/ใบแจ้งหนี้/ใบกำกับภาษี
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
            <span style={{ fontSize: 20, fontWeight: 400, color: '#2898cb', fontFamily: "'Prompt', Sarabun, sans-serif" }}>
              INV202604070001
            </span>
            <EditIcon />
            <HistoryIcon />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <FAButton label="ปิดหน้าต่าง" variant="outline-secondary" fullWidth />
          <FAButton label="บันทึกเอกสาร" variant="success" fullWidth showIconRight iconRight={<ChevronDownIcon />} />
        </div>
      </div>

      {/* Main form — padding 20/30, left & right fixed, gap flexible */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
        padding: '20px 30px 0',
      }}>
        {/* Left — customer info (380px) */}
        <div style={{ width: 380, flexShrink: 0 }}>
          <Label style={{ fontWeight: 500 }}>ชื่อผู้จำหน่าย<span style={{ color: '#ed5564' }}>*</span></Label>
          <div style={{ marginTop: 4 }}>
            <FAInputText
              placeholder="เลือกลูกค้า หรือพิมพ์เพื่อสร้างใหม่"
              size="medium"
              iconRight={FAInputIcons.chevronDown()}
            />
          </div>

          <div style={{ marginTop: 12 }}>
            <Label style={{ fontWeight: 500 }}>ที่อยู่</Label>
            {/* Joined address fields — shared border group */}
            <div style={{ marginTop: 4, border: '1px solid #ccd0d9', borderRadius: 6, overflow: 'hidden' }}>
              <textarea
                placeholder="รายละเอียดที่อยู่"
                style={{
                  width: '100%', height: 80, padding: 10,
                  border: 'none', borderBottom: '1px solid #ccd0d9',
                  fontSize: 14, fontFamily: 'Sarabun, sans-serif', color: '#434a54',
                  resize: 'none', outline: 'none', display: 'block', boxSizing: 'border-box',
                }}
              />
              <input placeholder="รหัสไปรษณีย์" style={{
                width: '100%', height: 30, padding: '0 10px',
                border: 'none', borderBottom: '1px solid #ccd0d9',
                fontSize: 14, fontFamily: 'Sarabun, sans-serif', color: '#434a54',
                outline: 'none', boxSizing: 'border-box',
              }} />
              <input placeholder="เลขประจำตัวผู้เสียภาษี" style={{
                width: '100%', height: 30, padding: '0 10px',
                border: 'none', borderBottom: '1px solid #ccd0d9',
                fontSize: 14, fontFamily: 'Sarabun, sans-serif', color: '#434a54',
                outline: 'none', boxSizing: 'border-box',
              }} />
              <input placeholder="สำนักงาน/สาขาเลขที่" style={{
                width: '100%', height: 30, padding: '0 10px',
                border: 'none',
                fontSize: 14, fontFamily: 'Sarabun, sans-serif', color: '#434a54',
                outline: 'none', boxSizing: 'border-box',
              }} />
            </div>
          </div>
        </div>

        {/* Right — document info (390px flex) */}
        <div style={{ width: 390, flexShrink: 0 }}>
          {/* Action icons */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', height: 60 }}>
            <ActionIcon icon={<ShareIcon />} label="แชร์" />
            <ActionIcon icon={<PrintIcon />} label="พิมพ์" />
            <ActionIcon icon={<DownloadIcon />} label="ดาวน์โหลด" />
            <ActionIcon icon={<MoreCircleIcon />} label="เพิ่มเติม" />
          </div>

          {/* Total */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontSize: 12, color: '#646e7a' }}>จำนวนเงินรวมทั้งสิ้น</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span style={{ fontSize: 30, fontWeight: 400, color: '#2898cb', fontFamily: "'Prompt', Sarabun, sans-serif", lineHeight: '30px' }}>0.00</span>
              <span style={{ fontSize: 15, color: '#646e7a' }}>AUD</span>
            </div>
          </div>

          {/* Date/credit fields — joined border group */}
          <div style={{ display: 'flex', marginTop: 12 }}>
            <div style={{ width: 94, display: 'flex', flexDirection: 'column' }}>
              {['วันที่:', 'เครดิต (วัน):', 'ครบกำหนด:', 'ผู้สั่งซื้อ:'].map((lbl, i) => (
                <div key={i} style={{ height: 30, display: 'flex', alignItems: 'center' }}>
                  <Label>{lbl}</Label>
                </div>
              ))}
            </div>
            <div style={{ flex: 1, border: '1px solid #ccd0d9', borderRadius: 6, overflow: 'hidden' }}>
              <input defaultValue="07-04-2026" style={{
                width: '100%', height: 30, padding: '0 12px',
                border: 'none', borderBottom: '1px solid #ccd0d9',
                fontSize: 14, fontFamily: 'Sarabun, sans-serif', color: '#2a2e33',
                outline: 'none', boxSizing: 'border-box',
              }} />
              <select style={{
                width: '100%', height: 30, padding: '0 12px',
                border: 'none', borderBottom: '1px solid #ccd0d9',
                fontSize: 14, fontFamily: 'Sarabun, sans-serif', color: '#2a2e33',
                outline: 'none', boxSizing: 'border-box', background: '#fff',
              }}><option>0</option></select>
              <input defaultValue="07-04-2026" style={{
                width: '100%', height: 30, padding: '0 12px',
                border: 'none', borderBottom: '1px solid #ccd0d9',
                fontSize: 14, fontFamily: 'Sarabun, sans-serif', color: '#2a2e33',
                outline: 'none', boxSizing: 'border-box',
              }} />
              <select style={{
                width: '100%', height: 30, padding: '0 12px',
                border: 'none',
                fontSize: 14, fontFamily: 'Sarabun, sans-serif', color: '#2a2e33',
                outline: 'none', boxSizing: 'border-box', background: '#fff',
              }}><option>Booth QE</option></select>
            </div>
          </div>

          {/* Currency */}
          <div style={{ display: 'flex', gap: 5, alignItems: 'center', marginTop: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, width: 91 }}>
              <Label>สกุลเงิน:</Label>
              <InfoIcon />
            </div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 4,
              border: '1px solid #ccd0d9', borderRadius: 5,
              padding: '0 10px', height: 30, flex: 1,
            }}>
              <FlagTH />
              <span style={{ fontSize: 12, color: '#434a54', flex: 1 }}>AUD - ออสเตรเลีย</span>
            </div>
          </div>
        </div>
      </div>

      {/* Middle fields — all labels same width (80px) for alignment */}
      <div style={{ padding: '24px 30px 0' }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 12 }}>
          <Label style={{ width: 80, flexShrink: 0 }}>โปรเจค:</Label>
          <Select style={{ flex: 1 }}><option></option></Select>
          <Label style={{ flexShrink: 0 }}>เลขที่อ้างอิง:</Label>
          <Input style={{ flex: 1 }} />
          <Label style={{ flexShrink: 0 }}>คลังสินค้า:</Label>
          <Select style={{ flex: 1 }}><option></option></Select>
          <Label style={{ flexShrink: 0 }}>ราคาสินค้า:</Label>
          <Select style={{ flex: 1 }}><option>ราคาไม่รวมภาษี</option></Select>
        </div>

        <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 12 }}>
          <Label style={{ width: 80, flexShrink: 0 }}>รายละเอียด:</Label>
          <Input style={{ flex: 1 }} />
        </div>

        <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 24 }}>
          <Label style={{ width: 80, flexShrink: 0 }}>คลังสินค้า:</Label>
          <Select><option>คลังสินค้า</option></Select>
        </div>
      </div>

      {/* Item table */}
      <div style={{ padding: '0 30px' }}>
        {/* Table header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '60px 1fr 80px 80px 120px 120px',
          alignItems: 'center',
          background: '#88c426',
          color: '#fff',
          fontSize: 14,
          fontWeight: 500,
          height: 36,
          borderRadius: '4px 4px 0 0',
        }}>
          <div style={{ padding: '0 12px' }}>ลำดับ</div>
          <div style={{ padding: '0 12px' }}>ชื่อสินค้า /รายละเอียด</div>
          <div style={{ padding: '0 12px', textAlign: 'right' }}>จำนวน</div>
          <div style={{ padding: '0 12px' }}>หน่วย</div>
          <div style={{ padding: '0 12px', textAlign: 'right' }}>ราคาต่อหน่วย</div>
          <div style={{ padding: '0 12px', textAlign: 'right' }}>ราคารวม</div>
        </div>

        {/* Rows */}
        {[1, 2, 3].map(i => (
          <div key={i} style={{
            display: 'grid',
            gridTemplateColumns: '60px 1fr 80px 80px 120px 120px',
            alignItems: 'center',
            fontSize: 14,
            color: '#434a54',
            height: 56,
            borderBottom: '1px solid #e6e9ee',
          }}>
            <div style={{ padding: '0 12px' }}>{i}</div>
            <div />
            <div />
            <div />
            <div />
            <div style={{ padding: '0 12px', textAlign: 'right' }}>0.00</div>
          </div>
        ))}

        {/* Add row button — using FAButton */}
        <div style={{ marginTop: 12 }}>
          <FAButton label="+ เพิ่มแถวรายการ" variant="outline-primary" size="small" />
        </div>

        {/* Total */}
        <div style={{
          display: 'flex', justifyContent: 'flex-end', alignItems: 'center',
          gap: 24, padding: '16px 0', borderTop: '1px solid #e6e9ee', marginTop: 16,
        }}>
          <span style={{ fontSize: 16, color: '#2898cb', fontWeight: 500 }}>รวมเป็นเงิน</span>
          <span style={{ fontSize: 16, color: '#434a54', fontWeight: 500, minWidth: 100, textAlign: 'right' }}>0.00</span>
        </div>
      </div>

      {/* Question mark */}
      <div style={{ position: 'fixed', top: 16, right: 20 }}>
        <QuestionIcon />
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
