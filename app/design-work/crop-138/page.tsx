'use client';

// CROP-138 — Package Selection Page (V1)
// Figma: file 0h5AUMlGLKmjyJlrpif88f, node 1007:31360

import { useState } from 'react';

// ─── Tokens ────────────────────────────────────────────────────
const brand       = '#3077eb';
const appFA       = '#2898cb';
const appPOS      = '#9a99ff';
const appPR       = '#06b189';
const appAK       = '#ff84a0';
const orange      = '#f9a800';
const tPrimary    = '#353d48';
const tDark       = '#2e3642';
const tSec        = '#646e7a';
const bgGrey      = '#f8f9fb';
const borderL     = '#cfd4de';
const toggleBlue  = '#007af3';

const fH    = "'Prompt', sans-serif";
const fThai = "'CS ChatThaiUI', Sarabun, sans-serif";

type Period = 'monthly' | '1y' | '2y';

// ─── Icons ────────────────────────────────────────────────────
const CheckIcon = ({ color }: { color: string }) => (
  <svg width={12} height={12} viewBox="0 0 12 12" fill="none" style={{ flexShrink: 0 }}>
    <path d="M2 6.5L4.5 9 10 3.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GiftIcon = () => (
  <svg width={10} height={10} viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
    <rect x="1" y="6" width="14" height="9" rx="1" stroke={brand} strokeWidth={1.4} />
    <path d="M1 10h14M8 6v9" stroke={brand} strokeWidth={1.4} />
    <path d="M5 6C5 4.3 5.9 2 8 2s3 2.3 3 4H5z" stroke={brand} strokeWidth={1.4} fill="none" />
    <rect x="1" y="3.5" width="14" height="2.5" rx="1" stroke={brand} strokeWidth={1.4} />
  </svg>
);

const TicketIcon = () => (
  <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
    <path d="M3 7v6a1 1 0 001 1h12a1 1 0 001-1V7a1 1 0 00-1-1H4a1 1 0 00-1 1zM7 6v8M13 6v8" stroke={appFA} strokeWidth={1.4} fill="none" />
  </svg>
);

const ChevronRight = () => (
  <svg width={14} height={14} viewBox="0 0 14 14" fill="none">
    <path d="M5 3l4 4-4 4" stroke={appFA} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GoogleLogo = () => (
  <svg width={17} height={17} viewBox="0 0 48 48">
    <path d="M44 24c0-1.4-.1-2.8-.4-4.1H24v8.2h11.3c-.5 2.6-2 4.8-4.2 6.3v5.2h6.8C42 35.7 44 30.3 44 24z" fill="#4285f4" />
    <path d="M24 44c5.7 0 10.5-1.9 14-5.1l-6.8-5.2c-1.9 1.3-4.3 2-7.2 2-5.5 0-10.2-3.7-11.9-8.7H5.1v5.4C8.6 39.5 15.7 44 24 44z" fill="#34a853" />
    <path d="M12.1 27c-.4-1.3-.7-2.6-.7-4s.2-2.7.7-4v-5.4H5.1C3.7 16.3 3 20 3 24s.7 7.7 2.1 10.4l7-5.4z" fill="#fbbc05" />
    <path d="M24 11.4c3.1 0 5.8 1.1 8 3.1l6-6C34.5 4.9 29.7 3 24 3 15.7 3 8.6 7.5 5.1 13.6l7 5.4C13.8 14 18.5 11.4 24 11.4z" fill="#ea4335" />
  </svg>
);

const AppIcon = ({ color, letter }: { color: string; letter: string }) => (
  <div style={{
    width: 20, height: 20, borderRadius: 4, background: color, color: '#fff',
    fontFamily: fH, fontWeight: 700, fontSize: 11,
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  }}>
    {letter}
  </div>
);

// ─── Small primitives ─────────────────────────────────────────
const NewTag = () => (
  <span style={{
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: fH, fontWeight: 500, fontSize: 12, color: '#fff',
    background: orange, padding: '2px 7px', borderRadius: 5, marginLeft: 6,
  }}>ใหม่!</span>
);

const InlineTag = ({ label, color = orange }: { label: string; color?: string }) => (
  <span style={{
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: fH, fontWeight: 500, fontSize: 13, color: '#fff',
    background: color, padding: '3px 10px', borderRadius: 5,
    height: 20, boxSizing: 'border-box' as const,
  }}>
    {label}
  </span>
);

const StoreBadges = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 4 }}>
    <div style={{ display: 'flex', gap: 6 }}>
      {['App Store', 'Google Play'].map(l => (
        <div key={l} style={{
          height: 25, padding: '0 8px', background: '#000', color: '#fff',
          borderRadius: 4, fontFamily: fThai, fontSize: 9,
          display: 'flex', alignItems: 'center', whiteSpace: 'nowrap' as const,
        }}>{l}</div>
      ))}
    </div>
    <div style={{
      height: 25, padding: '0 8px', background: '#000', color: '#fff',
      borderRadius: 4, fontFamily: fThai, fontSize: 9, width: 'fit-content',
      display: 'flex', alignItems: 'center',
    }}>AppGallery</div>
  </div>
);

