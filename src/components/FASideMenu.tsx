'use client';

import { useId, useState } from 'react';

// ─── Types ─────────────────────────────────────────────────

export type SideMenuItem = {
  label: string;
  active?: boolean;
};

export type SideMenuSection = {
  items: SideMenuItem[];
};

export type Language = 'TH' | 'EN';

export interface FASideMenuProps {
  title: string;
  sections: SideMenuSection[];
  language?: Language;
  customerId?: string;
  bottomLinkLabel?: string;
  onItemClick?: (label: string) => void;
}

// ─── Icons (from Figma) ────────────────────────────────────

const DocActiveIcon = () => {
  const uid = useId();
  const gradId = `sideMenuGrad-${uid}`;
  return (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={gradId} x1="16" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#4481eb" />
          <stop offset="100%" stopColor="#04befe" />
        </linearGradient>
      </defs>
      <path d="M9.89062 1H4.3125C3.57422 1 3 1.60156 3 2.3125V13.6875C3 14.4258 3.57422 15 4.3125 15H12.1875C12.8984 15 13.5 14.4258 13.5 13.6875V4.60938C13.5 4.28125 13.3359 3.92578 13.0898 3.67969L10.8203 1.38281C10.5742 1.13672 10.2188 1 9.89062 1Z" fill={`url(#${gradId})`} />
      <path d="M10 1V4.5H13.5" fill="rgba(255,255,255,0.35)" />
    </svg>
  );
};

const DocIcon = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
    <path d="M13.0898 3.67969C13.3359 3.92578 13.5 4.28125 13.5 4.60938V13.6875C13.5 14.4258 12.8984 15 12.1875 15H4.3125C3.57422 15 3 14.4258 3 13.6875V2.3125C3 1.60156 3.57422 1 4.3125 1H9.89062C10.2188 1 10.5742 1.13672 10.8203 1.38281L13.0898 3.67969ZM12.0781 4.5L10 2.42188V4.5H12.0781ZM4.3125 13.6875H12.1875V5.8125H9.34375C8.96094 5.8125 8.6875 5.53906 8.6875 5.15625V2.3125H4.3125V13.6875Z" fill="#AAB2BD" />
  </svg>
);

const SearchIcon = () => (
  <svg width={14} height={14} viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
    <path d="M13.8186 12.1015C14.0649 12.3746 14.0649 12.7844 13.7912 13.0302L13.025 13.7951C12.7788 14.0683 12.3683 14.0683 12.0947 13.7951L9.38569 11.0907C9.24887 10.9541 9.19414 10.7902 9.19414 10.6263V10.162C8.20906 10.9268 7.00506 11.3639 5.69161 11.3639C2.54481 11.3639 0 8.82341 0 5.68195C0 2.5678 2.54481 0 5.69161 0C8.81106 0 11.3832 2.5678 11.3832 5.68195C11.3832 7.02049 10.918 8.22244 10.1792 9.17854H10.617C10.7812 9.17854 10.9454 9.26049 11.0822 9.36976L13.8186 12.1015ZM5.69161 9.17854C7.60706 9.17854 9.19414 7.62146 9.19414 5.68195C9.19414 3.76976 7.60706 2.18537 5.69161 2.18537C3.7488 2.18537 2.18908 3.76976 2.18908 5.68195C2.18908 7.62146 3.7488 9.17854 5.69161 9.17854Z" fill="#2898CB" />
  </svg>
);

