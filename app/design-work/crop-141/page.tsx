'use client';

import { useEffect, useRef, useState } from 'react';
import { FANavigation } from '../../../src/components/FANavigation';
import {
  LogoFlowAccount,
  topItems,
  midItems,
  bottomItems,
} from '../../../src/components/FANavigationIcons';
import { FAButton } from '../../../src/components/FAButton';

const resetCSS = `
  .dashboard-page svg {
    display: inline !important;
    box-sizing: content-box !important;
  }
  .carousel-scroll::-webkit-scrollbar { display: none; }
  @keyframes bellRing {
    0%   { transform: rotate(0deg); }
    0.5% { transform: rotate(15deg); }
    1.25%{ transform: rotate(-15deg); }
    2%   { transform: rotate(15deg); }
    2.75%{ transform: rotate(-8deg); }
    3.5% { transform: rotate(5deg); }
    4.25%{ transform: rotate(-2deg); }
    5%   { transform: rotate(0deg); }
    100% { transform: rotate(0deg); }
  }
  @keyframes notifSlideDown {
    from { transform: translateY(-100%); opacity: 0; }
    to   { transform: translateY(0); opacity: 1; }
  }
  @keyframes overlayFadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
`;

const font = 'Sarabun, sans-serif';
const fontH = 'Prompt, sans-serif';

// ─── Icons ─────────────────────────────────────────────────

const FlagEN = () => (
  <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="10" fill="#003078" />
    <rect x="0" y="8" width="20" height="4" fill="#fff" />
    <rect x="8" y="0" width="4" height="20" fill="#fff" />
    <rect x="0" y="8.8" width="20" height="2.4" fill="#C8102E" />
    <rect x="8.8" y="0" width="2.4" height="20" fill="#C8102E" />
  </svg>
);