// ─── Feature row ──────────────────────────────────────────────
const Feat = ({ color, children }: { color: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
    <div style={{ paddingTop: 5, flexShrink: 0, width: 16, display: 'flex', justifyContent: 'center' }}>
      <CheckIcon color={color} />
    </div>
    <span style={{ fontFamily: fThai, fontSize: 15, lineHeight: '22px', color: tSec }}>
      {children}
    </span>
  </div>
);

// ─── Gift perk ────────────────────────────────────────────────
const GiftPerk = ({ text }: { text: string }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 5 }}>
    <div style={{ paddingTop: 1, flexShrink: 0 }}><GiftIcon /></div>
    <span style={{ fontFamily: fThai, fontSize: 12, color: tSec }}>{text}</span>
  </div>
);

// ─── CTA Button ───────────────────────────────────────────────
const CTABtn = ({ label, variant }: { label: string; variant: 'filled' | 'outline' | 'disabled' }) => {
  const s = {
    filled:   { background: brand,   color: '#fff',    border: `1px solid ${brand}` },
    outline:  { background: '#fff',  color: brand,     border: `1px solid ${brand}` },
    disabled: { background: '#f6f7fb', color: '#434a54', border: 'none' },
  }[variant];
  return (
    <button style={{
      width: 160, height: 40, borderRadius: 5,
      cursor: variant === 'disabled' ? 'default' : 'pointer',
      fontFamily: fThai, fontSize: 16, textAlign: 'center', padding: 0, ...s,
    }}>
      {label}
    </button>
  );
};