const CopyrightIcon = () => (
  <svg width={7.8} height={7.8} viewBox="0 0 7.8 7.8" fill="none" style={{ flexShrink: 0 }}>
    <path d="M3.9 7.4C5.833 7.4 7.4 5.833 7.4 3.9C7.4 1.967 5.833 0.4 3.9 0.4C1.967 0.4 0.4 1.967 0.4 3.9C0.4 5.833 1.967 7.4 3.9 7.4Z" stroke="#8D8D8D" strokeWidth={0.8} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5.06671 4.77507C4.88302 5.01987 4.62698 5.20069 4.33484 5.2919C4.04269 5.38311 3.72925 5.3801 3.43891 5.28329C3.14858 5.18648 2.89605 5.00078 2.71711 4.75249C2.53817 4.5042 2.44188 4.2059 2.44188 3.89985C2.44188 3.59379 2.53816 3.2955 2.7171 3.0472C2.89604 2.79891 3.14856 2.6132 3.4389 2.51639C3.72923 2.41958 4.04267 2.41656 4.33482 2.50777C4.62697 2.59898 4.88301 2.77979 5.06669 3.02459" stroke="#8D8D8D" strokeWidth={0.8} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ─── Sub-components ────────────────────────────────────────

const Separator = () => (
  <div style={{ width: 215, height: 1, background: '#e6e9ee' }} />
);

const MenuItem = ({
  item,
  onClick,
}: {
  item: SideMenuItem;
  onClick?: () => void;
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        height: 40,
        padding: '0 20px',
        width: 225,
        background: item.active ? '#edeff5' : hovered ? '#f3f3f8' : 'transparent',
        cursor: 'pointer',
        userSelect: 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 0 }}>
        {item.active ? <DocActiveIcon /> : <DocIcon />}
        <span
          style={{
            fontFamily: "'CS ChatThaiUI', Sarabun, sans-serif",
            fontSize: 15,
            fontWeight: item.active ? 600 : 400,
            lineHeight: '22.95px',
            color: item.active ? '#000' : '#646e7a',
            flex: 1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {item.label}
        </span>
      </div>
    </div>
  );
};

// ─── Main Component ────────────────────────────────────────

export const FASideMenu = ({
  title,
  sections,
  language = 'TH',
  customerId = 'N000000',
  bottomLinkLabel,
  onItemClick,
}: FASideMenuProps) => {
  const defaultBottomLink = language === 'TH' ? 'หาสำนักงานบัญชี' : 'Find accounting firm';
  const customerLabel = language === 'TH' ? 'รหัสลูกค้า:' : 'Customer ID:';

  return (
    <div
      style={{
        width: 225,
        height: 800,
        background: '#f6f7fb',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        fontFamily: "'CS ChatThaiUI', Sarabun, sans-serif",
      }}
    >
      {/* Title */}
      <div style={{ padding: '38px 20px 0', width: 185 }}>
        <span
          style={{
            fontFamily: "'Prompt', sans-serif",
            fontSize: 24,
            fontWeight: 400,
            lineHeight: '36px',
            color: '#646e7a',
          }}
        >
          {title}
        </span>
      </div>

      {/* Menu items area */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          marginTop: 30,
          overflow: 'hidden',
        }}
      >
        {/* Scrollable menu sections */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {sections.map((section, sIdx) => (
            <div key={sIdx}>
              {sIdx > 0 && (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '20px 5px' }}>
                  <Separator />
                </div>
              )}
              {section.items.map((item, iIdx) => (
                <MenuItem
                  key={iIdx}
                  item={item}
                  onClick={() => onItemClick?.(item.label)}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Bottom area */}
        <div style={{ padding: '15px 0', flexShrink: 0 }}>
          {/* Search link */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              height: 60,
              padding: '0 20px',
              cursor: 'pointer',
            }}
          >
            <div style={{ marginTop: 4.5 }}>
              <SearchIcon />
            </div>
            <span
              style={{
                fontSize: 15,
                lineHeight: '22.95px',
                color: '#2898cb',
                fontWeight: 400,
              }}
            >
              {bottomLinkLabel ?? defaultBottomLink}
            </span>
          </div>

          {/* Separator + Customer ID */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
              padding: '0 20px',
            }}
          >
            <Separator />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: language === 'TH' ? 'center' : 'flex-start' }}>
              <div
                style={{
                  display: 'flex',
                  gap: 5,
                  fontSize: 12,
                  lineHeight: 'normal',
                  whiteSpace: 'nowrap',
                }}
              >
                <span style={{ color: '#000' }}>{customerLabel}</span>
                <span style={{ color: '#2898cb' }}>{customerId}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: 5,
                  alignItems: 'center',
                  fontSize: 11,
                  lineHeight: '21px',
                  color: '#8d8d8d',
                }}
              >
                <span>FlowAccount </span>
                <CopyrightIcon />
                <span> 2025</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
