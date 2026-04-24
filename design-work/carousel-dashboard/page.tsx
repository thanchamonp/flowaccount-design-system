'use client';

import { useRef, useState } from 'react';
import { FANavigation } from '@/src/components/FANavigation';
import {
  LogoFlowAccount,
  topItems,
  midItems,
  bottomItems,
} from '@/src/components/FANavigationIcons';

const resetCSS = `
  .dashboard-page svg {
    display: inline !important;
    box-sizing: content-box !important;
  }
  .carousel-scroll::-webkit-scrollbar { display: none; }
`;

const font = "'CS ChatThaiUI', Sarabun, sans-serif";
const fontH = "'Prompt', sans-serif";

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

const carouselItems = [
  { text: 'เปลี่ยนสีเอกสารในแบบคุณพร้อมใช้งานได้ทุกเอกสาร' },
  { text: 'ฟังก์ชั่นเอกสาร' },
  { text: 'เปลี่ยนสีเอกสารในแบบคุณพร้อมใช้งานได้ทุกเอกสาร' },
  { text: 'เปลี่ยนสีเอกสารในแบบคุณพร้อมใช้งานได้ทุกเอกสาร' },
  { text: 'เปลี่ยนสีเอกสารในแบบคุณพร้อมใช้งานได้ทุกเอกสาร' },
  { text: 'เปลี่ยนสีเอกสารในแบบคุณพร้อมใช้งานได้ทุกเอกสาร' },
  { text: 'เปลี่ยนสีเอกสารในแบบคุณพร้อมใช้งานได้ทุกเอกสาร' },
  { text: 'เปลี่ยนสีเอกสารในแบบคุณพร้อมใช้งานได้ทุกเอกสาร' },
  { text: 'เปลี่ยนสีเอกสารในแบบคุณพร้อมใช้งานได้ทุกเอกสาร' },
  { text: 'เปลี่ยนสีเอกสารในแบบคุณพร้อมใช้งานได้ทุกเอกสาร' },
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

// ─── Page ──────────────────────────────────────────────────

export default function DashboardPage() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [showCarousel, setShowCarousel] = useState(true);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div className="dashboard-page" style={{ display: 'flex', height: '100vh', fontFamily: font, background: '#f6f7f8' }}>
      <style dangerouslySetInnerHTML={{ __html: resetCSS }} />

      <FANavigation
        logoSlot={<LogoFlowAccount />}
        topItems={topItems}
        midItems={midItems}
        bottomItems={bottomItems}
        activeId="sell"
      />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, position: 'relative' }}>
        <div style={{ position: 'absolute', top: 12, right: 16, zIndex: 10, cursor: 'pointer' }}>
          <QuestionIcon />
        </div>

        <div style={{ flex: 1, overflow: 'auto', background: '#fff' }}>
          <div style={{ padding: 'clamp(16px, 2.5vw, 32px)', paddingBottom: 40 }}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h1 style={{ fontFamily: fontH, fontSize: 28, fontWeight: 400, color: '#2898cb', margin: 0 }}>
                ภาพรวมบริษัท
              </h1>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginRight: 40 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <FlagEN />
                  <span style={{ fontSize: 15, color: '#646e7a' }}>EN</span>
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
                <span
                  onClick={() => setShowCarousel(!showCarousel)}
                  style={{ fontSize: 13, color: '#2898cb', cursor: 'pointer' }}
                >
                  {showCarousel ? 'ซ่อน' : 'แสดงเพิ่มเติม'}
                </span>
              </div>

              <div style={{ height: 1, background: '#e6e9ee', marginTop: 9 }} />

              {showCarousel && (
                <div style={{ position: 'relative', marginTop: 12 }}>
                  <button type="button" onClick={() => {
                    const el = carouselRef.current;
                    if (el) el.scrollBy({ left: el.clientWidth * 0.7, behavior: 'smooth' });
                  }} style={{
                    position: 'absolute', right: 8, top: 40, zIndex: 2,
                    width: 36, height: 36, borderRadius: '50%',
                    background: '#fff', border: '1px solid #ccd0d9',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer',
                  }}>
                    <ChevronRight />
                  </button>

                  <div ref={carouselRef} className="carousel-scroll" style={{
                    display: 'flex', gap: 20, overflowX: 'auto', overflowY: 'hidden',
                    scrollBehavior: 'smooth', scrollbarWidth: 'none',
                    paddingBottom: 12,
                  }}>
                    {carouselItems.map((item, i) => {
                      const isHovered = hoveredIdx === i;
                      return (
                        <div
                          key={i}
                          onMouseEnter={() => setHoveredIdx(i)}
                          onMouseLeave={() => setHoveredIdx(null)}
                          style={{ width: 240, flexShrink: 0, cursor: 'pointer' }}
                        >
                          <div style={{
                            width: '100%', aspectRatio: '558 / 312', borderRadius: 8, overflow: 'hidden',
                            position: 'relative', background: '#dce3ea',
                            transform: isHovered ? 'translateY(-2px)' : 'none',
                            transition: 'transform 0.18s',
                          }}>
                            {i === 0 && (
                              <img src="/bankrecon-card.png" alt="Bank reconciliation"
                                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                            )}
                            {i === 1 && (
                              <img src="/negativestock-card.png" alt="Negative stock settings"
                                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                            )}
                            {i === 2 && (
                              <img src="/mobilepos-card.png" alt="Mobile POS"
                                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                            )}
                            {i === 3 && (
                              <img src="/autoimport-card.png" alt="Auto import sales"
                                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                            )}
                            {i === 4 && (
                              <img src="/flowpayroll-card-v2.png" alt="FlowPayroll"
                                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                            )}
                            {i === 5 && (
                              <img src="/autokey-card-v2.png" alt="AutoKey"
                                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                            )}
                          </div>
                          <p style={{
                            fontFamily: font, fontSize: 13, color: '#434a54',
                            lineHeight: '19px', margin: '10px 0 0', padding: 0,
                            overflow: 'hidden', textOverflow: 'ellipsis',
                            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                          }}>
                            {item.text}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Charts row */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, marginTop: 28 }}>

              {/* Left: ยอดขายตามสินค้า */}
              <div style={{
                flex: '1 1 380px', minWidth: 0, background: '#fff', border: '1px solid #e8eaef',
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
                flex: '1 1 380px', minWidth: 0, background: '#fff', border: '1px solid #e8eaef',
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
      </div>
    </div>
  );
}
