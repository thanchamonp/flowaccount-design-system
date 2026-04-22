'use client';

import { useState, useEffect, type ChangeEvent, type ReactNode } from 'react';

// Inject placeholder styles once
const PLACEHOLDER_STYLE_ID = 'fa-input-placeholder-style';
function usePlaceholderStyle() {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (document.getElementById(PLACEHOLDER_STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = PLACEHOLDER_STYLE_ID;
    style.textContent = `
      .fa-input::placeholder {
        font-weight: 400 !important;
        color: #aab2bd !important;
      }
      .fa-textarea::placeholder {
        font-weight: 400 !important;
        color: #aab2bd !important;
      }
    `;
    document.head.appendChild(style);
  }, []);
}

// ─── Built-in Icons (exported for convenience) ──────────────

export const FAInputIcons = {
  search: (color = '#aab2bd') => (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <circle cx="7" cy="7" r="5.5" stroke={color} strokeWidth={1.2} />
      <path d="M11 11l3.5 3.5" stroke={color} strokeWidth={1.2} strokeLinecap="round" />
    </svg>
  ),
  chevronDown: (color = '#434a54') => (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <path d="M4 6l4 4 4-4" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  clear: (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" fill="#ccd0d9" />
      <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" stroke="#fff" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  ),
  calendar: (color = '#aab2bd') => (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <rect x="1.5" y="2.5" width="13" height="12" rx="1.5" stroke={color} strokeWidth={1.2} />
      <path d="M1.5 6.5h13M5 1v3M11 1v3" stroke={color} strokeWidth={1.2} strokeLinecap="round" />
    </svg>
  ),
  user: (color = '#aab2bd') => (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="5" r="3" stroke={color} strokeWidth={1.2} />
      <path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke={color} strokeWidth={1.2} strokeLinecap="round" />
    </svg>
  ),
};

const ErrorIcon = () => (
  <svg width={14} height={14} viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="7" cy="7" r="7" fill="#ed5564" />
    <path d="M7 4v4" stroke="#fff" strokeWidth={1.5} strokeLinecap="round" />
    <circle cx="7" cy="10.5" r="0.75" fill="#fff" />
  </svg>
);

// ─── Input Text ─────────────────────────────────────────────

export type InputState = 'default' | 'hover' | 'focus' | 'error' | 'disabled';

export type InputSize = 'medium' | 'small';

export interface FAInputTextProps {
  value?: string;
  placeholder?: string;
  state?: InputState;
  size?: InputSize;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  showClear?: boolean;
  errorMessage?: string;
  onChange?: (value: string) => void;
  onClear?: () => void;
}

const borderColors: Record<InputState, string> = {
  default: '#ccd0d9',
  hover: '#aab2bd',
  focus: '#4fc0e8',
  error: '#ed5564',
  disabled: '#ccd0d9',
};

export const FAInputText = ({
  value: controlledValue,
  placeholder = 'Placeholder',
  state: forcedState,
  size = 'small',
  iconLeft,
  iconRight,
  showClear = false,
  errorMessage,
  onChange,
  onClear,
}: FAInputTextProps) => {
  usePlaceholderStyle();
  const [internalValue, setInternalValue] = useState(controlledValue ?? '');
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const val = controlledValue !== undefined ? controlledValue : internalValue;
  const isDisabled = forcedState === 'disabled';
  const isError = forcedState === 'error' || !!errorMessage;

  const computedState: InputState = forcedState
    ?? (isError ? 'error' : focused ? 'focus' : hovered ? 'hover' : 'default');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    if (controlledValue === undefined) setInternalValue(v);
    onChange?.(v);
  };

  const handleClear = () => {
    if (controlledValue === undefined) setInternalValue('');
    onClear?.();
    onChange?.('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          height: size === 'medium' ? 40 : 30,
          padding: size === 'medium' ? '0 12px' : '0 8px',
          borderRadius: 6,
          border: `1px solid ${borderColors[computedState]}`,
          background: isDisabled ? '#f6f7fb' : '#fff',
          outline: 'none',
          width: '100%',
        }}
      >
        {iconLeft && <div style={{ flexShrink: 0, display: 'flex', opacity: isDisabled ? 0.5 : 1 }}>{iconLeft}</div>}
        <input
          className="fa-input"
          type="text"
          value={val}
          placeholder={placeholder}
          disabled={isDisabled}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontFamily: 'Sarabun, sans-serif',
            fontSize: 14,
            fontWeight: 500,
            lineHeight: '22px',
            color: isDisabled ? '#aab2bd' : '#000',
            padding: 0,
            minWidth: 0,
          }}
        />
        {showClear && val && !isDisabled && (
          <button
            type="button"
            onClick={handleClear}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, flexShrink: 0, display: 'flex' }}
          >
            {FAInputIcons.clear}
          </button>
        )}
        {iconRight && <div style={{ flexShrink: 0, display: 'flex', opacity: isDisabled ? 0.5 : 1 }}>{iconRight}</div>}
      </div>
      {isError && errorMessage && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <ErrorIcon />
          <span style={{
            fontFamily: 'Sarabun, sans-serif', fontSize: 12, fontWeight: 400,
            lineHeight: '18px', color: '#ed5564',
          }}>
            {errorMessage}
          </span>
        </div>
      )}
    </div>
  );
};