// ─── Period toggle ────────────────────────────────────────────
const PeriodToggle = ({ value, onChange }: { value: Period; onChange: (p: Period) => void }) => {
  const opts: { id: Period; label: string; savings?: string }[] = [
    { id: 'monthly', label: 'รายเดือน' },
    { id: '1y',      label: '1 ปี',   savings: 'ประหยัด 17%' },
    { id: '2y',      label: '2 ปี',   savings: 'ประหยัด 23%' },
  ];
  return (
    <div style={{
      display: 'inline-flex', background: '#fff',
      border: `1px solid ${borderL}`, borderRadius: 30, padding: 2,
    }}>
      {opts.map(opt => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            onClick={() => onChange(opt.id)}
            style={{
              position: 'relative', width: 146, height: 38, border: 'none',
              background: active ? toggleBlue : 'transparent',
              color: active ? '#fff' : (opt.id === '2y' ? '#9a9ea3' : tPrimary),
              opacity: !active && opt.id === 'monthly' ? 0.5 : 1,
              fontFamily: fH, fontWeight: 500, fontSize: 20, borderRadius: 30, cursor: 'pointer',
            }}
          >
            {opt.savings && (
              <span style={{
                position: 'absolute', top: -30, left: '50%',
                transform: 'translateX(-50%)',
                fontFamily: fH, fontWeight: 500, fontSize: 15,
                color: !active ? orange : '#ccd0d9',
                whiteSpace: 'nowrap' as const, pointerEvents: 'none',
              }}>
                {opt.savings}
              </span>
            )}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};

// ─── Price block ──────────────────────────────────────────────
const PriceBlock = ({
  price, wasPrice, annualNote,
}: { price: number | 'free'; wasPrice?: number; annualNote?: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
    {/* Was price slot — always reserved for alignment */}
    <div style={{
      fontFamily: fH, fontWeight: 500, fontSize: 16, color: tSec,
      textDecoration: 'line-through', lineHeight: '30px', height: 30,
      opacity: wasPrice ? 1 : 0,
    }}>
      {wasPrice ? `฿${wasPrice}/เดือน` : '฿000/เดือน'}
    </div>

    {price === 'free' ? (
      <div style={{ display: 'flex', alignItems: 'center', height: 50 }}>
        <span style={{ fontFamily: fH, fontWeight: 600, fontSize: 40, color: tSec }}>ฟรี</span>
        <span style={{ fontFamily: fH, fontWeight: 500, fontSize: 16, color: tPrimary, paddingTop: 20, marginLeft: 4 }}>ตลอดชีพ</span>
      </div>
    ) : (
      <div style={{ display: 'flex', alignItems: 'baseline', height: 50 }}>
        <span style={{ fontFamily: fH, fontWeight: 600, fontSize: 24, color: orange, lineHeight: '48px' }}>฿</span>
        <span style={{ fontFamily: fH, fontWeight: 600, fontSize: 36, color: orange, lineHeight: '48px' }}>{price}</span>
        <span style={{ fontFamily: fH, fontWeight: 500, fontSize: 16, color: tDark, lineHeight: '48px' }}>/เดือน</span>
      </div>
    )}

    <div style={{ fontFamily: fThai, fontSize: 12, color: tDark, textAlign: 'center', minHeight: 17, lineHeight: '17px' }}>
      {annualNote}
    </div>
  </div>
);

// ─── Package Card ─────────────────────────────────────────────
interface CardProps {
  ribbon?: { label: string };
  name: string;
  nameTag?: string;
  subtitle: string;
  price: number | 'free';
  wasPrice?: number;
  annualNote?: string;
  primaryBtn: { label: string; variant: 'filled' | 'outline' | 'disabled' };
  secondaryBtn?: { label: string };
  gifts?: string[];
  sections: React.ReactNode;
}

const PackageCard = (p: CardProps) => (
  <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
    {/* 30px ribbon slot — always reserved so card bodies align */}
    <div style={{
      height: 30,
      background: p.ribbon ? brand : 'transparent',
      borderRadius: p.ribbon ? '12px 12px 0 0' : 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {p.ribbon && (
        <span style={{ color: '#fff', fontFamily: fH, fontWeight: 600, fontSize: 15, letterSpacing: 0.5 }}>
          {p.ribbon.label}
        </span>
      )}
    </div>

    {/* Card body */}
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      background: '#fff',
      borderRadius: p.ribbon ? '0 0 5px 5px' : 5,
      borderTop: 'none',
      borderLeft:   p.ribbon ? `2px solid ${brand}` : `1px solid ${borderL}`,
      borderRight:  p.ribbon ? `2px solid ${brand}` : `1px solid ${borderL}`,
      borderBottom: p.ribbon ? `2px solid ${brand}` : `1px solid ${borderL}`,
      boxShadow: p.ribbon
        ? `0 4px 3.25px ${borderL}`
        : '0 0 10px 0 rgba(32,32,32,0.1)',
      overflow: 'hidden',
    }}>
      {/* Top white section */}
      <div style={{
        padding: p.ribbon ? '18px 20px 24px' : '20px 20px 24px',
        display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center',
      }}>
        {/* Name + subtitle */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'center', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, height: 30 }}>
            <span style={{ fontFamily: fH, fontWeight: 600, fontSize: 20, color: tPrimary }}>
              {p.name}
            </span>
            {p.nameTag && <InlineTag label={p.nameTag} />}
          </div>
          <div style={{
            fontFamily: fThai, fontSize: 14, color: tDark,
            textAlign: 'center', lineHeight: '22px', minHeight: 43,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {p.subtitle}
          </div>
        </div>

        {/* Price */}
        <PriceBlock price={p.price} wasPrice={p.wasPrice} annualNote={p.annualNote} />

        {/* CTAs + gift perks */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center', width: '100%' }}>
          <CTABtn label={p.primaryBtn.label} variant={p.primaryBtn.variant} />
          {p.secondaryBtn && (
            <CTABtn label={p.secondaryBtn.label} variant="outline" />
          )}
          {!p.secondaryBtn && (
            /* Reserve the slot so card tops align when some cards have secondary BTN */
            <div style={{ height: 40 }} />
          )}
          {p.gifts && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%' }}>
              {p.gifts.map((g, i) => <GiftPerk key={i} text={g} />)}
            </div>
          )}
          {!p.gifts && <div style={{ height: 36 }} />}
        </div>
      </div>

      {/* Grey feature section */}
      <div style={{
        background: bgGrey,
        padding: '20px 20px 50px',
        display: 'flex', flexDirection: 'column', gap: 50, flex: 1,
      }}>
        {p.sections}
      </div>
    </div>
  </div>
);

// ─── Section block inside a card ──────────────────────────────
const Section = ({
  icon, label, subtitle, color, children,
}: { icon: React.ReactNode; label: string; subtitle?: string; color: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
      {icon}
      <span style={{ fontFamily: fH, fontWeight: 500, fontSize: 16, color: tPrimary, lineHeight: 1 }}>{label}</span>
    </div>
    {subtitle && (
      <p style={{ fontFamily: fThai, fontSize: 16, color: tSec, margin: 0, lineHeight: '22px' }}>{subtitle}</p>
    )}
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {Array.isArray(children)
        ? (children as React.ReactNode[]).map((child, i) =>
            typeof child === 'string' || typeof child === 'object' && child !== null && !Array.isArray(child) && (child as React.ReactElement).type !== StoreBadges
              ? <Feat key={i} color={color}>{child}</Feat>
              : <div key={i}>{child}</div>
          )
        : children}
    </div>
  </div>
);

// ─── Feature data ─────────────────────────────────────────────
const faIcon  = <AppIcon color={appFA}  letter="F" />;
const posIcon = <AppIcon color={appPOS} letter="M" />;
const prIcon  = <AppIcon color={appPR}  letter="P" />;
const akIcon  = <AppIcon color={appAK}  letter="A" />;

const FreeSections = () => (
  <>
    <Section icon={faIcon} label="FlowAccount" color={appFA}>
      {['1 สิทธิ์ผู้ใช้งาน', 'รูปแบบเอกสารมาตรฐาน']}
      <Feat color={appFA}>สร้างเอกสารได้ <span style={{ color: tDark }}>ไม่จำกัด</span></Feat>
      <Feat color={appFA}>จำนวนสินค้าและผู้ติดต่อ <span style={{ color: tDark }}>ไม่จำกัด</span></Feat>
      {['รองรับสกุลเงินต่างประเทศ', 'รายงานสรุปยอดขายและภาษี', 'แดชบอร์ดสรุปการเงินของธุรกิจ', 'ใช้งานผ่านแอปพลิเคชั่นมือถือ'].map(t => (
        <Feat key={t} color={appFA}>{t}</Feat>
      ))}
      <StoreBadges />
    </Section>
    <Section icon={posIcon} label="MobilePOS" color={appPOS}>
      <Feat color={appPOS}>1 สิทธิ์ผู้ใช้งาน</Feat>
      <Feat color={appPOS}>ขายของหน้าร้านผ่านมือถือ<br />บนแอป FlowAccount</Feat>
      <Feat color={appPOS}>ออกบิลเงินสด และใบเสร็จทันที</Feat>
      <Feat color={appPOS}>พิมพ์ใบเสร็จให้ลูกค้าผ่านเครื่อง Thermal หรือแชร์ทางออนไลน์</Feat>
      <Feat color={appPOS}>ดูรายงานยอดขายหน้าร้าน</Feat>
    </Section>
    <Section icon={prIcon} label="Payroll" color={appPR}>
      <Feat color={appPR}>1 สิทธิ์ผู้ใช้งาน</Feat>
      <Feat color={appPR}>คำนวณและเตรียมจ่ายเงินเดือน</Feat>
      <Feat color={appPR}>ช่วยคำนวณหัก ณ ที่จ่าย และ<br />ประกันสังคม</Feat>
      <Feat color={appPR}>จัดการแผนกและประวัติพนักงาน</Feat>
    </Section>
  </>
);

const StandardSections = () => (
  <>
    <Section icon={faIcon} label="FlowAccount" subtitle="ทุกฟังก์ชั่นใน Free" color={appFA}>
      <Feat color={appFA}>1 สิทธิ์ผู้ใช้งาน</Feat>
      <Feat color={appFA}>
        เรียกเก็บเงินออนไลน์ด้วย{' '}
        <span style={{
          display: 'inline-block', background: '#635bff', color: '#fff',
          fontFamily: fH, fontWeight: 600, fontSize: 11,
          padding: '1px 6px', borderRadius: 3, verticalAlign: 'middle', marginLeft: 2,
        }}>Stripe</span>
      </Feat>
      <Feat color={appFA}>นำเข้ายอดขายจากฟู้ดเดลิเวอรี<br />และโปรแกรมขายหน้าร้านอื่น</Feat>
      <Feat color={appFA}>ส่ง e-Tax Invoice by email</Feat>
      <Feat color={appFA}>จดค่าใช้จ่ายและออกหัก ณ ที่จ่าย</Feat>
      <Feat color={appFA}>ยื่นหัก ณ ที่จ่ายออนไลน์ และ<br />จัดการภาษีมูลค่าเพิ่ม</Feat>
      <Feat color={appFA}>จัดการสินทรัพย์และค่าเสื่อมราคา</Feat>
      <Feat color={appFA}>ดูงบการเงินแบบเรียลไทม์</Feat>
    </Section>
    <Section icon={posIcon} label="MobilePOS" subtitle="ทุกฟังก์ชั่นใน Free" color={appPOS}>
      <Feat color={appPOS}>1 สิทธิ์ผู้ใช้งาน</Feat>
      <Feat color={appPOS}>รับชำระบัตรเครดิตผ่าน Stripe</Feat>
      <Feat color={appPOS}>ลงบัญชีให้อัตโนมัติทุกรายการ<br />ทำงานกับนักบัญชีสะดวก</Feat>
      <Feat color={appPOS}>ออกใบกำกับภาษีเต็มรูปแบบได้ (ไม่จำกัด)</Feat>
      <Feat color={appPOS}>กำหนดยอดเก็บเงินด้วย<br />QR payment by KBank</Feat>
    </Section>
    <Section icon={prIcon} label="Payroll" subtitle="ทุกฟังก์ชั่นใน Free" color={appPR}>
      <Feat color={appPR}>1 สิทธิ์ผู้ใช้งาน</Feat>
      <Feat color={appPR}>คำนวณและเตรียมจ่ายเงินเดือน</Feat>
      <Feat color={appPR}>ช่วยคำนวณหัก ณ ที่จ่าย และ<br />ประกันสังคม</Feat>
      <Feat color={appPR}>จัดการแผนกและประวัติพนักงาน</Feat>
    </Section>
    <Section icon={akIcon} label="AutoKey" color={appAK}>
      <Feat color={appAK}>1 สิทธิ์ผู้ใช้งาน</Feat>
      <Feat color={appAK}>
        สแกนค่าใช้จ่ายจากไฟล์ภาพเอกสาร{' '}
        <span style={{ color: appAK }}>100</span> ใบ/เดือน
      </Feat>
    </Section>
  </>
);

const ProSections = () => (
  <>
    <Section icon={faIcon} label="FlowAccount" subtitle="ทุกฟังก์ชั่นใน Standard" color={appFA}>
      <Feat color={appFA}>เพิ่มและกำหนดสิทธิ์ผู้ใช้งาน<br />ได้ไม่จำกัดจำนวนคน</Feat>
      <Feat color={appFA}>ออกเอกสารขายได้ทุกรูปแบบ</Feat>
      <Feat color={appFA}>บริหารคลังสินค้า</Feat>
      <Feat color={appFA}>ดูรายงานสต็อกสินค้าขั้นสูง</Feat>
      <Feat color={appFA}>รองรับสินค้าหลายหน่วยนับ</Feat>
      <Feat color={appFA}>เปิดสาขาและจัดการสาขาได้</Feat>
    </Section>
    <Section icon={posIcon} label="MobilePOS" subtitle="ทุกฟังก์ชั่นใน Standard" color={appPOS}>
      <Feat color={appPOS}>ไม่จำกัดสิทธิ์ผู้ใช้งาน</Feat>
      <Feat color={appPOS}>จัดการคลังสินค้าข้ามสาขา</Feat>
      <Feat color={appPOS}>ดูรายงานยอดขายตามพนักงาน<br />และตามสินค้า</Feat>
    </Section>
    <Section icon={prIcon} label="Payroll" subtitle="ทุกฟังก์ชั่นใน Standard" color={appPR}>
      <Feat color={appPR}>คำนวณและทำรายงานเงินเดือน</Feat>
      <Feat color={appPR}>ช่วยคำนวณหัก ณ ที่จ่าย และ<br />ประกันสังคม</Feat>
      <Feat color={appPR}>จัดการแผนกและประวัติพนักงาน</Feat>
    </Section>
    <Section icon={akIcon} label="AutoKey" color={appAK}>
      <Feat color={appAK}>
        สแกนค่าใช้จ่ายจากไฟล์ภาพเอกสาร{' '}
        <span style={{ color: appAK }}>100</span> ใบ/เดือน
      </Feat>
    </Section>
  </>
);

const ProBusinessSections = () => (
  <>
    <Section icon={faIcon} label="FlowAccount" subtitle="ทุกฟังก์ชั่นใน Pro" color={appFA}>
      <Feat color={appFA}>เชื่อมต่อกับแพลตฟอร์มขายออนไลน์</Feat>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingLeft: 24 }}>
        {[
          { name: 'Lazada',       isNew: false },
          { name: 'Shopee',       isNew: false },
          { name: 'TikTok Shop',  isNew: true  },
          { name: 'POS FoodStory',isNew: false },
          { name: 'SilomPOS',     isNew: false },
          { name: 'Readyplanet',  isNew: true  },
        ].map(({ name, isNew }) => (
          <span key={name} style={{ fontFamily: fThai, fontSize: 15, lineHeight: '22px', color: tSec }}>
            {name}{isNew && <NewTag />}
          </span>
        ))}
      </div>
    </Section>
    <Section icon={posIcon} label="MobilePOS" subtitle="ทุกฟังก์ชั่นใน Pro" color={appPOS}>
      <Feat color={appPOS}>ไม่จำกัดสิทธิ์ผู้ใช้งาน</Feat>
      <Feat color={appPOS}>รองรับการจัดการสินค้าข้ามสาขา</Feat>
      <Feat color={appPOS}>ดูรายงานยอดขายตามพนักงาน<br />และตามสินค้า</Feat>
    </Section>
    <Section icon={prIcon} label="Payroll" subtitle="ทุกฟังก์ชั่นใน Pro" color={appPR}>
      <Feat color={appPR}>ส่งสลิปเงินเดือนและเอกสาร<br />50 ฉบับ/เดือน ทาง email</Feat>
      <Feat color={appPR}>เชื่อมโยงข้อมูลดิจิตอลของ<br />กรมสรรพากร และประกันสังคม</Feat>
    </Section>
    <Section icon={akIcon} label="AutoKey" color={appAK}>
      <Feat color={appAK}>
        สแกนค่าใช้จ่ายจากไฟล์ภาพเอกสาร{' '}
        <span style={{ color: appAK }}>ไม่จำกัด</span>/เดือน
      </Feat>
    </Section>
  </>
);

// ─── Pricing per period ───────────────────────────────────────
const PRICES = {
  monthly: { std: 199, pro: 299, pb: 549 },
  '1y':    {
    std: 165, pro: 249, pb: 457,
    wasStd: 199, wasPro: 299, wasPb: 549,
    noteStd: '*เหมาจ่าย 1,990 บาท/ปี',
    notePro: '*เหมาจ่าย 2,990 บาท/ปี',
    notePb:  '*เหมาจ่าย 5,490 บาท/ปี',
  },
  '2y':    {
    std: 153, pro: 230, pb: 422,
    wasStd: 199, wasPro: 299, wasPb: 549,
    noteStd: '*เหมาจ่าย 3,672 บาท / 2 ปี',
    notePro: '*เหมาจ่าย 5,520 บาท / 2 ปี',
    notePb:  '*เหมาจ่าย 10,128 บาท / 2 ปี',
  },
};

const GIFTS = ['สอนตั้งค่าใช้งานส่วนตัว 1 ชม.', 'คอร์สเริ่มต้นทำบัญชีเป็นใน 2 ชม.'];

// ─── Page ─────────────────────────────────────────────────────
export default function CROP138Page() {
  const [period, setPeriod] = useState<Period>('monthly');

  const p = PRICES[period];
  const wasStd = 'wasStd' in p ? p.wasStd : undefined;
  const wasPro = 'wasPro' in p ? p.wasPro : undefined;
  const wasPb  = 'wasPb'  in p ? p.wasPb  : undefined;
  const noteStd = 'noteStd' in p ? p.noteStd : undefined;
  const notePro = 'notePro' in p ? p.notePro : undefined;
  const notePb  = 'notePb'  in p ? p.notePb  : undefined;

  return (
    <div style={{ minHeight: '100vh', background: '#f6f7f8', fontFamily: fThai }}>
      {/* Page content */}
      <div style={{ background: '#fff', maxWidth: 1280, margin: '0 auto', padding: '60px 70px 40px' }}>

        {/* ── Header ── */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, marginBottom: 68 }}>
          {/* Title */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9 }}>
            <h1 style={{
              fontFamily: fH, fontWeight: 500, fontSize: 38, color: tDark,
              margin: 0, lineHeight: 1.2, textAlign: 'center',
            }}>
              เลือก<span style={{ color: brand }}>แพ็กเกจ</span>ที่เหมาะที่สุดสำหรับธุรกิจของคุณ
            </h1>
            <p style={{ fontFamily: fThai, fontSize: 16, color: tSec, margin: 0, textAlign: 'center' }}>
              ปรึกษาแพ็กเกจที่เหมาะกับธุรกิจของคุณ ติดต่อสอบถามทีมงานได้ที่ 02-026-8989
            </p>
          </div>

          {/* Google rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontFamily: fThai, fontSize: 16, color: tSec }}>4.9/5</span>
            <span style={{ color: orange, fontSize: 16, lineHeight: 1.7, letterSpacing: '2.4px' }}>
              ★★★★★
            </span>
            <span style={{ fontFamily: fThai, fontSize: 16, color: tSec }}>จาก 2,469 รีวิว</span>
            <GoogleLogo />
          </div>

          {/* Period toggle */}
          <div style={{ marginTop: 30 }}>
            <PeriodToggle value={period} onChange={setPeriod} />
          </div>
        </div>

        {/* ── Cards grid ── */}
        <div style={{
          display: 'flex', gap: 20, alignItems: 'stretch',
          justifyContent: 'center',
        }}>
          {/* Free */}
          <PackageCard
            name="Free"
            subtitle="เหมาะสำหรับกับฟรีแลนซ์"
            price="free"
            primaryBtn={{ label: 'แพ็กเกจปัจจุบัน', variant: 'disabled' }}
            sections={<FreeSections />}
          />

          {/* Standard */}
          <PackageCard
            name="Standard"
            subtitle="เหมาะกับธุรกิจที่เพิ่งเริ่มต้น"
            price={p.std}
            wasPrice={wasStd}
            annualNote={noteStd}
            primaryBtn={{ label: 'เลือกแพ็กเกจนี้', variant: 'filled' }}
            secondaryBtn={{ label: 'สอบถามทางแชท' }}
            gifts={GIFTS}
            sections={<StandardSections />}
          />

          {/* Pro — MOST POPULAR */}
          <PackageCard
            ribbon={{ label: 'MOST POPULAR' }}
            name="Pro"
            subtitle="เหมาะสำหรับธุรกิจที่กำลังเติบโต"
            price={p.pro}
            wasPrice={wasPro}
            annualNote={notePro}
            primaryBtn={{ label: 'เลือกแพ็กเกจนี้', variant: 'filled' }}
            secondaryBtn={{ label: 'สอบถามทางแชท' }}
            gifts={GIFTS}
            sections={<ProSections />}
          />

          {/* Pro Business */}
          <PackageCard
            name="Pro Business"
            nameTag="แอดวานซ์"
            subtitle="เหมาะสำหรับธุรกิจที่เชื่อมต่อหลายระบบ"
            price={p.pb}
            wasPrice={wasPb}
            annualNote={notePb}
            primaryBtn={{ label: 'เลือกแพ็กเกจนี้', variant: 'filled' }}
            secondaryBtn={{ label: 'สอบถามทางแชท' }}
            gifts={GIFTS}
            sections={<ProBusinessSections />}
          />
        </div>

        {/* ── Footer link ── */}
        <div style={{
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          gap: 8, marginTop: 40,
          fontFamily: fThai, fontSize: 14, color: appFA, cursor: 'pointer',
        }}>
          <TicketIcon />
          <span>สิทธิพิเศษเฉพาะลูกค้าที่เพิ่งสมัครใช้งาน หรือซื้อแพ็กเกจ</span>
          <ChevronRight />
        </div>
      </div>
    </div>
  );
}