const ChevronDown = () => (
  <svg width={12} height={12} viewBox="0 0 12 12" fill="none">
    <path d="M3 4.5l3 3 3-3" stroke="#646e7a" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronDownBlue = () => (
  <svg width={12} height={12} viewBox="0 0 12 12" fill="none">
    <path d="M3 4.5l3 3 3-3" stroke="#2898cb" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronRight = () => (
  <svg width={8} height={14} viewBox="0 0 8 14" fill="none">
    <path d="M1 1l6 6-6 6" stroke="#434a54" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const InfoIcon = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="7" stroke="#aab2bd" strokeWidth={1} />
    <path d="M8 7v4" stroke="#aab2bd" strokeWidth={1.2} strokeLinecap="round" />
    <circle cx="8" cy="5" r="0.8" fill="#aab2bd" />
  </svg>
);

const QuestionIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="11" fill="#2898cb" />
    <text x="12" y="17" textAnchor="middle" fontSize="14" fill="white" fontFamily="sans-serif" fontWeight="700">?</text>
  </svg>
);


const FilterIcon = () => (
  <svg width={12} height={9} viewBox="0 0 12 9" fill="none">
    <path d="M0 1h12M4 4.5h8M0 8h12" stroke="#434a54" strokeWidth={1} strokeLinecap="round" />
  </svg>
);

const EllipsisBtn = () => (
  <div style={{
    width: 30, height: 30, borderRadius: 5,
    border: '1px solid #ccd0d9', background: '#fff',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    cursor: 'pointer', flexShrink: 0,
  }}>
    <svg width={12} height={4} viewBox="0 0 12 4" fill="none">
      <circle cx="2" cy="2" r="1.5" fill="#434a54" />
      <circle cx="6" cy="2" r="1.5" fill="#434a54" />
      <circle cx="10" cy="2" r="1.5" fill="#434a54" />
    </svg>
  </div>
);

// ─── Carousel data ─────────────────────────────────────────

const IllustBook = () => (
  <svg width="100" height="90" viewBox="0 0 100 90" fill="none">
    <rect x="8" y="10" width="35" height="50" rx="3" fill="#2898cb" opacity={0.2} transform="rotate(-8 8 10)" />
    <rect x="18" y="5" width="35" height="50" rx="3" fill="#2898cb" opacity={0.35} transform="rotate(-4 18 5)" />
    <rect x="28" y="2" width="35" height="50" rx="3" fill="#5dade2" />
    <rect x="33" y="12" width="25" height="3" rx="1" fill="#fff" />
    <rect x="33" y="18" width="20" height="3" rx="1" fill="#fff" opacity={0.7} />
    <rect x="33" y="24" width="22" height="3" rx="1" fill="#fff" opacity={0.7} />
    <rect x="10" y="60" width="80" height="22" rx="4" fill="#2898cb" opacity={0.15} />
    <rect x="15" y="65" width="40" height="3" rx="1" fill="#2898cb" opacity={0.4} />
    <rect x="15" y="72" width="30" height="3" rx="1" fill="#2898cb" opacity={0.3} />
  </svg>
);

const IllustBox = () => (
  <svg width="100" height="90" viewBox="0 0 100 90" fill="none">
    <rect x="15" y="20" width="60" height="50" rx="4" fill="#c8a97e" opacity={0.3} />
    <rect x="20" y="15" width="60" height="50" rx="4" fill="#d4b896" />
    <rect x="20" y="15" width="60" height="14" rx="4" fill="#c8a97e" />
    <path d="M50 15v50" stroke="#b89a6a" strokeWidth={1} strokeDasharray="3 3" />
    <path d="M20 29h60" stroke="#b89a6a" strokeWidth={1} />
    <circle cx="72" cy="18" r="14" fill="#e74c3c" />
    <text x="72" y="23" textAnchor="middle" fontSize="14" fill="#fff" fontWeight="700" fontFamily="sans-serif">-12</text>
  </svg>
);

const IllustDoc = () => (
  <svg width="100" height="90" viewBox="0 0 100 90" fill="none">
    <rect x="10" y="8" width="40" height="55" rx="3" fill="#e0e7ee" />
    <rect x="15" y="15" width="30" height="4" rx="1" fill="#aab2bd" />
    <rect x="15" y="23" width="25" height="3" rx="1" fill="#ccd0d9" />
    <rect x="15" y="30" width="28" height="3" rx="1" fill="#ccd0d9" />
    <rect x="15" y="37" width="20" height="3" rx="1" fill="#ccd0d9" />
    <rect x="50" y="12" width="42" height="55" rx="3" fill="#f0f4f8" stroke="#d8e2ea" />
    <rect x="55" y="20" width="32" height="4" rx="1" fill="#aab2bd" />
    <rect x="55" y="28" width="28" height="3" rx="1" fill="#ccd0d9" />
    <rect x="55" y="35" width="30" height="3" rx="1" fill="#ccd0d9" />
    <rect x="55" y="42" width="24" height="3" rx="1" fill="#ccd0d9" />
    <rect x="55" y="52" width="18" height="8" rx="2" fill="#2898cb" opacity={0.2} />
  </svg>
);

const IllustBoxes = () => (
  <svg width="100" height="90" viewBox="0 0 100 90" fill="none">
    <rect x="5" y="30" width="45" height="40" rx="4" fill="#d4b896" />
    <rect x="5" y="30" width="45" height="12" rx="4" fill="#c8a97e" />
    <path d="M27 30v40" stroke="#b89a6a" strokeWidth={1} strokeDasharray="3 3" />
    <rect x="40" y="15" width="50" height="45" rx="4" fill="#e8ddd0" />
    <rect x="40" y="15" width="50" height="13" rx="4" fill="#d4c4a8" />
    <path d="M65 15v45" stroke="#c4a882" strokeWidth={1} strokeDasharray="3 3" />
    <rect x="50" y="35" width="30" height="4" rx="1" fill="#c4a882" opacity={0.5} />
    <rect x="50" y="43" width="24" height="3" rx="1" fill="#c4a882" opacity={0.3} />
  </svg>
);

const IllustReceipt = () => (
  <svg width="100" height="90" viewBox="0 0 100 90" fill="none">
    <rect x="20" y="5" width="55" height="70" rx="3" fill="#f0f4f8" stroke="#d8e2ea" />
    <rect x="28" y="15" width="40" height="5" rx="1" fill="#aab2bd" />
    <rect x="28" y="25" width="35" height="3" rx="1" fill="#ccd0d9" />
    <rect x="28" y="32" width="38" height="3" rx="1" fill="#ccd0d9" />
    <rect x="28" y="39" width="30" height="3" rx="1" fill="#ccd0d9" />
    <rect x="28" y="50" width="40" height="1" fill="#e6e9ee" />
    <rect x="28" y="56" width="20" height="3" rx="1" fill="#ccd0d9" />
    <rect x="52" y="56" width="16" height="3" rx="1" fill="#2898cb" opacity={0.4} />
  </svg>
);

const carouselItems = [
  { illust: <IllustBook />, title: 'เริ่มต้นเรียนรู้การใช้\nFlowAccount', subtitle: 'กับสัมมนาที่จะช่วยให้\nคุณนำไปใช้งานได้จริง', text: 'เรียนรู้การใช้โปรแกรม พร้อมอัปเดตความรู้บัญชี-ภาษี กับสัมมนาจาก FlowAccount l...', badge: '', bg: '#eaf4fd' },
  { illust: <IllustBox />, title: 'ตั้งค่าการขาย\nสินค้านับสต็อก\nติดลบ', subtitle: '', text: 'ตั้งค่าการขายเมื่อสต็อกติดลบได้เอง ควบคุมการขายได้ตามต้องการ', badge: 'ใหม่!', bg: '#f0f4f8' },
  { illust: <IllustDoc />, title: 'ตั้งค่ารูปแบบเอกสาร\nตามประเภท\nเอกสาร', subtitle: '', text: 'ปรับสี ฟอนต์ และข้อความได้อิสระ แยกตั้งค่าตามเอกสารแต่ละประเภท', badge: 'ใหม่!', bg: '#f8f6f2' },
  { illust: <IllustBoxes />, title: 'ฟังก์ชั่นดูสต็อก\nสินค้าใกล้หมด', subtitle: '', text: 'ดูรายการสินค้าที่ ใกล้หมดได้ทันที บริหารสต็อก อง่าย ขายได้ต่อเนื่อง', badge: 'ใหม่!', bg: '#f5f0e8' },
  { illust: <IllustReceipt />, title: 'รองรับการแสดงรูปสินค้า\nด้วยเทมเพลตเอกสาร', subtitle: '', text: 'รองรับการแสดงรูปสินค้า แล้ว ด้วยเทมเพลตเอกสาร', badge: '', bg: '#eaf4fd' },
];

// ─── Chart data ────────────────────────────────────────────

const salesLegend = [
  { label: 'test', value: '23,790.38', color: '#2898cb' },
  { label: 'teststsst', value: '10,698.93', color: '#5dade2' },
  { label: 'testt', value: '2,485.61', color: '#85c1e9' },
  { label: 'teststs', value: '-2,495.24', color: '#aed6f1' },
];

const barData = [
  { v: 0 }, { v: 22000 }, { v: 5000 }, { v: 2500 }, { v: 0 },
  { v: 0 }, { v: 3000 }, { v: 0 }, { v: 2000 }, { v: 0 },
  { v: 0 }, { v: 0 },
];
const barXLabels = [
  '1-7 ก.พ.', '8-14 ก.พ.', '15-21 ก.พ.', '22-28 ก.พ.',
  '1-7 มี.ค.', '8-14 มี.ค.', '15-21 มี.ค.', '22-31 มี.ค.',
  '1-7 เม.ย.', '8-14 เม.ย.', '15-21 เม.ย.', '22-30 เม.ย.',
];
const barYLabels = ['25,000', '20,000', '15,000', '10,000', '5,000', '0'];
const barMax = 25000;

// ─── Sub-components ────────────────────────────────────────

const Separator = () => <div style={{ height: 1, background: '#e6e9ee', width: '100%' }} />;

const FilterDate = ({ value }: { value: string }) => (
  <div style={{ display: 'flex', width: 220, marginLeft: 15, marginTop: 10 }}>
    <div style={{
      flex: 1, height: 30, borderRadius: '5px 0 0 5px',
      border: '1px solid #ccd0d9', background: '#fff',
      display: 'flex', alignItems: 'center', padding: '0 10px',
      fontFamily: font, fontSize: 15, color: '#000',
    }}>
      {value}
    </div>
    <div style={{
      width: 30, height: 30, borderRadius: '0 5px 5px 0',
      borderTop: '1px solid #ccd0d9', borderRight: '1px solid #ccd0d9', borderBottom: '1px solid #ccd0d9',
      background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
      cursor: 'pointer',
    }}>
      <FilterIcon />
    </div>
  </div>
);

const LegendDot = ({ color, label, value, valueColor = '#2898cb' }: {
  color: string; label: string; value: string; valueColor?: string;
}) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
    <div style={{ width: 10, height: 10, borderRadius: '50%', background: color, flexShrink: 0 }} />
    <span style={{ fontFamily: font, fontSize: 15, color: '#000' }}>{label}</span>
    <span style={{ fontFamily: fontH, fontSize: 15, color: valueColor }}>{value}</span>
  </div>
);