// ─── Input Field (with label) ───────────────────────────────

export interface FAInputFieldProps {
  label?: string;
  value?: string;
  placeholder?: string;
  state?: InputState;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  showClear?: boolean;
  errorMessage?: string;
  onChange?: (value: string) => void;
  onClear?: () => void;
}

export const FAInputField = ({
  label = 'Label',
  ...inputProps
}: FAInputFieldProps) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
    <span style={{
      fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500,
      lineHeight: '22px', color: '#000',
    }}>
      {label}
    </span>
    <FAInputText {...inputProps} />
  </div>
);

// ─── Input Text Area ────────────────────────────────────────

export interface FAInputTextAreaProps {
  value?: string;
  placeholder?: string;
  state?: InputState;
  rows?: number;
  errorMessage?: string;
  onChange?: (value: string) => void;
}

export const FAInputTextArea = ({
  value: controlledValue,
  placeholder = 'Placeholder',
  state: forcedState,
  rows = 3,
  errorMessage,
  onChange,
}: FAInputTextAreaProps) => {
  usePlaceholderStyle();
  const [internalValue, setInternalValue] = useState(controlledValue ?? '');
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const val = controlledValue !== undefined ? controlledValue : internalValue;
  const isDisabled = forcedState === 'disabled';
  const isError = forcedState === 'error' || !!errorMessage;

  const computedState: InputState = forcedState
    ?? (isError ? 'error' : focused ? 'focus' : hovered ? 'hover' : 'default');

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const v = e.target.value;
    if (controlledValue === undefined) setInternalValue(v);
    onChange?.(v);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <textarea
        className="fa-textarea"
        value={val}
        placeholder={placeholder}
        disabled={isDisabled}
        rows={rows}
        onChange={handleChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: '100%',
          padding: 8,
          borderRadius: 6,
          border: `1px solid ${borderColors[computedState]}`,
          background: isDisabled ? '#f6f7fb' : '#fff',
          fontFamily: 'Sarabun, sans-serif',
          fontSize: 14,
          fontWeight: 500,
          lineHeight: '22px',
          color: isDisabled ? '#aab2bd' : '#000',
          outline: 'none',
          resize: 'vertical',
        }}
      />
      {isError && errorMessage && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <ErrorIcon />
          <span style={{
            fontFamily: 'Sarabun, sans-serif', fontSize: 12, fontWeight: 400,
            lineHeight: '18px', color: '#ed5564',
          }}>
            {errorMessage}
          </span>
        </div>
      )}
    </div>
  );
};
