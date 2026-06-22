'use client';

import { useEffect, useState } from 'react';
import { FANavigation } from '../../../src/components/FANavigation';
import {
  LogoFlowAccount,
  topItems,
  midItems,
  bottomItems,
} from '../../../src/components/FANavigationIcons';

const font = 'Sarabun, sans-serif';
const fontH = 'Prompt, sans-serif';

// ─── Icons ─────────────────────────────────────────────────

const DocIcon = () => (
  <svg width={16} height={18} viewBox="0 0 16 18" fill="none">
    <rect x="1" y="1" width="11" height="14" rx="1.5" fill="#e8f4fb" stroke="#2898cb" strokeWidth={1}/>
    <path d="M4 5h6M4 8h6M4 11h4" stroke="#2898cb" strokeWidth={0.8} strokeLinecap="round"/>
    <rect x="5" y="3" width="10" height="14" rx="1.5" fill="#d4ebf7" stroke="#2898cb" strokeWidth={1}/>
    <path d="M7 7h6M7 10h6M7 13h4" stroke="#2898cb" strokeWidth={0.8} strokeLinecap="round"/>
  </svg>
);

const PencilIcon = () => (
  <svg width={14} height={14} viewBox="0 0 14 14" fill="none">
    <path d="M9.5 2.5l2 2-7 7H2.5v-2l7-7z" stroke="#aab2bd" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const HistoryIcon = () => (
  <svg width={14} height={14} viewBox="0 0 14 14" fill="none">
    <circle cx="7" cy="7" r="5.5" stroke="#aab2bd" strokeWidth={1}/>
    <path d="M7 4.5V7l2 1.5" stroke="#aab2bd" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronDownGray = () => (
  <svg width={10} height={10} viewBox="0 0 10 10" fill="none">
    <path d="M2.5 3.75l2.5 2.5 2.5-2.5" stroke="#646e7a" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronDownWhite = () => (
  <svg width={10} height={10} viewBox="0 0 10 10" fill="none">
    <path d="M2.5 3.75l2.5 2.5 2.5-2.5" stroke="#fff" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ShareIcon = () => (
  <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
    <circle cx="15" cy="4.5" r="2" stroke="#434a54" strokeWidth={1.2}/>
    <circle cx="4.5" cy="10" r="2" stroke="#434a54" strokeWidth={1.2}/>
    <circle cx="15" cy="15.5" r="2" stroke="#434a54" strokeWidth={1.2}/>
    <path d="M6.4 9L13 5.5M6.4 11L13 14.5" stroke="#434a54" strokeWidth={1.2} strokeLinecap="round"/>
  </svg>
);

const PrintIcon = () => (
  <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
    <rect x="5" y="2" width="10" height="6" rx="1" stroke="#434a54" strokeWidth={1.2}/>
    <rect x="6" y="12" width="8" height="6" rx="1" stroke="#434a54" strokeWidth={1.2}/>
    <path d="M3 8h14v6a1 1 0 01-1 1H4a1 1 0 01-1-1V8z" fill="none" stroke="#434a54" strokeWidth={1.2}/>
    <circle cx="14.5" cy="11" r="0.8" fill="#434a54"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
    <path d="M10 3v10M7 10l3 3 3-3" stroke="#434a54" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 15h14" stroke="#434a54" strokeWidth={1.2} strokeLinecap="round"/>
  </svg>
);

const MoreIcon = () => (
  <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
    <circle cx="5" cy="10" r="1.3" fill="#434a54"/>
    <circle cx="10" cy="10" r="1.3" fill="#434a54"/>
    <circle cx="15" cy="10" r="1.3" fill="#434a54"/>
  </svg>
);

const FlagTH = () => (
  <svg width={22} height={15} viewBox="0 0 22 15" fill="none">
    <rect width="22" height="15" rx="2" fill="#A51931"/>
    <rect y="4" width="22" height="7" fill="#F5F5F5"/>
    <rect y="5.75" width="22" height="3.5" fill="#2D2A4A"/>
  </svg>
);

const QuestionIcon = () => (
  <svg width={22} height={22} viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="10" fill="#2898cb"/>
    <text x="11" y="16" textAnchor="middle" fontSize="13" fill="white" fontFamily="sans-serif" fontWeight="700">?</text>
  </svg>
);

const InfoCircle = () => (
  <svg width={14} height={14} viewBox="0 0 14 14" fill="none" style={{ display: 'inline', verticalAlign: 'middle' }}>
    <circle cx="7" cy="7" r="6" stroke="#aab2bd" strokeWidth={1}/>
    <path d="M7 6v4" stroke="#aab2bd" strokeWidth={1} strokeLinecap="round"/>
    <circle cx="7" cy="4.5" r="0.7" fill="#aab2bd"/>
  </svg>
);

// ─── Reusable form elements ─────────────────────────────

const SelectBox = ({ value, faded = false, width }: { value: string; faded?: boolean; width?: number | string }) => (
  <div style={{
    height: 28, border: '1px solid #ccd0d9', borderRadius: 5,
    background: '#fff', display: 'flex', alignItems: 'center',
    padding: '0 8px', cursor: 'pointer',
    width: width || '100%',
    fontFamily: font, fontSize: 13,
    color: faded ? '#aab2bd' : '#434a54',
    gap: 4, flexShrink: 0,
  }}>
    <span style={{ flex: 1 }}>{value}</span>
    <ChevronDownGray />
  </div>
);

const InputBox = ({ value, placeholder, width }: { value?: string; placeholder?: string; width?: number | string }) => (
  <div style={{
    height: 28, border: '1px solid #ccd0d9', borderRadius: 5,
    background: '#fff', display: 'flex', alignItems: 'center',
    padding: '0 8px',
    width: width || '100%',
    fontFamily: font, fontSize: 13,
    color: value ? '#434a54' : '#aab2bd',
    flexShrink: 0,
  }}>
    {value || placeholder || ''}
  </div>
);

const FieldRow = ({
  label, children, hasInfo = false,
}: {
  label: string; children: React.ReactNode; hasInfo?: boolean;
}) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 0, minHeight: 30, marginBottom: 4 }}>
    <div style={{
      width: 116, flexShrink: 0, textAlign: 'right', paddingRight: 8,
      fontFamily: font, fontSize: 13, color: '#434a54',
    }}>
      {label}{hasInfo && <> <InfoCircle /></>}:
    </div>
    <div style={{ flex: 1 }}>{children}</div>
  </div>
);

// ─── Table ─────────────────────────────────────────────

const TableHeader = () => (
  <div style={{ display: 'flex', background: '#5dade2' }}>
    {[
      { label: 'No.', w: 48, align: 'left' as const },
      { label: 'Name /Description', flex: 1, align: 'left' as const },
      { label: 'Quantity', w: 100, align: 'right' as const },
      { label: 'Unit', w: 72, align: 'center' as const },
      { label: 'Unit Price', w: 100, align: 'right' as const },
      { label: 'Total', w: 90, align: 'right' as const },
    ].map((col, i) => (
      <div
        key={col.label}
        style={{
          width: col.w, flex: col.flex,
          padding: '7px 10px',
          fontFamily: font, fontSize: 13, color: '#fff',
          textAlign: col.align,
          borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.15)' : undefined,
          flexShrink: col.flex ? undefined : 0,
        }}
      >
        {col.label}
      </div>
    ))}
  </div>
);

