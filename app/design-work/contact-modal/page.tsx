'use client';

import { useState, useEffect } from 'react';
import { FARadioButton } from '../../../src/components/FARadioButton';
import { FACheckbox } from '../../../src/components/FACheckbox';
import { FAButton } from '../../../src/components/FAButton';
import { FAInputText, FAInputTextArea, FAInputIcons } from '../../../src/components/FAInput';

// ─── One-time CSS injection for grouped input border-radius ───
const STYLE_ID = 'contact-modal-igrp';
function useInputGroupStyles() {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (document.getElementById(STYLE_ID)) return;
    const el = document.createElement('style');
    el.id = STYLE_ID;
    el.textContent = `
      .igrp-top > div > div:first-child,
      .igrp-top > div > textarea { border-radius: 5px 5px 0 0 !important; }
      .igrp-mid > div > div:first-child,
      .igrp-mid > div > textarea { border-radius: 0 !important; }
      .igrp-bot > div > div:first-child,
      .igrp-bot > div > textarea { border-radius: 0 0 5px 5px !important; }
      .igrp-bot-left > div > div:first-child { border-radius: 0 0 0 5px !important; }
      .igrp-bot-right > div > div:first-child { border-radius: 0 0 5px 0 !important; }
      .igrp-row { position: relative; z-index: 1; margin-bottom: -1px; }
      .igrp-row-last { position: relative; z-index: 1; }
      .igrp-row:focus-within, .igrp-row-last:focus-within { z-index: 2; }
    `;
    document.head.appendChild(el);
  }, []);
}

// ─── Design tokens ────────────────────────────────────────────
const FB = "'CS ChatThaiUI', Sarabun, sans-serif";
const FH = "'Prompt', sans-serif";
const LABEL_W = 120;
const INPUT_W = 300;

// ─── Icons ────────────────────────────────────────────────────
const CloseIcon = () => (
  <svg width={14} height={14} viewBox="0 0 16 16" fill="none">
    <path d="M12 4L4 12M4 4l8 8" stroke="#aab2bd" strokeWidth={1.5} strokeLinecap="round" />
  </svg>
);

const InfoIcon = () => (
  <svg width={14} height={14} viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="7" cy="7" r="6.5" stroke="#2898cb" strokeWidth={1} />
    <path d="M7 5.5v4M7 4v.5" stroke="#2898cb" strokeWidth={1.2} strokeLinecap="round" />
  </svg>
);

const PlusIcon = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
    <path d="M8 2v12M2 8h12" stroke="#2898cb" strokeWidth={1.5} strokeLinecap="round" />
  </svg>
);

const QRBox = () => (
  <div style={{
    width: 86, height: 86,
    border: '1.5px dashed #ccd0d9', borderRadius: 6,
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    gap: 5, cursor: 'pointer', background: '#fafafa',
  }}>
    <svg width={32} height={32} viewBox="0 0 36 36" fill="none">
      <rect x="2" y="2" width="13" height="13" rx="1.5" stroke="#ccd0d9" strokeWidth={1.5} />
      <rect x="5" y="5" width="7" height="7" fill="#ccd0d9" />
      <rect x="21" y="2" width="13" height="13" rx="1.5" stroke="#ccd0d9" strokeWidth={1.5} />
      <rect x="24" y="5" width="7" height="7" fill="#ccd0d9" />
      <rect x="2" y="21" width="13" height="13" rx="1.5" stroke="#ccd0d9" strokeWidth={1.5} />
      <rect x="5" y="24" width="7" height="7" fill="#ccd0d9" />
      <path d="M21 21h3M24 21v3M21 24h3M21 28h3v5h-3v-2M24 28h3M27 28v5M27 33h-3" stroke="#ccd0d9" strokeWidth={1.5} strokeLinecap="square" />
    </svg>
    <span style={{ fontFamily: FB, fontSize: 10, color: '#aab2bd', textAlign: 'center', lineHeight: '14px' }}>
      คลิกเพื่ออัปโหลดรูป<br />QR code ที่นี่
    </span>
  </div>
);

// ─── Primitives ───────────────────────────────────────────────

