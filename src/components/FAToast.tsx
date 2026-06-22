'use client';

import { useState } from 'react';

export type ToastVariant = 'info' | 'warning' | 'success' | 'danger';
export type ToastLayout = 'top-bar' | 'side-bar' | 'info-card';
export type ToastIconName = 'placeholder' | 'info' | 'warning' | 'success' | 'danger' | 'lightbulb';

export interface FAToastProps {
  variant?: ToastVariant;
  layout?: ToastLayout;
  subject?: string;
  body?: string;
  iconName?: ToastIconName;
  icon?: React.ReactNode;
  showIcon?: boolean;
  showClose?: boolean;
  onClose?: () => void;
}

// ─── Colors ──────────────────────────────────────────────────

const topBarColors: Record<ToastVariant, string> = {
  info:    '#2898cb',
  warning: '#ffcf55',
  success: '#88c426',
  danger:  '#ed5564',
};

const sideBarColors: Record<ToastVariant, string> = {
  info:    '#2898cb',
  warning: '#ffcf55',
  success: '#4cb050',
  danger:  '#f2525d',
};

const sideBarShadows: Record<ToastVariant, string> = {
  info:    '0px 3px 10px rgba(40,152,203,0.2)',
  warning: '0px 3px 10px rgba(255,207,85,0.2)',
  success: '0px 3px 10px rgba(6,177,137,0.2)',
  danger:  '0px 3px 10px rgba(242,82,93,0.2)',
};

// ─── Icons ────────────────────────────────────────────────────