const TableRow = ({ no }: { no: number }) => (
  <div style={{ display: 'flex', borderBottom: '1px solid #e6e9ee', minHeight: 34 }}>
    <div style={{ width: 48, flexShrink: 0, padding: '0 10px', display: 'flex', alignItems: 'center', fontFamily: font, fontSize: 13, color: '#434a54' }}>
      {no}
    </div>
    <div style={{ flex: 1, borderLeft: '1px solid #e6e9ee', padding: '4px 10px' }} />
    <div style={{ width: 100, flexShrink: 0, borderLeft: '1px solid #e6e9ee', padding: '4px 10px' }} />
    <div style={{ width: 72, flexShrink: 0, borderLeft: '1px solid #e6e9ee', padding: '4px 10px' }} />
    <div style={{ width: 100, flexShrink: 0, borderLeft: '1px solid #e6e9ee', padding: '4px 10px' }} />
    <div style={{ width: 90, flexShrink: 0, borderLeft: '1px solid #e6e9ee', padding: '0 10px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', fontFamily: font, fontSize: 13, color: '#434a54' }}>
      0.00
    </div>
  </div>
);

// ─── Page ──────────────────────────────────────────────

// ─── Star SVG ──────────────────────────────────────────
const STAR_PTS = '20,2 24.1,13.3 37.1,13.4 26.7,21.2 30.6,33.6 20,26 9.4,33.6 13.3,21.2 2.9,13.4 15.9,13.3';

