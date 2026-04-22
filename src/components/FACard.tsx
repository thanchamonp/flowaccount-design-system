'use client';

import { useState } from 'react';
import { FACheckbox } from './FACheckbox';

// ─── Bank Account Card ──────────────────────────────────────

export interface FABankAccountCardProps {
  bankName?: string;
  accountNumber?: string;
  accountType?: string;
  companyName?: string;
  flowAccountBalance?: string;
  bankLogoSrc?: string;
  isFavourite?: boolean;
  isActive?: boolean;
}

const StarIcon = ({ filled = false }: { filled?: boolean }) => (
  <div style={{ display: 'flex', alignItems: 'center', height: 24 }}>
    <svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
        fill={filled ? '#f6bb42' : 'none'} stroke={filled ? '#f6bb42' : '#ccd0d9'} strokeWidth={1.5} />
    </svg>
  </div>
);

const DotsIcon = () => (
  <div style={{
    width: 30, height: 30, borderRadius: 6,
    border: '1px solid #ccd0d9', background: '#fff',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    <svg width={16} height={4} viewBox="0 0 16 4" fill="none">
      <circle cx="2" cy="2" r="2" fill="#434a54"/>
      <circle cx="8" cy="2" r="2" fill="#434a54"/>
      <circle cx="14" cy="2" r="2" fill="#434a54"/>
    </svg>
  </div>
);

export const FABankAccountCard = ({
  bankName = 'ธ.กสิกรไทย',
  accountNumber = '002-5-93141-4',
  accountType = 'ออมทรัพย์ (บางนา)',
  companyName = 'บริษัท วันทูทรี จำกัด',
  flowAccountBalance = '4,989,200.00',
  bankLogoSrc,
  isFavourite = false,
  isActive = true,
}: FABankAccountCardProps) => {
  const [hovered, setHovered] = useState(false);
  const textColor = isActive ? '#000' : '#646e7a';
  const balanceColor = isActive ? '#2898cb' : '#646e7a';
  const separatorColor = isActive ? '#e6e9ee' : '#ccd0d9';

  const getBgColor = () => {
    if (!isActive && !hovered) return '#e6e9ee';
    if (hovered) return '#f3fbfe';
    return '#fff';
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: getBgColor(),
        border: '1px solid #e6e9ee',
        borderRadius: 12,
        boxShadow: '0px 3px 10px rgba(0,0,0,0.1)',
        padding: '16px 16px 8px',
        display: 'flex',
        alignItems: 'center',
        width: 452.5,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, minWidth: 0 }}>
        {/* Top row: logo + info + icons */}
        <div style={{ display: 'flex', gap: 20 }}>
          <div style={{ display: 'flex', gap: 8, flex: 1, minWidth: 0 }}>
            {/* Bank logo */}
            <div style={{
              width: 30, height: 30, flexShrink: 0,
              display: 'flex', alignItems: 'center',
              ...(isActive ? {} : { mixBlendMode: 'luminosity' as const, opacity: 0.6 }),
            }}>
              {bankLogoSrc ? (
                <img src={bankLogoSrc} alt="" style={{ width: 30, height: 30, objectFit: 'cover' }} />
              ) : (
                <div style={{
                  width: 30, height: 30, borderRadius: '50%', background: '#4fc0e8',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, color: '#fff', fontFamily: 'sans-serif', fontWeight: 600,
                }}>
                  B
                </div>
              )}
            </div>
            {/* Account info */}
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0, color: textColor }}>
              <div style={{ height: 24, display: 'flex', alignItems: 'center' }}>
                <span style={{ fontFamily: 'Prompt, sans-serif', fontSize: 18, fontWeight: 400, lineHeight: '28px', letterSpacing: '0.1px' }}>
                  {bankName}
                </span>
              </div>
              <div style={{ height: 24, display: 'flex', alignItems: 'center' }}>
                <span style={{ fontFamily: 'Prompt, sans-serif', fontSize: 18, fontWeight: 400, lineHeight: '28px', letterSpacing: '0.1px' }}>
                  {accountNumber}{' '}
                </span>
                <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, lineHeight: '22px' }}>
                  {accountType}{' '}
                </span>
              </div>
              <div style={{ height: 24, display: 'flex', alignItems: 'center' }}>
                <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, lineHeight: '22px' }}>
                  {companyName}
                </span>
              </div>
            </div>
          </div>
          {/* Icons */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <StarIcon filled={isFavourite} />
            <DotsIcon />
          </div>
        </div>
        {/* Separator */}
        <div style={{ height: 1, background: separatorColor }} />
        {/* Balance row */}
        <div style={{ display: 'flex', alignItems: 'center', height: 24, gap: 8 }}>
          <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, lineHeight: '22px', color: textColor, width: 150 }}>
            ยอดใน FlowAccount
          </span>
          <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, lineHeight: '22px', color: balanceColor, flex: 1, textAlign: 'right' }}>
            {flowAccountBalance}
          </span>
        </div>
      </div>
    </div>
  );
};