const DonutChart = () => {
  const segments = [
    { pct: 69, color: '#2898cb' },
    { pct: 15, color: '#5dade2' },
    { pct: 9, color: '#85c1e9' },
    { pct: 7, color: '#aed6f1' },
  ];
  const r = 90;
  const C = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg width={240} height={240} viewBox="0 0 240 240">
      {segments.map((s, i) => {
        const dash = (s.pct / 100) * C;
        const o = offset;
        offset += dash;
        return (
          <circle key={i} cx="120" cy="120" r={r} fill="none"
            stroke={s.color} strokeWidth={40}
            strokeDasharray={`${dash} ${C - dash}`}
            strokeDashoffset={-o}
            transform="rotate(-90 120 120)"
          />
        );
      })}
    </svg>
  );
};

// ─── Notification Bar ─────────────────────────────────────

const ideation1Lang = {
  en: {
    message: 'Your package will end in 17 days.',
    btnBold: 'Click',
    btnRest: ' to Renew Package',
    dismiss: 'Remind me later',
  },
  th: {
    message: 'แพคเกจของคุณ จะหมดอายุภายใน 17 วัน',
    btnBold: 'กด',
    btnRest: ' เพื่อต่ออายุแพคเกจ',
    dismiss: 'เตือนฉันภายหลัง',
  },
};

const ideation1Themes = {
  golden: {
    background: "url(/crop-141-bar-bg.png) center / cover",
    boxShadow: '0px 4px 8.9px 0px #ffe4a1',
    bellTextShadow: '0px 0px 5.7px #d18400',
    btnColor: '#FEA000',
    btnBorder: '1px solid #ffd58f',
    btnHoverBg: '#fff9eb',
    bellType: 'emoji' as const,
  },
  blue: {
    background: '#4fc0e8',
    boxShadow: '4px 1px 17.2px 0px rgba(79,192,232,0.5)',
    bellTextShadow: '0px 0px 5.7px #0aabe4',
    btnColor: '#2697cb',
    btnBorder: '1px solid #9ad9ff',
    btnHoverBg: '#e8f6fc',
    bellType: 'emoji' as const,
  },
  goldenBell: {
    background: "url(/crop-141-bar-bg.png) center / cover",
    boxShadow: '0px 4px 8.9px 0px #ffe4a1',
    bellTextShadow: '0px 0px 5.7px #d18400',
    btnColor: '#FEA000',
    btnBorder: '1px solid #ffd58f',
    btnHoverBg: '#fff9eb',
    bellType: 'graphic' as const,
    bellGlow: '#ffb840',
  },
  blueBell: {
    background: '#4fc0e8',
    boxShadow: '4px 2px 17.2px 0px rgba(79,192,232,0.5)',
    bellTextShadow: '0px 0px 5.7px #0aabe4',
    btnColor: '#2697cb',
    btnBorder: '1px solid #4fc0e8',
    btnHoverBg: '#e8f6fc',
    bellType: 'graphic' as const,
    bellGlow: '#7dd4f0',
  },
};

