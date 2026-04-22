'use client';

import { useState } from 'react';
import { FARadioButton } from './FARadioButton';

export interface FARadioCardProps {
  title?: string;
  subtitle?: string;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export const FARadioCard = ({
  title = 'Body text',
  subtitle = 'Body text',
  selected = false,
  disabled = false,
  onClick,
}: FARadioCardProps) => {
  const [hovered, setHovered] = useState(false);

  const isActive = selected || hovered;
  const bgColor = disabled ? '#f6f7f8' : isActive ? '#f3fbfe' : '#fff';
  const borderColor = disabled ? '#e6e9ee' : selected ? '#1a84b5' : '#ccd0d9';

  return (
    <div
      onClick={() => !disabled && onClick?.()}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 240,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '4px 16px',
        borderRadius: 4,
        background: bgColor,
        border: `0.5px solid ${borderColor}`,
        cursor: disabled ? 'not-allowed' : 'pointer',
        boxSizing: 'border-box',
      }}
    >
      <FARadioButton selected={selected} disabled={disabled} />
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <span style={{
          fontFamily: 'Sarabun, sans-serif',
          fontSize: 14,
          lineHeight: '18px',
          fontWeight: 400,
          color: disabled ? '#aab2bd' : '#2898cb',
        }}>
          {title}
        </span>
        <span style={{
          fontFamily: 'Sarabun, sans-serif',
          fontSize: 12,
          lineHeight: '21px',
          fontWeight: 400,
          color: disabled ? '#ccd0d9' : '#646e7a',
        }}>
          {subtitle}
        </span>
      </div>
    </div>
  );
};

export interface FARadioCardV2Props {
  title?: string;
  subtitle?: string;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export const FARadioCardV2 = ({
  title = 'Topic',
  subtitle = 'Body text',
  selected = false,
  disabled = false,
  onClick,
}: FARadioCardV2Props) => {
  const [hovered, setHovered] = useState(false);

  const isActive = selected || hovered;
  const bgColor = disabled ? '#f6f7f8' : isActive ? '#f3fbfe' : '#fff';
  const borderColor = disabled ? '#e6e9ee' : selected ? '#1a84b5' : '#ccd0d9';

  return (
    <div
      onClick={() => !disabled && onClick?.()}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 240,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '4px 16px',
        borderRadius: 4,
        background: bgColor,
        border: `0.5px solid ${borderColor}`,
        cursor: disabled ? 'not-allowed' : 'pointer',
        boxSizing: 'border-box',
      }}
    >
      <FARadioButton selected={selected} disabled={disabled} />
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <span style={{
          fontFamily: 'Prompt, sans-serif',
          fontSize: 18,
          fontWeight: 500,
          lineHeight: '28px',
          color: disabled ? '#aab2bd' : '#000',
        }}>
          {title}
        </span>
        <span style={{
          fontFamily: 'Sarabun, sans-serif',
          fontSize: 12,
          lineHeight: '21px',
          fontWeight: 400,
          color: disabled ? '#ccd0d9' : '#646e7a',
        }}>
          {subtitle}
        </span>
      </div>
    </div>
  );
};