const InfoIcon = ({ size = 30 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 30 30" fill="none" aria-hidden>
    <circle cx="15" cy="15" r="15" fill="#2898cb" />
    <path d="M15 13v8" stroke="white" strokeWidth="2" strokeLinecap="round" />
    <circle cx="15" cy="10" r="1.5" fill="white" />
  </svg>
);

const WarningIcon = ({ size = 30 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 30 30" fill="none" aria-hidden>
    <circle cx="15" cy="15" r="15" fill="#ffcf55" />
    <path d="M15 9v8" stroke="#2e3642" strokeWidth="2" strokeLinecap="round" />
    <circle cx="15" cy="20.5" r="1.5" fill="#2e3642" />
  </svg>
);

const SuccessIcon = ({ size = 30 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 30 30" fill="none" aria-hidden>
    <circle cx="15" cy="15" r="15" fill="#88c426" />
    <path d="M9 15l4.5 4.5 7.5-9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DangerIcon = ({ size = 30 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 30 30" fill="none" aria-hidden>
    <circle cx="15" cy="15" r="15" fill="#ed5564" />
    <path d="M15 9v8" stroke="white" strokeWidth="2" strokeLinecap="round" />
    <circle cx="15" cy="20.5" r="1.5" fill="white" />
  </svg>
);

const SuccessIconV2 = ({ size = 45 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 45 45" fill="none" aria-hidden>
    <circle cx="22.5" cy="22.5" r="22.5" fill="#4cb050" fillOpacity="0.15" />
    <circle cx="22.5" cy="22.5" r="16" stroke="#4cb050" strokeWidth="2" fill="none" />
    <path d="M14 22.5l6 6 11-13" stroke="#4cb050" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const WarningIconV2 = ({ size = 45 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 45 45" fill="none" aria-hidden>
    <circle cx="22.5" cy="22.5" r="22.5" fill="#ffcf55" fillOpacity="0.15" />
    <path d="M22.5 12L37 34H8L22.5 12z" stroke="#ffcf55" strokeWidth="2" fill="none" strokeLinejoin="round" />
    <path d="M22.5 21v6" stroke="#2e3642" strokeWidth="2" strokeLinecap="round" />
    <circle cx="22.5" cy="30" r="1.2" fill="#2e3642" />
  </svg>
);

const DangerIconV2 = ({ size = 45 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 45 45" fill="none" aria-hidden>
    <circle cx="22.5" cy="22.5" r="22.5" fill="#f2525d" fillOpacity="0.15" />
    <circle cx="22.5" cy="22.5" r="16" stroke="#f2525d" strokeWidth="2" fill="none" />
    <path d="M22.5 16v9" stroke="#f2525d" strokeWidth="2" strokeLinecap="round" />
    <circle cx="22.5" cy="29" r="1.5" fill="#f2525d" />
  </svg>
);

const InfoIconV2 = ({ size = 45 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 45 45" fill="none" aria-hidden>
    <circle cx="22.5" cy="22.5" r="22.5" fill="#2898cb" fillOpacity="0.15" />
    <circle cx="22.5" cy="22.5" r="16" stroke="#2898cb" strokeWidth="2" fill="none" />
    <path d="M22.5 21v8" stroke="#2898cb" strokeWidth="2" strokeLinecap="round" />
    <circle cx="22.5" cy="17.5" r="1.5" fill="#2898cb" />
  </svg>
);

const LightbulbIcon = ({ size = 35 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 35 35" fill="none" aria-hidden>
    <circle cx="17.5" cy="17.5" r="17.5" fill="#3077eb" fillOpacity={0.1} />
    <path d="M17.5 9a6.5 6.5 0 0 1 4 11.6V23a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-2.4A6.5 6.5 0 0 1 17.5 9z" stroke="#3077eb" strokeWidth={1.4} fill="none" strokeLinejoin="round" />
    <path d="M14.5 26h6" stroke="#3077eb" strokeWidth={1.4} strokeLinecap="round" />
    <path d="M15.5 23v-3.5M19.5 23v-3.5" stroke="#3077eb" strokeWidth={1.2} strokeLinecap="round" />
  </svg>
);

const CloseIcon = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M12 4L4 12M4 4l8 8" stroke="#aab2bd" strokeWidth={1.5} strokeLinecap="round" />
  </svg>
);

const IconPlaceholder = ({ size = 30 }: { size?: number }) => (
  <span aria-hidden style={{
    display: 'inline-block', width: size, height: size, flexShrink: 0,
    background: 'currentColor', opacity: 0.25, borderRadius: '50%',
  }} />
);

// ─── Icon resolver ────────────────────────────────────────────

function resolveIcon(name: ToastIconName | undefined, size: number): React.ReactNode {
  switch (name) {
    case 'info':        return <InfoIcon size={size} />;
    case 'warning':     return <WarningIcon size={size} />;
    case 'success':     return <SuccessIcon size={size} />;
    case 'danger':      return <DangerIcon size={size} />;
    case 'lightbulb':   return <LightbulbIcon size={size} />;
    default:            return <IconPlaceholder size={size} />;
  }
}

// ─── Component ────────────────────────────────────────────────

export const FAToast = ({
  variant = 'info',
  layout = 'top-bar',
  subject = 'Subject Text',
  body = 'Body Text',
  iconName,
  icon,
  showIcon = true,
  showClose = true,
  onClose,
}: FAToastProps) => {
  const [visible, setVisible] = useState(true);

  const handleClose = () => {
    setVisible(false);
    onClose?.();
  };

  if (!visible) return null;

  // ── info-card layout ─────────────────────────────────────────
  if (layout === 'info-card') {
    const iconNode = icon ?? resolveIcon(iconName ?? 'lightbulb', 35);
    return (
      <div style={{
        display: 'flex',
        borderRadius: 5,
        border: '1px solid #3077eb',
        background: '#fafcff',
        overflow: 'hidden',
      }}>
        <div style={{ width: 8, background: '#3077eb', flexShrink: 0 }} />
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'flex-start',
          gap: 12,
          padding: 20,
        }}>
          {showIcon && (
            <div style={{ width: 35, height: 35, flexShrink: 0 }}>
              {iconNode}
            </div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <p style={{
              fontFamily: "'CS ChatThaiUI', sans-serif",
              fontSize: 15, fontWeight: 400, lineHeight: '23px',
              color: '#2e3642', margin: 0,
            }}>
              {subject}
            </p>
            <p style={{
              fontFamily: "'CS ChatThaiUI', sans-serif",
              fontSize: 13, fontWeight: 400, lineHeight: '21px',
              color: '#646e7a', margin: 0,
            }}>
              {body}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ── top-bar layout ───────────────────────────────────────────
  if (layout === 'top-bar') {
    const color = topBarColors[variant];
    const iconNode = icon ?? resolveIcon(iconName, 30);

    return (
      <div style={{
        width: 600, borderRadius: 6,
        border: `1px solid ${color}`, background: '#fff',
        boxShadow: '0px 3px 5px rgba(0,0,0,0.1)',
        overflow: 'hidden', display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ height: 10, background: color }} />
        <div style={{
          display: 'flex', alignItems: 'center', gap: 16,
          padding: 16, paddingRight: 48, position: 'relative',
        }}>
          {showIcon && iconNode}
          <span style={{
            fontFamily: "'Sarabun', sans-serif",
            fontSize: 18, fontWeight: 400, lineHeight: '24px',
            color: '#000', flex: 1,
          }}>
            {subject}
          </span>
          {showClose && (
            <button type="button" onClick={handleClose} style={{
              position: 'absolute', top: 16, right: 16,
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              display: 'flex', alignItems: 'center',
            }}>
              <CloseIcon />
            </button>
          )}
        </div>
      </div>
    );
  }

  // ── side-bar layout ──────────────────────────────────────────
  const color = sideBarColors[variant];
  const shadow = sideBarShadows[variant];
  const iconNode = icon ?? resolveIcon(iconName, 45);

  return (
    <div style={{
      width: 600, borderRadius: 5,
      border: `1px solid ${color}`, background: '#fff',
      boxShadow: shadow, display: 'flex', overflow: 'hidden',
    }}>
      <div style={{ width: 8, background: color, flexShrink: 0 }} />
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', gap: 15,
        padding: 20, paddingRight: 40, position: 'relative',
      }}>
        {showIcon && iconNode}
        <span style={{
          fontFamily: "'CS ChatThaiUI', sans-serif",
          fontSize: 18, fontWeight: 400, lineHeight: 'normal',
          color: '#2e3642', flex: 1,
        }}>
          {subject}
        </span>
        {showClose && (
          <button type="button" onClick={handleClose} style={{
            position: 'absolute', top: 20, right: 16,
            background: 'none', border: 'none', cursor: 'pointer', padding: 0,
            display: 'flex', alignItems: 'center',
          }}>
            <CloseIcon />
          </button>
        )}
      </div>
    </div>
  );
};