const StarIcon = ({ filled }: { filled: boolean }) => (
  <svg viewBox="0 0 40 38" width={40} height={38} fill="none">
    <polygon
      points={STAR_PTS}
      stroke="#f4c742"
      strokeWidth={1.5}
      strokeLinejoin="round"
      fill={filled ? '#f4c742' : 'none'}
    />
  </svg>
);

// ─── Save Modal ─────────────────────────────────────────
const SaveModal = ({ onClose }: { onClose: () => void }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');

  const handleSend = () => {
    onClose();
    setRating(0);
    setHover(0);
    setComment('');
  };

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(0,0,0,0.45)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <div style={{
        width: 402, background: '#fff',
        border: '1px solid #d0d4dd', borderRadius: 16,
        boxShadow: '0 5px 15px rgba(0,0,0,0.15)',
        padding: 40, position: 'relative',
        overflow: 'hidden', display: 'flex',
        flexDirection: 'column', gap: 10, alignItems: 'center',
      }}>
        {/* X close button */}
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: 14, right: 14, width: 28, height: 28, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2, borderRadius: 4, color: '#aab2bd' }}
        >
          <svg width={14} height={14} viewBox="0 0 14 14" fill="none">
            <path d="M1.5 1.5l11 11M12.5 1.5l-11 11" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"/>
          </svg>
        </button>
        {/* Wave decoration */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://www.figma.com/api/mcp/asset/89cdf3f2-4d1b-430a-9249-b0eb9142ade5"
          alt=""
          style={{ position: 'absolute', top: -1, left: -1, width: 404, height: 108, pointerEvents: 'none', zIndex: 0 }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, width: '100%', position: 'relative', zIndex: 1 }}>
          {/* Heading + stars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32, alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center', width: '100%' }}>
              <div style={{ fontFamily: fontH, fontSize: 22, fontWeight: 600, color: '#1a84b5', lineHeight: '1.25', textAlign: 'center', whiteSpace: 'nowrap' }}>
                How was your experience?
              </div>
              <div style={{ fontFamily: font, fontSize: 12, color: '#485567', lineHeight: '23px', textAlign: 'center' }}>
                This will help us to improve our product
              </div>
            </div>
            <div style={{ display: 'flex', gap: 13, justifyContent: 'center', alignItems: 'center' }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setRating(n)}
                  onMouseEnter={() => setHover(n)}
                  onMouseLeave={() => setHover(0)}
                  style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' }}
                >
                  <StarIcon filled={(hover || rating) >= n} />
                </button>
              ))}
            </div>
          </div>

          {/* Comment + Send */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center', width: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
              <div style={{ fontFamily: font, fontSize: 14, color: '#485567', lineHeight: '23px' }}>
                Do you have any comments or suggestions?
              </div>
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="(optional)"
                style={{
                  width: '100%', height: 40,
                  border: '1px solid #d0d4dd', borderRadius: 5,
                  padding: '0 10px', fontFamily: font,
                  fontSize: 14, color: '#2e3642',
                  outline: 'none', background: '#fff',
                }}
              />
            </div>
            <button
              onClick={handleSend}
              style={{
                height: 40, width: 160, padding: '0 15px',
                background: '#88c426', border: '1px solid #74ac18',
                borderRadius: 5, fontFamily: font,
                fontSize: 16, color: '#fff',
                cursor: 'pointer', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
              }}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Page ──────────────────────────────────────────────

// ─── PO List page ─────────────────────────────────────

const rows = [
  { date: '20-05-2026', docNo: 'PO202605200002', dot: 'orange', supplier: 'Transfer Plusnbang & Heating', due: '20-05-2026', total: '0.00', currency: '', status: 'Awaiting', link: false },
  { date: '20-05-2026', docNo: 'PO202605200001', dot: 'orange', supplier: 'tt', due: '20-05-2026', total: '0.00', currency: '', status: 'Awaiting', link: false },
  { date: '11-02-2026', docNo: 'PO202602110001', dot: 'blue',   supplier: 'Transfer Plusnbang & Heating', due: '11-02-2026', total: '2,495.24', currency: '', status: 'Issued', link: true },
  { date: '05-02-2026', docNo: 'PO202602050001', dot: '',       supplier: 'Transfer Plusnbang & Heating', due: '05-02-2026', total: '0.00', currency: 'AED', status: 'Awaiting', link: false },
];

const POListPage = ({ onModalShow }: { onModalShow: () => void }) => {
  useEffect(() => {
    onModalShow();
    return () => {};
  }, [onModalShow]);

  const thStyle = { fontFamily: font, fontSize: 13, color: '#fff', whiteSpace: 'nowrap' as const };
  const tdStyle = { fontFamily: font, fontSize: 13, color: '#434a54', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const };

  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', fontFamily: font, background: '#f6f7f8', overflow: 'hidden' }}>
      <FANavigation logoSlot={<LogoFlowAccount />} topItems={topItems} midItems={midItems} bottomItems={bottomItems} activeId="buy" />

      {/* Sidebar */}
      <div style={{ width: 225, flexShrink: 0, background: '#f6f7fb', display: 'flex', flexDirection: 'column', position: 'relative', overflowY: 'auto' }}>
        <div style={{ position: 'absolute', right: -12, top: 38, width: 24, height: 24, background: '#fff', border: '1px solid #e6e9ee', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <svg width={10} height={10} viewBox="0 0 10 10" fill="none"><path d="M6.5 2L3.5 5l3 3" stroke="#646e7a" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <div style={{ fontFamily: fontH, fontSize: 24, fontWeight: 400, color: '#646e7a', padding: '36px 20px 0', lineHeight: '1.2', flexShrink: 0 }}>Buy</div>
        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column' }}>
          {[
            { label: 'Purchase Order', active: true },
            { label: 'Receiving Inventory', active: false },
          ].map((item) => (
            <div key={item.label} style={{ height: 40, display: 'flex', alignItems: 'center', padding: '0 20px', gap: 10, fontFamily: font, fontSize: 15, color: item.active ? '#000' : '#646e7a', background: item.active ? '#edeff5' : 'transparent', cursor: 'pointer', whiteSpace: 'nowrap' }}>
              {item.label}
            </div>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ padding: '10px 0 8px', borderTop: '1px solid #e6e9ee', flexShrink: 0 }}>
          <div style={{ height: 40, display: 'flex', alignItems: 'center', padding: '0 20px', gap: 8, fontFamily: font, fontSize: 14, color: '#2898cb', cursor: 'pointer' }}>Find accounting firm</div>
          <div style={{ padding: '2px 20px', fontFamily: font, fontSize: 12, color: '#434a54', display: 'flex', gap: 4 }}>Customer ID: <span style={{ color: '#2898cb' }}>N6890385</span></div>
          <div style={{ fontFamily: font, fontSize: 11, color: '#aab2bd', textAlign: 'center', padding: '4px 20px' }}>FlowAccount © 2026</div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, minWidth: 0, background: '#fff', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
        {/* Top actions */}
        <div style={{ position: 'absolute', top: 14, right: 16, display: 'flex', alignItems: 'center', gap: 8, zIndex: 5 }}>
          <button style={{ height: 32, padding: '0 16px', background: '#39b54a', border: '1px solid #2fa33a', borderRadius: 5, fontFamily: font, fontSize: 13, color: '#fff', cursor: 'pointer' }}>Create New</button>
          <svg width={22} height={22} viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="10" fill="#2898cb"/><text x="11" y="16" textAnchor="middle" fontSize="13" fill="white" fontFamily="sans-serif" fontWeight="700">?</text></svg>
        </div>

        {/* Header */}
        <div style={{ padding: '20px 24px 0', flexShrink: 0 }}>
          <div style={{ fontFamily: fontH, fontSize: 24, fontWeight: 400, color: '#2898cb', lineHeight: '36px' }}>Purchase Order</div>
          <div style={{ fontFamily: font, fontSize: 13, color: '#646e7a', display: 'flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
            Purchase Order <span style={{ color: '#aab2bd' }}>›</span> Show All
          </div>
        </div>

        {/* Filter */}
        <div style={{ padding: '10px 24px 0', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <button style={{ height: 28, padding: '0 14px', borderRadius: 30, border: '1px solid #ccd0d9', background: '#f3fbfe', fontFamily: font, fontSize: 13, color: '#2898cb', cursor: 'pointer' }}>Show All</button>
        </div>

        {/* Table */}
        <div style={{ margin: '10px 24px 0', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', border: '1px solid #e6e9ee', borderRadius: 5, overflow: 'hidden' }}>
          {/* Head */}
          <div style={{ height: 30, background: '#2898cb', display: 'flex', alignItems: 'center', padding: '0 8px', flexShrink: 0 }}>
            {[['24px',''], ['88px','Doc Date'], ['168px','Doc No.'], ['1','Supplier/Project'], ['88px','Due Date'], ['90px','Grand Total'], ['130px','Status']].map(([w, label], i) => (
              <div key={i} style={{ ...(w === '1' ? { flex: 1 } : { width: w }), flexShrink: w === '1' ? undefined : 0, ...thStyle }}>{label}</div>
            ))}
          </div>
          {/* Rows */}
          <div style={{ overflowY: 'auto' }}>
            {rows.map((r, i) => (
              <div key={i} style={{ height: 50, display: 'flex', alignItems: 'center', padding: '0 8px', borderBottom: i < rows.length - 1 ? '1px solid #e6e9ee' : 'none', cursor: 'pointer' }}>
                <div style={{ width: 24, flexShrink: 0 }}><input type="checkbox" style={{ width: 14, height: 14 }} /></div>
                <div style={{ width: 88, flexShrink: 0, ...tdStyle }}>{r.date}</div>
                <div style={{ width: 168, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 5, ...tdStyle }}>
                  {r.dot && <div style={{ width: 8, height: 8, borderRadius: '50%', background: r.dot === 'orange' ? '#fea000' : '#2898cb', flexShrink: 0 }} />}
                  {r.docNo}
                </div>
                <div style={{ flex: 1, minWidth: 0, ...tdStyle }}>{r.supplier}</div>
                <div style={{ width: 88, flexShrink: 0, ...tdStyle }}>{r.due}</div>
                <div style={{ width: 90, flexShrink: 0, textAlign: 'right' as const, ...tdStyle }}>{r.total}{r.currency && <span style={{ color: '#aab2bd', marginLeft: 4, fontSize: 11 }}>{r.currency}</span>}</div>
                <div style={{ width: 130, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ height: 24, padding: '0 8px', border: `1px solid ${r.status === 'Issued' ? '#2898cb' : '#ccd0d9'}`, borderRadius: 5, background: '#fff', fontFamily: font, fontSize: 12, color: r.status === 'Issued' ? '#2898cb' : '#434a54', display: 'inline-flex', alignItems: 'center', gap: 3, cursor: 'pointer', whiteSpace: 'nowrap' as const }}>
                    {r.status} <ChevronDownGray />
                  </span>
                  <span style={{ width: 24, height: 24, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #ccd0d9', borderRadius: 4, background: '#fff', cursor: 'pointer', flexShrink: 0 }}>
                    <svg width={12} height={4} viewBox="0 0 12 4" fill="none"><circle cx="2" cy="2" r="1.3" fill="#646e7a"/><circle cx="6" cy="2" r="1.3" fill="#646e7a"/><circle cx="10" cy="2" r="1.3" fill="#646e7a"/></svg>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: '8px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #e6e9ee', flexShrink: 0, fontFamily: font, fontSize: 13, color: '#434a54' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            Rows per page
            <select style={{ height: 24, border: '1px solid #ccd0d9', borderRadius: 4, padding: '0 6px', fontFamily: font, fontSize: 13 }}><option>20</option><option>50</option></select>
          </div>
          <div style={{ color: '#2898cb', cursor: 'pointer' }}>Show total</div>
        </div>
      </div>
    </div>
  );
};

// ─── Main page ─────────────────────────────────────────

export default function CROP132Page() {
  const [variation, setVariation] = useState<'control'>('control');
  const [view, setView] = useState<'create' | 'list'>('create');
  const [showModal, setShowModal] = useState(false);

  const handleClose = () => setView('list');

  return (
    <>
    {showModal && <SaveModal onClose={() => setShowModal(false)} />}
    {view === 'list' && <POListPage onModalShow={() => setShowModal(true)} />}
  {view === 'create' && (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', fontFamily: font, background: '#f6f7f8', overflow: 'hidden' }}>
      <FANavigation
        logoSlot={<LogoFlowAccount />}
        topItems={topItems}
        midItems={midItems}
        bottomItems={bottomItems}
        activeId="buy"
      />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>

        {/* Scrollable content */}
        <div style={{ flex: 1, overflow: 'auto', background: '#fff' }}>

          {/* ── Title bar ── */}
          <div style={{
            padding: '10px 16px 10px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            borderBottom: '1px solid #e6e9ee',
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <DocIcon />
                <span style={{ fontFamily: font, fontSize: 13, color: '#434a54' }}>Create Purchase Order</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                <span style={{ fontFamily: fontH, fontSize: 18, color: '#2898cb', fontWeight: 500 }}>
                  PO202605200003
                </span>
                <PencilIcon />
                <HistoryIcon />
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button onClick={handleClose} style={{
                height: 32, padding: '0 18px', borderRadius: 5,
                border: '1px solid #ccd0d9', background: '#fff',
                fontFamily: font, fontSize: 13, color: '#434a54', cursor: 'pointer',
              }}>
                Close
              </button>
              {/* Save button with dropdown arrow */}
              <div style={{ display: 'flex', borderRadius: 5, overflow: 'hidden', border: '1px solid #2fa33a' }}>
                <button
                  onClick={() => {}}
                  style={{
                  height: 32, padding: '0 16px', border: 'none',
                  background: '#39b54a', fontFamily: font, fontSize: 13,
                  color: '#fff', cursor: 'pointer',
                }}>
                  Save
                </button>
                <div style={{ width: 1, background: 'rgba(255,255,255,0.3)', alignSelf: 'stretch' }} />
                <button style={{
                  width: 26, height: 32, border: 'none',
                  background: '#39b54a',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                }}>
                  <ChevronDownWhite />
                </button>
              </div>
              <QuestionIcon />
            </div>
          </div>

          {/* ── Form body ── */}
          <div style={{ display: 'flex', gap: 48, padding: '20px 24px 16px' }}>

            {/* Left: Supplier info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ marginBottom: 10 }}>
                <div style={{ fontFamily: font, fontSize: 13, color: '#434a54', marginBottom: 4 }}>Supplier Name</div>
                <SelectBox value="Select Supplier or type to create" faded />
              </div>
              <div>
                <div style={{ fontFamily: font, fontSize: 13, color: '#434a54', marginBottom: 4 }}>Address</div>
                <div style={{ border: '1px solid #ccd0d9', borderRadius: 5, overflow: 'hidden', background: '#fff' }}>
                  <div style={{ minHeight: 58, padding: '8px 10px', fontFamily: font, fontSize: 13, color: '#aab2bd' }}>
                    Address
                  </div>
                  <div style={{ borderTop: '1px solid #e6e9ee', padding: '5px 10px', fontFamily: font, fontSize: 13, color: '#aab2bd' }}>
                    Zip Code
                  </div>
                  <div style={{ borderTop: '1px solid #e6e9ee', padding: '5px 10px', fontFamily: font, fontSize: 13, color: '#aab2bd' }}>
                    Tax ID
                  </div>
                  <div style={{ borderTop: '1px solid #e6e9ee', padding: '5px 10px', fontFamily: font, fontSize: 13, color: '#aab2bd' }}>
                    Branch/Branch Number
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Grand Total + dates */}
            <div style={{ width: 320, flexShrink: 0 }}>
              {/* Action icon row */}
              <div style={{ display: 'flex', gap: 18, justifyContent: 'flex-end', marginBottom: 14 }}>
                {[
                  { icon: <ShareIcon />, label: 'Share' },
                  { icon: <PrintIcon />, label: 'Print Preview' },
                  { icon: <DownloadIcon />, label: 'Download' },
                  { icon: <MoreIcon />, label: 'More' },
                ].map((a) => (
                  <div key={a.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, cursor: 'pointer' }}>
                    {a.icon}
                    <span style={{ fontFamily: font, fontSize: 11, color: '#646e7a' }}>{a.label}</span>
                  </div>
                ))}
              </div>

              {/* Grand Total */}
              <div style={{ marginBottom: 14, textAlign: 'right' }}>
                <div style={{ fontFamily: font, fontSize: 13, color: '#434a54' }}>Grand Total</div>
                <div style={{ fontFamily: fontH, fontSize: 28, color: '#2898cb', lineHeight: '1.2', fontWeight: 400 }}>0.00</div>
              </div>

              {/* Date fields */}
              <div>
                <FieldRow label="Date">
                  <SelectBox value="20-05-2026" />
                </FieldRow>
                <FieldRow label="Credit (Days)">
                  <InputBox value="0" />
                </FieldRow>
                <FieldRow label="Due Date">
                  <SelectBox value="20-05-2026" />
                </FieldRow>
                <FieldRow label="Purchaser Na.">
                  <SelectBox value="Booth QE" />
                </FieldRow>
                <FieldRow label="Currency" hasInfo>
                  <div style={{
                    height: 28, border: '1px solid #ccd0d9', borderRadius: 5,
                    background: '#fff', display: 'flex', alignItems: 'center',
                    padding: '0 8px', cursor: 'pointer', gap: 6,
                    fontFamily: font, fontSize: 13, color: '#434a54',
                  }}>
                    <FlagTH />
                    <span style={{ flex: 1 }}>THB - Thai</span>
                    <ChevronDownGray />
                  </div>
                </FieldRow>
              </div>
            </div>
          </div>

          {/* ── Second row: Project / Ref / Price ── */}
          <div style={{ padding: '0 24px', display: 'flex', alignItems: 'center', gap: 20, marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontFamily: font, fontSize: 13, color: '#434a54', whiteSpace: 'nowrap' }}>Project:</span>
              <SelectBox value="" width={180} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontFamily: font, fontSize: 13, color: '#434a54', whiteSpace: 'nowrap' }}>Ref:</span>
              <InputBox width={140} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 'auto' }}>
              <span style={{ fontFamily: font, fontSize: 13, color: '#434a54', whiteSpace: 'nowrap' }}>Price:</span>
              <SelectBox value="VAT Exclusive" width={150} />
            </div>
          </div>

          {/* ── Third row: Detail / Warehouse ── */}
          <div style={{ padding: '0 24px', display: 'flex', alignItems: 'center', gap: 20, marginBottom: 16 }}>
            <div style={{ display: 'flex', flex: 1, alignItems: 'center', gap: 8 }}>
              <span style={{ fontFamily: font, fontSize: 13, color: '#434a54', whiteSpace: 'nowrap' }}>Detail:</span>
              <InputBox width="100%" />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
              <span style={{ fontFamily: font, fontSize: 13, color: '#434a54', whiteSpace: 'nowrap' }}>Warehouse:</span>
              <SelectBox value="คลังสินค้า" width={150} />
            </div>
          </div>

          {/* ── Line items table ── */}
          <div style={{ margin: '0 24px 32px', border: '1px solid #d8e2ea', borderRadius: 4, overflow: 'hidden' }}>
            <TableHeader />
            <TableRow no={1} />
            <TableRow no={2} />
          </div>

        </div>

        {/* ── Variation switcher ── */}
        <div style={{
          background: '#1a1a2e', padding: '8px 32px',
          display: 'flex', alignItems: 'center', gap: 12,
          fontFamily: fontH, fontSize: 13, flexShrink: 0,
        }}>
          <span style={{ color: '#888', marginRight: 8 }}>CROP-132 Wireframe:</span>
          {([
            { key: 'control' as const, label: 'Control (A) — Current' },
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
        </div>
      </div>
    </div>
  )}
    </>
  );
}
