'use client';

import { useState } from 'react';

export type NavItem = {
  id: string;
  label: string;
  icon: React.ReactNode;
};

export interface FANavigationProps {
  topItems?: NavItem[];
  midItems?: NavItem[];
  bottomItems?: NavItem[];
  logoSlot?: React.ReactNode;
  activeId?: string;
  onItemClick?: (id: string) => void;
}

const Tooltip = ({ label }: { label: string }) => (
  <div
    style={{
      position: 'absolute',
      left: 61,
      top: 5,
      height: 40,
      padding: '0 12px',
      background: '#fff',
      border: '1px solid #ccd0d9',
      borderRadius: 4,
      display: 'flex',
      alignItems: 'center',
      whiteSpace: 'nowrap',
      fontFamily: 'Sarabun, sans-serif',
      fontSize: 14,
      lineHeight: '18px',
      color: '#434a54',
      zIndex: 10,
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    }}
  >
    {/* Arrow */}
    <div
      style={{
        position: 'absolute',
        left: -6,
        top: '50%',
        transform: 'translateY(-50%)',
        width: 0,
        height: 0,
        borderTop: '5px solid transparent',
        borderBottom: '5px solid transparent',
        borderRight: '6px solid #ccd0d9',
      }}
    />
    <div
      style={{
        position: 'absolute',
        left: -5,
        top: '50%',
        transform: 'translateY(-50%)',
        width: 0,
        height: 0,
        borderTop: '5px solid transparent',
        borderBottom: '5px solid transparent',
        borderRight: '6px solid #fff',
      }}
    />
    {label}
  </div>
);

const MenuItem = ({
  item,
  isActive,
  onClick,
}: {
  item: NavItem;
  isActive: boolean;
  onClick: () => void;
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        width: 50,
        height: 50,
        padding: 9,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        flexShrink: 0,
      }}
    >
      {/* Active overlay */}
      {isActive && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(255,255,255,0.36)',
            pointerEvents: 'none',
          }}
        />
      )}
      {/* Hover overlay */}
      {hovered && !isActive && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(255,255,255,0.18)',
            pointerEvents: 'none',
          }}
        />
      )}
      <div style={{ position: 'relative', zIndex: 1, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {item.icon}
      </div>
      {hovered && <Tooltip label={item.label} />}
    </div>
  );
};

const Separator = () => (
  <div
    style={{
      width: 50,
      height: 21,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <div style={{ width: 30, height: 1, background: '#FFF' }} />
  </div>
);

const Logo = ({ slot }: { slot?: React.ReactNode }) => (
  <div
    style={{
      width: 50,
      height: 50,
      padding: 9,
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    {slot ?? (
      <div style={{ width: 32, height: 32, background: 'rgba(255,255,255,0.9)', borderRadius: '50%' }} />
    )}
  </div>
);

export const FANavigation = ({
  topItems = [],
  midItems = [],
  bottomItems = [],
  logoSlot,
  activeId,
  onItemClick,
}: FANavigationProps) => {
  return (
    <div
      style={{
        width: 50,
        height: '100vh',
        padding: '20px 0',
        boxSizing: 'border-box',
        background: '#2898cb',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <Logo slot={logoSlot} />

      {/* Top items */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {topItems.map((item) => (
          <MenuItem
            key={item.id}
            item={item}
            isActive={activeId === item.id}
            onClick={() => onItemClick?.(item.id)}
          />
        ))}
      </div>

      {/* Separator */}
      {topItems.length > 0 && <Separator />}

      {/* Mid items (after separator) */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {midItems.map(item => (
          <MenuItem
            key={item.id}
            item={item}
            isActive={activeId === item.id}
            onClick={() => onItemClick?.(item.id)}
          />
        ))}
      </div>

      {/* Bottom items pushed to bottom */}
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column' }}>
        {bottomItems.map(item => (
          <MenuItem
            key={item.id}
            item={item}
            isActive={activeId === item.id}
            onClick={() => onItemClick?.(item.id)}
          />
        ))}
      </div>
    </div>
  );
};
