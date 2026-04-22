'use client';

import { useState } from 'react';

export type ButtonVariant =
  | 'primary'
  | 'success'
  | 'danger'
  | 'outline-primary'
  | 'outline-secondary'
  | 'outline-tertiary';

export type ButtonSize = 'medium' | 'small';

export interface FAButtonProps {
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fontFamily?: string;
  fullWidth?: boolean;
  disabled?: boolean;
  showIconLeft?: boolean;
  showIconRight?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  onClick?: () => void;
}

type StyleSet = {
  bg: string;
  border: string;
  color: string;
};

const styles: Record<ButtonVariant, { default: StyleSet; hover: StyleSet; active: StyleSet; disable: StyleSet }> = {
  primary: {
    default: { bg: '#2898cb', border: '#1a84b5', color: '#fff' },
    hover:   { bg: '#1a84b5', border: '#1a84b5', color: '#fff' },
    active:  { bg: '#1a84b5', border: '#1a84b5', color: '#fff' },
    disable: { bg: '#f6f7f8', border: '#ccd0d9', color: '#434a54' },
  },
  success: {
    default: { bg: '#88c426', border: '#74ac18', color: '#fff' },
    hover:   { bg: '#74ac18', border: '#74ac18', color: '#fff' },
    active:  { bg: '#74ac18', border: '#74ac18', color: '#fff' },
    disable: { bg: '#f6f7f8', border: '#ccd0d9', color: '#434a54' },
  },
  danger: {
    default: { bg: '#ed5564', border: '#da4553', color: '#fff' },
    hover:   { bg: '#da4553', border: '#da4553', color: '#fff' },
    active:  { bg: '#da4553', border: '#da4553', color: '#fff' },
    disable: { bg: '#f6f7f8', border: '#ccd0d9', color: '#434a54' },
  },
  'outline-primary': {
    default: { bg: 'transparent', border: '#2898cb', color: '#2898cb' },
    hover:   { bg: 'transparent', border: '#1a84b5', color: '#1a84b5' },
    active:  { bg: 'transparent', border: '#1a84b5', color: '#1a84b5' },
    disable: { bg: 'transparent', border: '#e6e9ee', color: '#aab2bd' },
  },
  'outline-secondary': {
    default: { bg: 'transparent', border: '#646e7a', color: '#434a54' },
    hover:   { bg: '#f6f7f8',    border: '#646e7a', color: '#434a54' },
    active:  { bg: '#f6f7f8',    border: '#646e7a', color: '#434a54' },
    disable: { bg: 'transparent', border: '#e6e9ee', color: '#aab2bd' },
  },
  'outline-tertiary': {
    default: { bg: 'transparent', border: '#e6e9ee', color: '#aab2bd' },
    hover:   { bg: '#f6f7f8',    border: '#e6e9ee', color: '#aab2bd' },
    active:  { bg: '#f6f7f8',    border: '#e6e9ee', color: '#aab2bd' },
    disable: { bg: 'transparent', border: '#e6e9ee', color: '#aab2bd' },
  },
};

const IconPlaceholder = () => (
  <span
    aria-hidden
    style={{
      display: 'inline-block',
      width: 16,
      height: 16,
      background: 'currentColor',
      opacity: 0.4,
      borderRadius: 2,
      flexShrink: 0,
    }}
  />
);

export const FAButton = ({
  label,
  variant = 'primary',
  size = 'medium',
  fontFamily = 'Sarabun',
  fullWidth = false,
  disabled = false,
  showIconLeft = false,
  showIconRight = false,
  iconLeft,
  iconRight,
  onClick,
}: FAButtonProps) => {
  const [hovered, setHovered] = useState(false);
  const [active, setActive] = useState(false);

  const stateKey = disabled ? 'disable' : active ? 'active' : hovered ? 'hover' : 'default';
  const s = styles[variant][stateKey];

  const hasLabel = !!label;
  const iconOnly = !hasLabel && (showIconLeft || showIconRight);
  // Icon-only small button needs 7px padding to be a perfect 30×30 square
  const hPadding = iconOnly && size === 'small' ? 7 : 12;
  // Fixed width from Figma: 160px medium, 140px small
  const fixedWidth = size === 'medium' ? 160 : 140;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5,
        height: size === 'medium' ? 40 : 30,
        width: fullWidth ? fixedWidth : undefined,
        padding: `0 ${hPadding}px`,
        borderRadius: size === 'small' ? 15 : 6,
        border: `1px solid ${s.border}`,
        background: s.bg,
        color: s.color,
        fontSize: size === 'medium' ? 16 : 14,
        fontFamily: `${fontFamily}, sans-serif`,
        fontWeight: 500,
        fontStyle: 'normal',
        lineHeight: size === 'medium' ? '22px' : '18px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        boxSizing: 'border-box',
        whiteSpace: 'nowrap',
        transition: 'background 0.15s, border-color 0.15s, color 0.15s',
      }}
    >
      {showIconLeft && (iconLeft ?? <IconPlaceholder />)}
      {hasLabel && (
        <span style={fullWidth ? { flex: '1 0 0', textAlign: 'center', minWidth: 0 } : undefined}>
          {label}
        </span>
      )}
      {showIconRight && (iconRight ?? <IconPlaceholder />)}
    </button>
  );
};