type Ideation1Theme = keyof typeof ideation1Themes;

const BellGraphic = ({ glow = '#ffb840' }: { glow?: string }) => (
  <div style={{
    position: 'relative', width: 20, height: 22, display: 'inline-block',
    transformOrigin: 'top center',
    animation: 'bellRing 20s ease-in-out infinite',
    filter: `drop-shadow(0px 0px 5.7px ${glow})`,
  }}>
    <img src="/crop-141-bell.svg" alt="" style={{ width: 20, height: 19, display: 'block' }} />
    <img src="/crop-141-bell-dot.svg" alt="" style={{ width: 5, height: 5, position: 'absolute', left: 8, top: 17 }} />
  </div>
);

const NotifIdeation1 = ({ visible, onDismiss, colorTheme, lang = 'en' }: { visible: boolean; onDismiss: () => void; colorTheme: Ideation1Theme; lang?: 'en' | 'th' }) => {
  const [renewHover, setRenewHover] = useState(false);
  const [remindHover, setRemindHover] = useState(false);
  const t = ideation1Themes[colorTheme];
  const l = ideation1Lang[lang];

  if (!visible) return null;

  return (
    <div style={{
      background: t.background,
      padding: '8px 16px 4px',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      position: 'relative',
      borderRadius: '8px 8px 0 0',
      boxShadow: t.boxShadow,
      animation: 'notifSlideDown 0.4s ease-out',
      borderBottom: '1px solid rgba(255,255,255,0.3)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {t.bellType === 'graphic' ? <BellGraphic glow={(t as any).bellGlow} /> : (
        <span style={{
          fontSize: 16, lineHeight: '22.95px',
          textShadow: t.bellTextShadow,
          display: 'inline-block',
          transformOrigin: 'top center',
          animation: 'bellRing 20s ease-in-out infinite',
        }}>🔔</span>)}
        <span style={{
          fontFamily: font, fontSize: 14, lineHeight: '22.95px',
          color: '#fff', fontWeight: 500,
        }}>
          {l.message}
        </span>
        <button
          onMouseEnter={() => setRenewHover(true)}
          onMouseLeave={() => setRenewHover(false)}
          style={{
            fontFamily: font, fontSize: 12, fontWeight: 400, fontStyle: 'normal',
            lineHeight: 'normal', color: t.btnColor,
            background: renewHover ? t.btnHoverBg : '#fff',
            border: t.btnBorder,
            borderRadius: 16, padding: '6px 16px', cursor: 'pointer',
            boxShadow: '0px 0px 4px 0px rgba(154,154,154,0.64)',
            display: 'flex', alignItems: 'center',
            transition: 'background 0.15s',
            whiteSpace: 'nowrap',
          }}>
          <span style={{ fontWeight: 600 }}>{l.btnBold}</span>&nbsp;{l.btnRest}
        </button>
      </div>
      <a
        href="#" onClick={(e) => { e.preventDefault(); onDismiss(); }}
        onMouseEnter={() => setRemindHover(true)}
        onMouseLeave={() => setRemindHover(false)}
        style={{
          position: 'absolute', right: 60,
          fontFamily: font, fontSize: 12, lineHeight: '22.95px',
          color: remindHover ? '#fff' : '#fff9eb',
          textDecoration: 'underline', cursor: 'pointer',
          padding: '2px 8px', borderRadius: 16,
          transition: 'color 0.15s',
          whiteSpace: 'nowrap',
        }}>
        {l.dismiss}
      </a>
    </div>
  );
};

const ideation2Themes = {
  blue: {
    border: '1px solid #ccd0d9',
    boxShadow: '0px 5px 7.9px 0px rgba(224,224,224,0.25)',
    btnBg: '#4fc0e8',
    btnHoverBg: '#3fb5dd',
    btnShadow: '0px 2px 4px 0px rgba(137,137,137,0.25)',
    bellGlow: 'rgba(0,0,0,0.1)',
  },
  orange: {
    border: '1px solid #ffeac6',
    boxShadow: '0px 4px 10.5px 0px #fff1d8',
    btnBg: '#ffb700',
    btnHoverBg: '#f0ac00',
    btnShadow: '0px 0px 4px 0px #ffe4a1',
    bellGlow: 'transparent',
  },
};

type Ideation2Theme = keyof typeof ideation2Themes;

const ideation2Lang = {
  en: {
    message: 'Your package will end in 17 days.',
    btn: 'Click to Renew Package',
    dismiss: 'Remind me later',
  },
  th: {
    message: 'แพคเกจของคุณ จะหมดอายุภายใน 17 วัน',
    btn: 'กด เพื่อต่ออายุแพคเกจ',
    dismiss: 'เตือนฉันภายหลัง',
  },
};

