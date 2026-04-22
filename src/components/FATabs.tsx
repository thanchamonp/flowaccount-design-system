'use client';

import { useState } from 'react';

// ─── Tab (underline style) ─────────────────────────────────

export type TabState = 'active' | 'inactive';

export interface FATabProps {
  label?: string;
  active?: boolean;
  onClick?: () => void;
}

export const FATab = ({
  label = 'ชื่อหัวข้อ',
  active = false,
  onClick,
}: FATabProps) => {
  const [hovered, setHovered] = useState(false);

  const textColor = active
    ? (hovered ? '#1a84b5' : '#2898cb')
    : (hovered ? '#434a54' : '#646e7a');

  const lineColor = active
    ? (hovered ? '#1a84b5' : '#2898cb')
    : (hovered ? '#434a54' : '#e6e9ee');

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        cursor: 'pointer',
        userSelect: 'none',
      }}
    >
      <span
        style={{
          fontFamily: "'CS ChatThaiUI', Sarabun, sans-serif",
          fontSize: 15,
          fontWeight: 400,
          lineHeight: '22.95px',
          color: textColor,
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
      <div
        style={{
          width: '100%',
          height: 2,
          background: lineColor,
        }}
      />
    </div>
  );
};

// ─── Tab Group (underline) ─────────────────────────────────

export interface FATabGroupProps {
  tabs: string[];
  activeIndex?: number;
  onTabChange?: (index: number) => void;
}

export const FATabGroup = ({
  tabs,
  activeIndex: controlledIndex,
  onTabChange,
}: FATabGroupProps) => {
  const [internalIndex, setInternalIndex] = useState(controlledIndex ?? 0);
  const activeIndex = controlledIndex !== undefined ? controlledIndex : internalIndex;

  const handleClick = (i: number) => {
    if (controlledIndex === undefined) setInternalIndex(i);
    onTabChange?.(i);
  };

  return (
    <div style={{ display: 'flex', gap: 16 }}>
      {tabs.map((label, i) => (
        <FATab
          key={i}
          label={label}
          active={i === activeIndex}
          onClick={() => handleClick(i)}
        />
      ))}
    </div>
  );
};

// ─── Tab Menu (rounded top border, large) ──────────────────

export interface FATabMenuProps {
  label?: string;
  selected?: boolean;
  onClick?: () => void;
}

export const FATabMenu = ({
  label = 'หัวข้อแถบเมนู',
  selected = false,
  onClick,
}: FATabMenuProps) => {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: 40,
        width: 205,
        padding: '0 25px',
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        borderTop: '1px solid #ccd0d9',
        borderLeft: '1px solid #ccd0d9',
        borderRight: '1px solid #ccd0d9',
        borderBottom: 'none',
        background: selected ? '#fff' : '#f6f7fb',
        cursor: 'pointer',
        userSelect: 'none',
      }}
    >
      <span
        style={{
          fontFamily: "'Prompt', sans-serif",
          fontSize: 15,
          fontWeight: 400,
          color: '#000',
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </div>
  );
};

// ─── Tab Menu S (rounded top border, small) ────────────────

export interface FATabMenuSProps {
  label?: string;
  selected?: boolean;
  onClick?: () => void;
}

export const FATabMenuS = ({
  label = 'หัวข้อแถบเมนู',
  selected = false,
  onClick,
}: FATabMenuSProps) => {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        height: 24,
        padding: '0 20px',
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        borderTop: '1px solid #ccd0d9',
        borderLeft: '1px solid #ccd0d9',
        borderRight: '1px solid #ccd0d9',
        borderBottom: 'none',
        background: selected ? '#fff' : '#f6f7fb',
        cursor: 'pointer',
        userSelect: 'none',
      }}
    >
      <span
        style={{
          fontFamily: "'Prompt', sans-serif",
          fontSize: 14,
          fontWeight: 400,
          color: '#000',
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </div>
  );
};

// ─── Table Tab (blue header tabs) ──────────────────────────

export interface FATableTabProps {
  label?: string;
  active?: boolean;
  onClick?: () => void;
}

export const FATableTab = ({
  label = 'ชื่อแถบ',
  active = true,
  onClick,
}: FATableTabProps) => {
  const [hovered, setHovered] = useState(false);

  let bg: string;
  if (active) {
    bg = hovered ? '#1a84b5' : '#2898cb';
  } else {
    bg = hovered ? '#e6e9ee' : '#f6f7fb';
  }

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        height: 30,
        minWidth: 160,
        width: 160,
        padding: '0 24px',
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5,
        background: bg,
        cursor: 'pointer',
        userSelect: 'none',
      }}
    >
      <span
        style={{
          fontFamily: "'CS ChatThaiUI', Sarabun, sans-serif",
          fontSize: 15,
          fontWeight: 400,
          lineHeight: '22.95px',
          color: active ? '#fff' : '#646e7a',
          textAlign: 'center',
          flex: 1,
        }}
      >
        {label}
      </span>
    </div>
  );
};

// ─── Table Tab Line ────────────────────────────────────────

export interface FATableTabLineProps {
  width?: number;
}

export const FATableTabLine = ({ width = 100 }: FATableTabLineProps) => (
  <div style={{ width, height: 2, background: '#2898cb' }} />
);