// ─── Package Hover Card ─────────────────────────────────────

export interface FAPackageHoverCardProps {
  title?: string;
  packages?: { name: string; included: boolean }[];
  buttonText?: string;
  onButtonClick?: () => void;
}

export const FAPackageHoverCard = ({
  title = 'ใช้ฟีเจอร์นี้ได้ในแพ็กเกจ:',
  packages = [
    { name: 'Free', included: false },
    { name: 'Standard', included: true },
    { name: 'Pro', included: true },
    { name: 'Pro Business', included: true },
  ],
  buttonText = 'สมัครแพ็กเกจเลย',
  onButtonClick,
}: FAPackageHoverCardProps) => (
  <div style={{
    background: '#fff',
    border: '1px solid #ccd0d9',
    borderRadius: 12,
    boxShadow: '0px 3px 10px rgba(0,0,0,0.1)',
    width: 207,
    overflow: 'hidden',
  }}>
    <div style={{ height: 10, background: '#4fc0e8', borderRadius: '5px 5px 0 0' }} />
    <div style={{ padding: '8px 16px', display: 'flex', flexDirection: 'column', gap: 4 }}>
      <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, color: '#2898cb', lineHeight: '18px' }}>
        {title}
      </span>
      <div style={{ height: 1, background: '#e6e9ee' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {packages.map((pkg) => (
          <div key={pkg.name} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <svg width={16} height={16} viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
              {pkg.included ? (
                <path d="M8 1C4.13 1 1 4.13 1 8s3.13 7 7 7 7-3.13 7-7-3.13-7-7-7zm3.41 5.59l-4 4a.5.5 0 01-.71 0l-2-2a.5.5 0 11.71-.71L7.09 9.56l3.63-3.63a.5.5 0 11.71.71z" fill="#74ac18"/>
              ) : (
                <path d="M8 1C4.13 1 1 4.13 1 8s3.13 7 7 7 7-3.13 7-7-3.13-7-7-7zm2.83 9.12a.5.5 0 11-.71.71L8 8.71 5.88 10.83a.5.5 0 11-.71-.71L7.29 8 5.17 5.88a.5.5 0 11.71-.71L8 7.29l2.12-2.12a.5.5 0 11.71.71L8.71 8l2.12 2.12z" fill="#aab2bd"/>
              )}
            </svg>
            <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 12, color: '#646e7a', lineHeight: '21px' }}>
              {pkg.name}
            </span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 16 }}>
        <button
          onClick={onButtonClick}
          type="button"
          style={{
            width: 175, height: 30, borderRadius: 6,
            background: '#88c426', border: '1px solid #74ac18',
            color: '#fff', fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500,
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          {buttonText}
        </button>
      </div>
    </div>
  </div>
);

// ─── Row Select Supplier Doc ────────────────────────────────

export interface FARowSelectSupplierDocProps {
  docNumber?: string;
  companyName?: string;
  projectName?: string;
  date?: string;
  amount?: string;
  currency?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export const FARowSelectSupplierDoc = ({
  docNumber = 'EXP202506200009',
  companyName = 'บริษัท อินเตอร์เนชั่น ตัวอย่าง จำกัด',
  projectName = 'ชื่อโปรเจ็ค (รายละเอียด)',
  date = '30-04-2025',
  amount = '1,500.00',
  currency = 'AUD',
  checked = false,
  onChange,
}: FARowSelectSupplierDocProps) => {
  const [hovered, setHovered] = useState(false);
  const bgColor = checked ? '#eaf6fc' : hovered ? '#f6f7f8' : '#fff';

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ display: 'flex', flexDirection: 'column', width: '100%' }}
    >
      <div style={{
        background: bgColor,
        padding: '8px 20px 8px 8px',
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <FACheckbox checked={checked} onChange={onChange} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, width: 180 }}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%', background: '#2898cb', flexShrink: 0,
            }} />
            <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, color: '#000' }}>
              {docNumber}
            </span>
          </div>
          <span style={{
            fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, color: '#000',
            flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>
            {companyName}
          </span>
          <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, color: '#000', width: 90 }}>
            {date}
          </span>
          <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, color: '#000', width: 110, textAlign: 'right' }}>
            {amount}
          </span>
          <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, color: '#646e7a', width: 60 }}>
            {currency}
          </span>
        </div>
        <div style={{ paddingLeft: 236 }}>
          <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 12, color: '#646e7a', lineHeight: '21px' }}>
            {projectName}
          </span>
        </div>
      </div>
      <div style={{ height: 1, background: '#e6e9ee' }} />
    </div>
  );
};