const Label = ({
  children, withInfo, required,
}: {
  children: React.ReactNode;
  withInfo?: boolean;
  required?: boolean;
}) => {
  const hasColon = required && typeof children === 'string' && children.endsWith(':');
  const base = hasColon ? (children as string).slice(0, -1) : children;
  return (
    <div style={{ width: LABEL_W, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 5 }}>
      <span style={{ fontFamily: FB, fontSize: 14, color: '#000' }}>
        {base}
        {required && <span style={{ color: '#ed5564', fontSize: 10, position: 'relative', top: -4 }}>*</span>}
        {hasColon && ':'}
      </span>
      {withInfo && <InfoIcon />}
    </div>
  );
};

// Standard row (non-collapsed)
const Row = ({
  children, align = 'center',
}: {
  children: React.ReactNode;
  align?: 'center' | 'flex-start';
}) => (
  <div style={{ display: 'flex', alignItems: align, gap: 5 }}>{children}</div>
);

// Grouped row (applies negative margin + z-index for border collapse)
const GRow = ({
  children, align = 'center', last = false,
}: {
  children: React.ReactNode;
  align?: 'center' | 'flex-start';
  last?: boolean;
}) => (
  <div
    className={last ? 'igrp-row-last' : 'igrp-row'}
    style={{ display: 'flex', alignItems: align, gap: 5 }}
  >
    {children}
  </div>
);

// Input wrapper that carries the border-radius override class
const IW = ({
  children, pos, w = INPUT_W,
}: {
  children: React.ReactNode;
  pos: 'top' | 'mid' | 'bot';
  w?: number;
}) => (
  <div className={`igrp-${pos}`} style={{ width: w }}>{children}</div>
);

const SectionHeader = ({ children }: { children: React.ReactNode }) => (
  <p style={{ fontFamily: FH, fontSize: 16, fontWeight: 400, lineHeight: '24px', color: '#4fc0e8', margin: 0 }}>
    {children}
  </p>
);

const R = ({ label, on, set }: { label: string; on: boolean; set: () => void }) => (
  <div
    onClick={set}
    style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', userSelect: 'none', width: 110 }}
  >
    <FARadioButton selected={on} />
    <span style={{ fontFamily: FB, fontSize: 14, color: '#000', whiteSpace: 'nowrap' }}>{label}</span>
  </div>
);

const C = ({ label, on, toggle }: { label: string; on: boolean; toggle: () => void }) => (
  <div
    onClick={toggle}
    style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', userSelect: 'none', width: 110 }}
  >
    <FACheckbox checked={on} />
    <span style={{ fontFamily: FB, fontSize: 14, color: '#000', whiteSpace: 'nowrap' }}>{label}</span>
  </div>
);