const NotifIdeation2 = ({ visible, onDismiss, lang = 'en', colorTheme = 'blue' }: { visible: boolean; onDismiss: () => void; lang?: 'en' | 'th'; colorTheme?: Ideation2Theme }) => {
  const [renewHover, setRenewHover] = useState(false);
  const [remindHover, setRemindHover] = useState(false);
  const l = ideation2Lang[lang];
  const t = ideation2Themes[colorTheme];

  if (!visible) return null;

  return (
    <div style={{
      background: '#fff',
      borderLeft: t.border,
      borderRight: t.border,
      borderBottom: t.border,
      borderTop: 'none',
      padding: '8px 16px',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      position: 'relative',
      borderRadius: '8px 8px 0 0',
      boxShadow: t.boxShadow,
      animation: 'notifSlideDown 0.4s ease-out',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <BellGraphic glow={t.bellGlow} />
        <span style={{
          fontFamily: font, fontSize: 14, lineHeight: '22.95px',
          color: '#5d5d5d', fontWeight: 500,
        }}>
          {l.message}
        </span>
        <button
          onMouseEnter={() => setRenewHover(true)}
          onMouseLeave={() => setRenewHover(false)}
          style={{
            fontFamily: font, fontSize: 12, fontWeight: 400, fontStyle: 'normal',
            lineHeight: 'normal', color: '#fff',
            background: renewHover ? t.btnHoverBg : t.btnBg,
            border: '1px solid #f0f0f0',
            borderRadius: 16, padding: '6px 16px', cursor: 'pointer',
            boxShadow: t.btnShadow,
            display: 'flex', alignItems: 'center',
            transition: 'background 0.15s',
            whiteSpace: 'nowrap',
          }}>
          {l.btn}
        </button>
      </div>
      <a
        href="#" onClick={(e) => { e.preventDefault(); onDismiss(); }}
        onMouseEnter={() => setRemindHover(true)}
        onMouseLeave={() => setRemindHover(false)}
        style={{
          position: 'absolute', right: 60,
          fontFamily: font, fontSize: 12, lineHeight: '22.95px',
          color: remindHover ? '#434a54' : '#646e7a',
          textDecoration: 'underline', cursor: 'pointer',
          padding: '2px 8px', borderRadius: 16,
          transition: 'color 0.15s',
          whiteSpace: 'nowrap',
        }}>
        {l.dismiss}
      </a>
    </div>
  );
};

const NotifControl = () => {
  const [renewHover, setRenewHover] = useState(false);
  const [upgradeHover, setUpgradeHover] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', position: 'relative', padding: '4px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            fontFamily: "'CS ChatThaiUI', Sarabun, sans-serif", fontSize: 15,
            lineHeight: '22.95px', color: '#000', whiteSpace: 'nowrap',
          }}>
            แพ็กเกจการใช้งานของคุณหมดอายุแล้ว
          </span>
          <button
            onMouseEnter={() => setRenewHover(true)}
            onMouseLeave={() => setRenewHover(false)}
            style={{
              fontFamily: "'CS ChatThaiUI', Sarabun, sans-serif", fontSize: 12,
              color: '#fff', lineHeight: 'normal',
              background: renewHover ? '#EA9300' : '#FEA000',
              border: '1px solid #EA9300',
              borderRadius: 5, padding: '0 12px', height: 25, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 5,
              transition: 'background 0.15s',
              whiteSpace: 'nowrap',
            }}>
            <span style={{ fontSize: 12 }}>♥</span> ต่ออายุแพ็กเกจ
          </button>
        </div>
        <a
          href="#" onClick={(e) => e.preventDefault()}
          onMouseEnter={() => setUpgradeHover(true)}
          onMouseLeave={() => setUpgradeHover(false)}
          style={{
            position: 'absolute', right: 24,
            display: 'flex', alignItems: 'center', gap: 5,
            fontFamily: "'CS ChatThaiUI', Sarabun, sans-serif", fontSize: 14,
            color: upgradeHover ? '#1a84b5' : '#2898cb',
            textDecoration: 'none', cursor: 'pointer',
            transition: 'color 0.15s',
          }}>
          อัปเกรดแพ็กเกจ
        </a>
      </div>
      <div style={{ height: 1, width: '100%', background: '#e6e9ee' }} />
    </div>
  );
};


// ─── Page ──────────────────────────────────────────────────

