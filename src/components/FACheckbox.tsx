'use client';

import { useState } from 'react';

export type CheckboxState = 'default' | 'hover' | 'disable' | 'select' | 'select-hover' | 'select-disable' | 'select-partially';

export interface FACheckboxProps {
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  forceHover?: boolean;
  showLabel?: boolean;
  label?: string;
  showBackground?: boolean;
  onChange?: (checked: boolean) => void;
}

const CheckIcon = () => (
  <svg width={10} height={8} viewBox="0 0 10 8" fill="none">
    <path d="M1 4L3.5 6.5L9 1" stroke="#2898cb" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CheckIconDisabled = () => (
  <svg width={10} height={8} viewBox="0 0 10 8" fill="none">
    <path d="M1 4L3.5 6.5L9 1" stroke="#aab2bd" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const MinusIcon = ({ color = '#2898cb' }: { color?: string }) => (
  <svg width={10} height={2} viewBox="0 0 10 2" fill="none">
    <rect width={10} height={2} rx={1} fill={color}/>
  </svg>
);

export const FACheckbox = ({
  checked = false,
  indeterminate = false,
  disabled = false,
  forceHover = false,
  showLabel = false,
  label = 'Body text',
  showBackground = false,
  onChange,
}: FACheckboxProps) => {
  const [hovered, setHovered] = useState(false);
  const isHovered = forceHover || hovered;

  const isSelected = checked && !indeterminate;
  const isPartial = indeterminate;
  const isCheckedState = checked || indeterminate;

  const borderColor = disabled ? '#ccd0d9' : (isHovered ? '#2898cb' : '#ccd0d9');
  const bgColor = disabled ? '#e6e9ee' : '#fff';

  const checkbox = (
    <div
      style={{
        width: 16,
        height: 16,
        borderRadius: 4,
        border: `1px solid ${borderColor}`,
        background: bgColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        flexShrink: 0,
      }}
    >
      {isSelected && (disabled ? <CheckIconDisabled /> : <CheckIcon />)}
      {isPartial && <MinusIcon color={disabled ? '#aab2bd' : '#2898cb'} />}
    </div>
  );

  const wrapperBg = showBackground
    ? (disabled ? '#f6f7f8' : isCheckedState ? '#eaf6fc' : '#fff')
    : undefined;
  const wrapperBorder = showBackground
    ? `1px solid ${disabled ? '#e6e9ee' : isCheckedState ? '#2898cb' : '#e6e9ee'}`
    : undefined;

  return (
    <div
      onClick={() => !disabled && onChange?.(!checked)}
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
      {checkbox}
      {showLabel && (
        <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, lineHeight: '18px', fontWeight: 400, color: disabled ? '#aab2bd' : '#434a54' }}>
          {label}
        </span>
      )}
    </div>
  );
};
