'use client';

import { useId, useState, type ReactNode } from 'react';

// ─── Built-in Icons ─────────────────────────────────────────

const DocIcon = ({ active = false }: { active?: boolean }) => {
  const uid = useId();
  const gradId = `docGrad-${uid}`;
  return (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
      {active ? (
        <>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="16" y2="0">
              <stop offset="0%" stopColor="#04befe" />
              <stop offset="100%" stopColor="#4481eb" />
            </linearGradient>
          </defs>
          <path d="M4 1h5.5L13 4.5V14a1 1 0 01-1 1H4a1 1 0 01-1-1V2a1 1 0 011-1z"
            fill={`url(#${gradId})`} />
          <path d="M9 1v4h4" fill="rgba(255,255,255,0.4)" />
        </>
      ) : (
        <>
          <path d="M4 1h5.5L13 4.5V14a1 1 0 01-1 1H4a1 1 0 01-1-1V2a1 1 0 011-1z"
            stroke="#aab2bd" strokeWidth={1.2} fill="none" />
          <path d="M9 1v4h4" stroke="#aab2bd" strokeWidth={1.2} fill="none" />
        </>
      )}
    </svg>
  );
};

const AngleRightIcon = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
    <path d="M6 4l4 4-4 4" stroke="#aab2bd" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CrownIcon = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
    <path d="M2.5 11.5h11M2 10l2.5-5.5L8 7.5l3.5-3L14 10H2z" stroke="#aab2bd" strokeWidth={1.2} strokeLinejoin="round" />
  </svg>
);

// ─── Menu State ─────────────────────────────────────────────

const bgColors = {
  default: 'transparent',
  hover: '#f3f3f8',
  selected: '#edeff5',
};

// ─── Main Menu Tab ──────────────────────────────────────────

export interface FAMainMenuTabProps {
  label?: string;
  icon?: ReactNode;
  selected?: boolean;
  forceHover?: boolean;
  onClick?: () => void;
}

export const FAMainMenuTab = ({
  label = 'ชื่อเมนู',
  icon,
  selected: isSelected = false,
  forceHover = false,
  onClick,
}: FAMainMenuTabProps) => {
  const [hovered, setHovered] = useState(false);
  const isHovered = forceHover || hovered;
  const bg = isSelected ? bgColors.selected : isHovered ? bgColors.hover : bgColors.default;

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
        background: bg,
        cursor: 'pointer',
        userSelect: 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
        {icon ?? <DocIcon active={isSelected} />}
        <span style={{
          fontFamily: 'Sarabun, sans-serif', fontSize: 14,
          fontWeight: isSelected ? 500 : 400, lineHeight: '22px',
          color: isSelected ? '#000' : '#646e7a',
          flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>
          {label}
        </span>
      </div>
      <AngleRightIcon />
    </div>
  );
};

// ─── Sub Menu Tab ───────────────────────────────────────────

export interface FASubMenuTabProps {
  label?: string;
  icon?: ReactNode;
  selected?: boolean;
  forceHover?: boolean;
  onClick?: () => void;
}

export const FASubMenuTab = ({
  label = 'ชื่อเมนู',
  icon,
  selected: isSelected = false,
  forceHover = false,
  onClick,
}: FASubMenuTabProps) => {
  const [hovered, setHovered] = useState(false);
  const isHovered = forceHover || hovered;
  const bg = isSelected ? bgColors.selected : isHovered ? bgColors.hover : bgColors.default;

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        height: 32,
        padding: '0 20px',
        width: 225,
        background: bg,
        cursor: 'pointer',
        userSelect: 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
        {icon ?? <DocIcon active={isSelected} />}
        <span style={{
          fontFamily: 'Sarabun, sans-serif', fontSize: 14,
          fontWeight: isSelected ? 500 : 400, lineHeight: '22px',
          color: isSelected ? '#000' : '#646e7a',
          flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>
          {label}
        </span>
      </div>
    </div>
  );
};

// ─── Sell Menu Tab ──────────────────────────────────────────

export interface FASellMenuTabProps {
  label?: string;
  icon?: ReactNode;
  selected?: boolean;
  forceHover?: boolean;
  showCrown?: boolean;
  onClick?: () => void;
}

export const FASellMenuTab = ({
  label = 'ชื่อเมนู',
  icon,
  selected: isSelected = false,
  forceHover = false,
  showCrown = false,
  onClick,
}: FASellMenuTabProps) => {
  const [hovered, setHovered] = useState(false);
  const isHovered = forceHover || hovered;
  const bg = isSelected ? bgColors.selected : isHovered ? bgColors.hover : bgColors.default;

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
        background: bg,
        cursor: 'pointer',
        userSelect: 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
        {icon ?? <DocIcon active={isSelected} />}
        <span style={{
          fontFamily: 'Sarabun, sans-serif', fontSize: 14,
          fontWeight: isSelected ? 500 : 400, lineHeight: '22px',
          color: isSelected ? '#000' : '#646e7a',
          flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>
          {label}
        </span>
      </div>
      {showCrown ? <CrownIcon /> : <AngleRightIcon />}
    </div>
  );
};

// ─── Interactive Tab Group ──────────────────────────────────

export interface NavTabItem {
  label: string;
  icon?: ReactNode;
}

export interface FANavTabGroupProps {
  tabs?: NavTabItem[];
  activeIndex?: number;
  variant?: 'main' | 'sub' | 'sell' | 'sell-crown';
  onTabChange?: (index: number) => void;
}

export const FANavTabGroup = ({
  tabs = [
    { label: 'เมนู 1' },
    { label: 'เมนู 2' },
    { label: 'เมนู 3' },
  ],
  activeIndex: controlledIndex,
  variant = 'main',
  onTabChange,
}: FANavTabGroupProps) => {
  const [internalIndex, setInternalIndex] = useState(controlledIndex ?? 0);
  const activeIndex = controlledIndex !== undefined ? controlledIndex : internalIndex;

  const handleClick = (i: number) => {
    if (controlledIndex === undefined) setInternalIndex(i);
    onTabChange?.(i);
  };

  const isSubMenu = variant === 'sub';
  const showCrown = variant === 'sell-crown';
  const showArrow = variant !== 'sub';

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {tabs.map((tab, i) => {
        const isActive = i === activeIndex;
        if (isSubMenu) {
          return <FASubMenuTab key={i} label={tab.label} icon={tab.icon} selected={isActive} onClick={() => handleClick(i)} />;
        }
        return (
          <FASellMenuTab
            key={i}
            label={tab.label}
            icon={tab.icon}
            selected={isActive}
            showCrown={showCrown}
            onClick={() => handleClick(i)}
          />
        );
      })}
    </div>
  );
};