export default function CROP141Page() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [variation, setVariation] = useState<'control' | 'ideation1' | 'ideation2'>('control');
  const [ideation1Color, setIdeation1Color] = useState<Ideation1Theme>('golden');
  const [ideation1Lang, setIdeation1Lang] = useState<'en' | 'th'>('en');
  const [ideation2Color, setIdeation2Color] = useState<Ideation2Theme>('blue');
  const [ideation1Visible, setIdeation1Visible] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastScrollTop = useRef(0);

  const handleDismiss = () => {
    setShowOverlay(true);
    setIdeation1Visible(false);
  };

  useEffect(() => {
    if (variation === 'ideation1' || variation === 'ideation2') {
      setIdeation1Visible(false);
      setShowOverlay(false);
      timerRef.current = setTimeout(() => setIdeation1Visible(true), 5000);
      return () => { if (timerRef.current) clearTimeout(timerRef.current); };
    }
  }, [variation]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || (variation !== 'ideation1' && variation !== 'ideation2')) return;
    const onScroll = () => {
      const st = el.scrollTop;
      if (st > lastScrollTop.current && st > 30) {
        setIdeation1Visible(false);
      }
      lastScrollTop.current = st;
    };
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  }, [variation]);

  return (
    <div className="dashboard-page" style={{ display: 'flex', width: '100vw', height: '100vh', fontFamily: font, background: '#f6f7f8', overflow: 'hidden' }}>
      <style dangerouslySetInnerHTML={{ __html: resetCSS }} />

      {/* Left Nav */}
      <FANavigation
        logoSlot={<LogoFlowAccount />}
        topItems={topItems}
        midItems={midItems}
        bottomItems={bottomItems}
        activeId="sell"
      />

      {/* Main */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>

        {/* ── Content area (notification + scrollable) ── */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', minWidth: 0, minHeight: 0, overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 12, right: 16, zIndex: 10, cursor: 'pointer' }}>
            <QuestionIcon />
          </div>

          {/* ── Notification Bar ── */}
          {variation === 'control' && <NotifControl />}
          {variation === 'ideation1' && <NotifIdeation1 visible={ideation1Visible} onDismiss={handleDismiss} colorTheme={ideation1Color} lang={ideation1Lang} />}
          {variation === 'ideation2' && <NotifIdeation2 visible={ideation1Visible} onDismiss={handleDismiss} lang={ideation1Lang} colorTheme={ideation2Color} />}

        {showOverlay && (
          <div style={{
            position: 'absolute', inset: 0, zIndex: 5,
            background: 'rgba(0,0,0,0.3)',
            animation: 'overlayFadeIn 0.3s ease-out',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ borderRadius: 16, border: '1px solid #ccd0d9', overflow: 'hidden', width: 427 }}>
              <div style={{ height: 10, background: '#2898cb', borderRadius: '5px 5px 0 0' }} />
              <div style={{
                background: '#fff', borderRadius: '0 0 5px 5px',
                boxShadow: '0px 3px 10px rgba(0,0,0,0.1)',
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                padding: '30px 20px 10px', gap: 30,
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center', width: 377 }}>
                  <p style={{ fontFamily: fontH, fontSize: 20, lineHeight: '30px', color: '#2898cb', margin: 0 }}>
                    {ideation1Lang === 'en' ? 'Are you sure?' : 'คุณแน่ใจหรือไม่?'}
                  </p>
                  <p style={{ fontFamily: font, fontSize: 14, lineHeight: '22.95px', color: '#434a54', margin: 0 }}>
                    {ideation1Lang === 'en'
                      ? 'Your plan expires in 13 days. Renew now to keep full access to all your features and data.'
                      : 'แพคเกจของคุณจะหมดอายุภายใน 13 วัน ต่ออายุตอนนี้เพื่อเข้าถึงฟีเจอร์และข้อมูลทั้งหมด'}
                  </p>
                </div>
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ height: 1, background: '#e6e9ee' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10 }}>
                    <FAButton
                      variant="outline-tertiary"
                      label={ideation1Lang === 'en' ? 'Remind me later' : 'เตือนฉันภายหลัง'}
                      onClick={() => setShowOverlay(false)}
                    />
                    <FAButton
                      variant="primary"
                      label={ideation1Lang === 'en' ? 'Renew Now' : 'ต่ออายุตอนนี้'}
                      onClick={() => setShowOverlay(false)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={scrollRef} style={{ flex: 1, overflow: 'auto', background: '#fff' }}>
          <div style={{ padding: '24px 32px 40px' }}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h1 style={{ fontFamily: fontH, fontSize: 28, fontWeight: 400, color: '#2898cb', margin: 0 }}>
                ภาพรวมบริษัท
              </h1>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginRight: 40 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
                  <span style={{ fontSize: 14, color: '#2898cb' }}>แสดงเพิ่มเติม</span>
                  <ChevronDownBlue />
                </div>
                <div
                  onClick={() => setIdeation1Lang(ideation1Lang === 'en' ? 'th' : 'en')}
                  style={{ display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer' }}
                >
                  <FlagEN />
                  <span style={{ fontSize: 15, color: '#646e7a' }}>{ideation1Lang === 'en' ? 'EN' : 'TH'}</span>
                </div>
                <div style={{
                  display: 'flex', gap: 4, alignItems: 'center', height: 30,
                  padding: '0 8px 0 12px', background: 'rgba(170,178,189,0.15)',
                  borderRadius: 5, cursor: 'pointer',
                }}>
                  <span style={{ fontSize: 14, color: '#000' }}>CRO-ProActive-Test</span>
                  <ChevronDown />
                </div>
                <div style={{ display: 'flex', gap: 5, fontSize: 12 }}>
                  <span style={{ color: '#000' }}>รหัสลูกค้า:</span>
                  <span style={{ color: '#2898cb' }}>N6890385</span>
                </div>
              </div>
            </div>

            {/* อัพเดตล่าสุด */}
            <div style={{ marginTop: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h2 style={{ fontFamily: fontH, fontSize: 22, fontWeight: 400, color: '#2898cb', margin: 0 }}>
                  อัพเดตล่าสุด
                </h2>
                <span style={{ fontSize: 13, color: '#2898cb', cursor: 'pointer' }}>ซ่อน</span>
              </div>

              <div style={{ position: 'relative', marginTop: 8, marginRight: -32 }}>
                <button type="button" onClick={() => carouselRef.current?.scrollBy({ left: 340, behavior: 'smooth' })} style={{
                  position: 'absolute', right: 18, top: 55, zIndex: 2,
                  width: 36, height: 36, borderRadius: '50%',
                  background: '#fff', border: '1px solid #ccd0d9',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                }}>
                  <ChevronRight />
                </button>

                <div ref={carouselRef} className="carousel-scroll" style={{
                  display: 'flex', gap: 24, overflowX: 'auto', overflowY: 'hidden',
                  scrollBehavior: 'smooth', scrollbarWidth: 'none',
                  paddingRight: 32,
                }}>
                  {carouselItems.map((item, i) => (
                    <div key={i} style={{
                      minWidth: 'calc((100% - 80px) / 4.4)',
                      maxWidth: 'calc((100% - 80px) / 4.4)',
                      flexShrink: 0, cursor: 'pointer',
                    }}>
                      <div style={{
                        width: '100%', paddingBottom: '50%',
                        borderRadius: 10, overflow: 'hidden',
                        border: '1px solid #d8e2ea', position: 'relative',
                        background: item.bg,
                      }}>
                        <div style={{
                          position: 'absolute', inset: 0,
                          display: 'flex', alignItems: 'center',
                        }}>
                          <div style={{ width: '38%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            {item.illust}
                          </div>
                          <div style={{ flex: 1, padding: '10px 14px 10px 0' }}>
                            <p style={{
                              fontFamily: fontH, fontSize: 14, fontWeight: 600,
                              color: '#2898cb', margin: 0, lineHeight: '21px',
                              whiteSpace: 'pre-line',
                            }}>
                              {item.title}
                            </p>
                            {item.subtitle && (
                              <p style={{
                                fontFamily: font, fontSize: 12, color: '#434a54',
                                margin: '4px 0 0', lineHeight: '18px', whiteSpace: 'pre-line',
                              }}>
                                {item.subtitle}
                              </p>
                            )}
                          </div>
                        </div>
                        {item.badge && (
                          <div style={{
                            position: 'absolute', top: 8, right: 8,
                            background: '#2898cb', color: '#fff',
                            fontFamily: fontH, fontSize: 13, fontWeight: 500,
                            padding: '2px 12px', borderRadius: 4,
                          }}>
                            {item.badge}
                          </div>
                        )}
                      </div>
                      <p style={{
                        fontFamily: font, fontSize: 15, color: '#000',
                        lineHeight: '22px', margin: '8px 0 0',
                        overflow: 'hidden', textOverflow: 'ellipsis',
                        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                      }}>
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Charts row */}
            <div style={{ display: 'flex', gap: 20, marginTop: 28 }}>

              {/* Left: ยอดขายตามสินค้า */}
              <div style={{
                flex: 1, background: '#fff', border: '1px solid #e8eaef',
                borderRadius: 10, boxShadow: '0px 3px 10px rgba(0,0,0,0.12)',
                padding: '12px 0 24px', display: 'flex', flexDirection: 'column',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 10px 0 15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontFamily: fontH, fontSize: 18, color: '#2898cb' }}>ยอดขายตามสินค้า</span>
                    <ChevronDownBlue />
                    <InfoIcon />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontFamily: font, fontSize: 14, color: '#2898cb', cursor: 'pointer' }}>ดูยอดขายตามโปรเจ็ค</span>
                    <EllipsisBtn />
                  </div>
                </div>
                <div style={{ margin: '10px 0 0' }}><Separator /></div>

                <FilterDate value="3 เดือน" />

                <div style={{ display: 'flex', justifyContent: 'center', padding: '14px 15px 0' }}>
                  <LegendDot color="#2898cb" label="รายได้รวม:" value="34,479.68" />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', padding: '10px 20px 0', gap: 10 }}>
                  <div style={{ flexShrink: 0 }}>
                    <DonutChart />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                    {salesLegend.map((item, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.color, flexShrink: 0 }} />
                        <span style={{ fontFamily: font, fontSize: 15, color: '#000', flex: 1 }}>{item.label}</span>
                        <span style={{ fontFamily: font, fontSize: 15, color: '#2898cb', textAlign: 'right' }}>{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: สรุปยอดเก็บเงิน */}
              <div style={{
                flex: 1, background: '#fff', border: '1px solid #e8eaef',
                borderRadius: 10, boxShadow: '0px 3px 10px rgba(0,0,0,0.12)',
                padding: '12px 0 24px', display: 'flex', flexDirection: 'column',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 10px 0 15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontFamily: fontH, fontSize: 18, color: '#2898cb' }}>สรุปยอดเก็บเงิน</span>
                    <InfoIcon />
                  </div>
                  <EllipsisBtn />
                </div>
                <div style={{ margin: '10px 0 0' }}><Separator /></div>

                <FilterDate value="3 เดือน" />

                <div style={{ display: 'flex', justifyContent: 'center', gap: 20, padding: '14px 15px 0' }}>
                  <LegendDot color="#2898cb" label="เก็บเงินแล้ว:" value="0.00" />
                  <LegendDot color="#b8dff0" label="รายได้รวม:" value="34,479.68" valueColor="#646e7a" />
                </div>

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '14px 15px 0', minHeight: 0 }}>
                  <div style={{ display: 'flex', gap: 7, flex: 1, minHeight: 200 }}>
                    <div style={{
                      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                      fontFamily: font, fontSize: 10, color: '#485465', width: 42, textAlign: 'right',
                    }}>
                      {barYLabels.map((v, i) => <span key={i}>{v}</span>)}
                    </div>
                    <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 4, position: 'relative' }}>
                      {barYLabels.map((_, i) => (
                        <div key={i} style={{
                          position: 'absolute', left: 0, right: 0,
                          top: `${(i / (barYLabels.length - 1)) * 100}%`,
                          height: 1, background: '#e6e9ee',
                        }} />
                      ))}
                      {barData.map((b, i) => (
                        <div key={i} style={{
                          flex: 1, display: 'flex', justifyContent: 'center',
                          alignItems: 'flex-end', height: '100%', position: 'relative', zIndex: 1,
                        }}>
                          <div style={{
                            width: '55%', maxWidth: 20,
                            height: `${(b.v / barMax) * 100}%`,
                            background: 'linear-gradient(180deg, #b8dff0 0%, #2898cb 100%)',
                            borderRadius: '2px 2px 0 0',
                            minHeight: b.v > 0 ? 2 : 0,
                          }} />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{
                    display: 'flex', gap: 4, paddingLeft: 49, marginTop: 8,
                    fontFamily: font, fontSize: 9, color: '#646e7a',
                  }}>
                    {barXLabels.map((m, i) => (
                      <div key={i} style={{
                        flex: 1, textAlign: 'center', whiteSpace: 'nowrap',
                        transform: 'rotate(-50deg)', transformOrigin: 'top center',
                      }}>
                        {m}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
        </div>{/* end content area */}

        {/* ── Variation Switcher ── */}
        <div style={{
          background: '#1a1a2e', padding: '8px 32px',
          display: 'flex', alignItems: 'center', gap: 12,
          fontFamily: fontH, fontSize: 13,
          flexShrink: 0,
        }}>
          <span style={{ color: '#888', marginRight: 8 }}>CROP-141 Wireframe:</span>
          {([
            { key: 'control' as const, label: 'Control (A) — Current' },
            { key: 'ideation1' as const, label: 'Ideation 1 — Colored Bar' },
            { key: 'ideation2' as const, label: 'Ideation 2 — White Bar' },
          ]).map((v) => (
            <button
              key={v.key}
              onClick={() => setVariation(v.key)}
              style={{
                fontFamily: fontH, fontSize: 12, cursor: 'pointer',
                padding: '4px 12px', borderRadius: 4, border: 'none',
                background: variation === v.key ? '#f5a623' : '#333',
                color: variation === v.key ? '#000' : '#aaa',
                fontWeight: variation === v.key ? 600 : 400,
              }}
            >
              {v.label}
            </button>
          ))}
          {variation === 'ideation1' && (
            <>
              <span style={{ color: '#555', marginLeft: 16, fontSize: 11 }}>Style:</span>
              {([
                { key: 'golden' as Ideation1Theme, label: 'Golden', activeBg: '#f5a623' },
                { key: 'blue' as Ideation1Theme, label: 'Blue', activeBg: '#4fc0e8' },
                { key: 'goldenBell' as Ideation1Theme, label: 'Golden + Bell', activeBg: '#f5a623' },
                { key: 'blueBell' as Ideation1Theme, label: 'Blue + Bell', activeBg: '#4fc0e8' },
              ]).map((c) => (
                <button
                  key={c.key}
                  onClick={() => { setIdeation1Color(c.key); setIdeation1Visible(false); setTimeout(() => setIdeation1Visible(true), 100); }}
                  style={{
                    fontFamily: fontH, fontSize: 11, cursor: 'pointer',
                    padding: '3px 10px', borderRadius: 4, border: 'none',
                    background: ideation1Color === c.key ? c.activeBg : '#333',
                    color: ideation1Color === c.key ? '#000' : '#aaa',
                    fontWeight: ideation1Color === c.key ? 600 : 400,
                  }}
                >
                  {c.label}
                </button>
              ))}
            </>
          )}
          {variation === 'ideation2' && (
            <>
              <span style={{ color: '#555', marginLeft: 16, fontSize: 11 }}>Style:</span>
              {([
                { key: 'blue' as Ideation2Theme, label: 'Blue', activeBg: '#4fc0e8' },
                { key: 'orange' as Ideation2Theme, label: 'Orange', activeBg: '#ffb700' },
              ]).map((c) => (
                <button
                  key={c.key}
                  onClick={() => { setIdeation2Color(c.key); setIdeation1Visible(false); setTimeout(() => setIdeation1Visible(true), 100); }}
                  style={{
                    fontFamily: fontH, fontSize: 11, cursor: 'pointer',
                    padding: '3px 10px', borderRadius: 4, border: 'none',
                    background: ideation2Color === c.key ? c.activeBg : '#333',
                    color: ideation2Color === c.key ? '#000' : '#aaa',
                    fontWeight: ideation2Color === c.key ? 600 : 400,
                  }}
                >
                  {c.label}
                </button>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