// ─── Modal ────────────────────────────────────────────────────
function ContactModal() {
  useInputGroupStyles();

  const [contactType, setContactType] = useState<'นิติบุคคล' | 'บุคคลธรรมดา'>('นิติบุคคล');
  const [location, setLocation] = useState<'ไทย' | 'ต่างประเทศ'>('ไทย');
  const [branchType, setBranchType] = useState<'สำนักงานใหญ่' | 'สาขา'>('สำนักงานใหญ่');
  const [accountType, setAccountType] = useState<'ออมทรัพย์' | 'กระแสรายวัน'>('ออมทรัพย์');
  const [isCustomer, setIsCustomer] = useState(true);
  const [isVendor, setIsVendor] = useState(false);
  const [showForeign, setShowForeign] = useState(false);

  return (
    <div style={{
      background: '#fff',
      border: '1px solid #ccd0d9',
      borderRadius: 5,
      boxShadow: '0px 3px 10px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
      maxHeight: '90vh',
    }}>

      {/* ── Scrollable content ───────────────────────────── */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 30px 20px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20 }}>
          <p style={{ flex: 1, fontFamily: FH, fontSize: 20, fontWeight: 400, lineHeight: '30px', color: '#2898cb', margin: 0 }}>
            รายชื่อผู้ติดต่อ
          </p>
          <button type="button" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', marginTop: 7 }}>
            <CloseIcon />
          </button>
        </div>

        {/* Two-column form */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 40 }}>

          {/* ── LEFT: main form ─────────────────────────── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 30, flexShrink: 0 }}>

            {/* Group 1 — business info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Row>
                <Label>ประเภทผู้ติดต่อ:</Label>
                <div style={{ display: 'flex', gap: 20 }}>
                  <R label="นิติบุคคล" on={contactType === 'นิติบุคคล'} set={() => setContactType('นิติบุคคล')} />
                  <R label="บุคคลธรรมดา" on={contactType === 'บุคคลธรรมดา'} set={() => setContactType('บุคคลธรรมดา')} />
                </div>
              </Row>
              <Row>
                <Label withInfo>ที่ตั้งธุรกิจ:</Label>
                <div style={{ display: 'flex', gap: 20 }}>
                  <R label="ไทย" on={location === 'ไทย'} set={() => setLocation('ไทย')} />
                  <R label="ต่างประเทศ" on={location === 'ต่างประเทศ'} set={() => setLocation('ต่างประเทศ')} />
                </div>
              </Row>

              {/* Collapsed border group: รหัส → ชื่อธุรกิจ → ที่อยู่ → รหัสไปรษณีย์ → เลขผู้เสียภาษี */}
              <div>
                <GRow>
                  <Label>รหัสผู้ติดต่อ:</Label>
                  <IW pos="top"><FAInputText placeholder="" /></IW>
                </GRow>
                <GRow>
                  <Label withInfo required>ชื่อธุรกิจ:</Label>
                  <IW pos="mid"><FAInputText placeholder="ตัวอย่าง: บริษัท โฟลว์แอคเคาท์ จำกัด" /></IW>
                </GRow>
                <GRow align="flex-start">
                  <Label>ที่อยู่:</Label>
                  <IW pos="mid"><FAInputTextArea placeholder="" rows={3} /></IW>
                </GRow>
                <GRow>
                  <Label>รหัสไปรษณีย์:</Label>
                  <IW pos="mid"><FAInputText placeholder="" /></IW>
                </GRow>
                <GRow last>
                  <Label>เลขผู้เสียภาษี:</Label>
                  <IW pos="bot"><FAInputText placeholder="ระบุเลขผู้เสียภาษี 13 หลัก" /></IW>
                </GRow>
              </div>

              <Row>
                <Label>สำนักงาน/สาขา:</Label>
                <div style={{ display: 'flex', gap: 20 }}>
                  <R label="สำนักงานใหญ่" on={branchType === 'สำนักงานใหญ่'} set={() => setBranchType('สำนักงานใหญ่')} />
                  <R label="สาขา" on={branchType === 'สาขา'} set={() => setBranchType('สาขา')} />
                </div>
              </Row>
            </div>

            {/* Group 2 — รายละเอียดผู้ติดต่อ */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <SectionHeader>รายละเอียดผู้ติดต่อ</SectionHeader>
              <div>
                <GRow>
                  <Label>ชื่อผู้ติดต่อ:</Label>
                  <IW pos="top"><FAInputText placeholder="" /></IW>
                </GRow>
                <GRow>
                  <Label>อีเมล:</Label>
                  <IW pos="mid"><FAInputText placeholder="" /></IW>
                </GRow>
                <GRow last>
                  <Label>เบอร์มือถือ:</Label>
                  <IW pos="bot"><FAInputText placeholder="" /></IW>
                </GRow>
              </div>
            </div>

            {/* Group 3 — ข้อมูลธนาคาร */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <SectionHeader>ข้อมูลธนาคาร</SectionHeader>

              {/* Collapsed border group: ธนาคาร → ชื่อบัญชี → เลขที่บัญชี → รหัสสาขา/ชื่อสาขา */}
              <div>
                <GRow>
                  <Label>ธนาคาร:</Label>
                  <IW pos="top">
                    <FAInputText placeholder="กรุณาเลือกธนาคาร" iconRight={FAInputIcons.chevronDown()} />
                  </IW>
                </GRow>
                <GRow>
                  <Label>ชื่อบัญชี:</Label>
                  <IW pos="mid"><FAInputText placeholder="" /></IW>
                </GRow>
                <GRow>
                  <Label>เลขที่บัญชี:</Label>
                  <IW pos="mid"><FAInputText placeholder="" /></IW>
                </GRow>
                {/* Two inputs side by side — bottom of collapse */}
                <GRow last>
                  <Label>รหัสสาขา/ชื่อสาขา:</Label>
                  <div style={{ display: 'flex' }}>
                    <div className="igrp-bot-left" style={{ width: 100, marginRight: -1, zIndex: 1, position: 'relative' }}>
                      <FAInputText placeholder="รหัสสาขา" />
                    </div>
                    <div className="igrp-bot-right" style={{ width: 200, position: 'relative', zIndex: 1 }}>
                      <FAInputText placeholder="ชื่อสาขา" />
                    </div>
                  </div>
                </GRow>
              </div>

              <Row>
                <Label>ประเภทบัญชี:</Label>
                <div style={{ display: 'flex', gap: 20 }}>
                  <R label="ออมทรัพย์" on={accountType === 'ออมทรัพย์'} set={() => setAccountType('ออมทรัพย์')} />
                  <R label="กระแสรายวัน" on={accountType === 'กระแสรายวัน'} set={() => setAccountType('กระแสรายวัน')} />
                </div>
              </Row>

              <Row align="flex-start">
                <Label>คิวอาร์ชำระเงิน:</Label>
                <QRBox />
              </Row>

              {/* Foreign bank toggle */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <FACheckbox checked={showForeign} onChange={(v) => setShowForeign(v)} />
                <span
                  onClick={() => setShowForeign(prev => !prev)}
                  style={{ fontFamily: FH, fontSize: 16, fontWeight: 400, color: '#4fc0e8', cursor: 'pointer', userSelect: 'none' }}
                >
                  ข้อมูลเพิ่มเติมสำหรับธนาคารต่างประเทศ
                </span>
              </div>

              <div>
                <GRow>
                  <Label>Swift Code:</Label>
                  <IW pos="top"><FAInputText placeholder="" /></IW>
                </GRow>
                <GRow last align="flex-start">
                  <Label>ที่อยู่ธนาคาร:</Label>
                  <IW pos="bot"><FAInputTextArea placeholder="" rows={3} /></IW>
                </GRow>
              </div>
            </div>
          </div>

          {/* ── RIGHT: ประเภท + เครดิต ──────────────────── */}
          <div style={{ flexShrink: 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Row>
                <Label>ประเภท:</Label>
                <div style={{ display: 'flex', gap: 20 }}>
                  <C label="ลูกค้า" on={isCustomer} toggle={() => setIsCustomer(!isCustomer)} />
                  <C label="ผู้จำหน่าย" on={isVendor} toggle={() => setIsVendor(!isVendor)} />
                </div>
              </Row>
              <Row>
                <Label>เครดิต (วัน):</Label>
                <div style={{ width: 240 }}>
                  <FAInputText placeholder="" />
                </div>
              </Row>
              <button type="button" style={{
                display: 'flex', alignItems: 'center', gap: 5,
                background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              }}>
                <PlusIcon />
                <span style={{ fontFamily: FB, fontSize: 14, color: '#2898cb' }}>เพิ่มรายละเอียด</span>
              </button>
            </div>
          </div>

        </div>
      </div>
      </div>{/* end scrollable content */}

      {/* ── Footer (pinned) ──────────────────────────────── */}
      <div style={{ flexShrink: 0 }}>
        <div style={{ height: 1, background: '#e6e9ee' }} />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, padding: '10px 30px 16px' }}>
          <FAButton label="ยกเลิก" variant="outline-tertiary" size="small" fullWidth fontFamily="CS ChatThaiUI" />
          <FAButton label="บันทึก" variant="success" size="small" fullWidth fontFamily="CS ChatThaiUI" />
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────
export default function ContactModalPage() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#f0f1f3',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      padding: '40px 24px',
    }}>
      <ContactModal />
    </div>
  );
}
