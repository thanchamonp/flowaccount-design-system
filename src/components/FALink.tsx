'use client';

import { useState } from 'react';

export type LinkSize = 'md' | 'sm';
export type LinkVariant = 'default' | 'back' | 'icon-only' | 'icon-doc';
export type LinkIconPosition = 'left' | 'right';

export interface FALinkProps {
  label?: string;
  variant?: LinkVariant;
  size?: LinkSize;
  iconPosition?: LinkIconPosition;
  showIcon?: boolean;
  icon?: React.ReactNode;
  forceHover?: boolean;
  disabled?: boolean;
  href?: string;
  onClick?: () => void;
}

const IconPlaceholder = ({ size = 14 }: { size?: number }) => (
  <span
    aria-hidden
    style={{
      display: 'inline-block',
      width: size,
      height: size,
      background: 'currentColor',
      opacity: 0.45,
      borderRadius: 2,
      flexShrink: 0,
    }}
  />
);

const ArrowLeftIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden style={{ flexShrink: 0 }}>
    <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const fontSizes: Record<LinkSize, { fontSize: number; lineHeight: string }> = {
  md: { fontSize: 14, lineHeight: '23px' },
  sm: { fontSize: 12, lineHeight: '18px' },
};

export const FALink = ({
  label = '',
  variant = 'default',
  size = 'md',
  iconPosition = 'right',
  showIcon = false,
  icon,
  forceHover = false,
  disabled = false,
  href,
  onClick,
}: FALinkProps) => {
  const [hovered, setHovered] = useState(false);

  const isBack = variant === 'back';
  const isIconOnly = variant === 'icon-only';
  const isIconDoc = variant === 'icon-doc';
  const isHovered = (hovered || forceHover) && !disabled;

  const color = disabled
    ? '#aab2bd'
    : isBack
      ? isHovered ? '#434a54' : '#646e7a'
      : isIconDoc
        ? isHovered ? '#2898cb' : '#646e7a'
        : isHovered ? '#1a84b5' : '#2898cb';

  const { fontSize, lineHeight } = isBack
    ? { fontSize: 13, lineHeight: '21px' }
    : fontSizes[size];

  const iconNode = icon ?? <IconPlaceholder size={isIconOnly ? 16 : isIconDoc ? 24 : 14} />;
  const gap = isBack ? 8 : 4;

  // icon-doc: icon stacked above label, vertically centered
  if (isIconDoc) {
    return (
      <button
        type="button"
        disabled={disabled}
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 4,
          color,
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: disabled ? 'not-allowed' : 'pointer',
          userSelect: 'none',
          transition: 'color 0.15s',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={disabled ? undefined : onClick}
      >
        {iconNode}
        <span style={{
          fontFamily: "'CS ChatThaiUI', sans-serif",
          fontWeight: 400,
          fontSize: 13,
          lineHeight: '21px',
          textDecoration: isHovered ? 'underline' : 'none',
        }}>
          {label}
        </span>
      </button>
    );
  }

  let content: React.ReactNode;
  if (isIconOnly) {
    content = iconNode;
  } else if (isBack) {
    content = <><ArrowLeftIcon /><span>{label}</span></>;
  } else {
    content = (
      <>
        {showIcon && iconPosition === 'left' && iconNode}
        {label && <span>{label}</span>}
        {showIcon && iconPosition === 'right' && iconNode}
      </>
    );
  }

  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: isIconOnly ? 0 : gap,
    color,
    fontFamily: "'Sarabun', sans-serif",
    fontWeight: 400,
    fontStyle: 'normal',
    fontSize,
    lineHeight,
    textDecoration: isHovered && !isIconOnly ? 'underline' : 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    background: 'none',
    border: 'none',
    padding: 0,
    userSelect: 'none',
    transition: 'color 0.15s',
  };

  const handlers = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
  };

  if (href && !disabled) {
    return (
      <a href={href} style={baseStyle} {...handlers} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      style={baseStyle}
      {...handlers}
      onClick={disabled ? undefined : onClick}
    >
      {content}
    </button>
  );
};
