'use client';

import { useState } from 'react';

export interface FARadioButtonProps {
  selected?: boolean;
  disabled?: boolean;
  error?: boolean;
  forceHover?: boolean;
  showLabel?: boolean;
  label?: string;
  showBackground?: boolean;
  onChange?: (selected: boolean) => void;
}

export const FARadioButton = ({
  selected = false,
  disabled = false,
  error = false,
  forceHover = false,
  showLabel = false,
  label = 'Body text',
  showBackground = false,
  onChange,
}: FARadioButtonProps) => {
  const [hovered, setHovered] = useState(false);
  const isHovered = forceHover || hovered;

  const borderColor = error
    ? '#ed5564'
    : disabled
      ? '#ccd0d9'
      : isHovered || selected
        ? '#2898cb'
        : '#ccd0d9';

  const bgColor = disabled ? '#e6e9ee' : '#fff';
  const dotColor = disabled ? '#aab2bd' : '#2898cb';

  const radio = (
    <div
      style={{
        width: 16,
        height: 16,
        borderRadius: '50%',
        border: `1px solid ${borderColor}`,
        background: bgColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        flexShrink: 0,
      }}
    >
      {selected && (
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: dotColor }} />
      )}
    </div>
  );

  const wrapperBg = showBackground
    ? (disabled ? '#f6f7f8' : selected ? '#eaf6fc' : '#fff')
    : undefined;
  const wrapperBorder = showBackground
    ? `1px solid ${disabled ? '#e6e9ee' : selected ? '#2898cb' : '#e6e9ee'}`
    : undefined;

  return (
    <div
      onClick={() => !disabled && onChange?.(!selected)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: showLabel ? 8 : 0,
        padding: showBackground ? '8px 12px' : 0,
        borderRadius: showBackground ? 4 : 0,
        background: wrapperBg,
        border: wrapperBorder,
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}
    >
      {radio}
      {showLabel && (
        <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, lineHeight: '18px', fontWeight: 400, color: disabled ? '#aab2bd' : '#434a54' }}>
          {label}
        </span>
      )}
    </div>
  );
};
