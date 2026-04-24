'use client';

import { useState, type ReactNode } from 'react';
import { FACheckbox } from './FACheckbox';

// ─── Dialog Box ─────────────────────────────────────────────

export type DialogType = 'success' | 'danger' | 'info';

export interface FADialogBoxProps {
  type?: DialogType;
  title?: string;
  body?: ReactNode;
  cancelLabel?: string;
  confirmLabel?: string;
  onCancel?: () => void;
  onConfirm?: () => void;
  onClose?: () => void;
  showBody?: boolean;
}

const typeBarColors: Record<DialogType, string> = {
  success: '#88c426',
  danger: '#ed5564',
  info: '#2898cb',
};

const confirmButtonStyles: Record<DialogType, { bg: string; border: string }> = {
  success: { bg: '#88c426', border: '#74ac18' },
  danger: { bg: '#ed5564', border: '#da4553' },
  info: { bg: '#2898cb', border: '#1a84b5' },
};

const CloseIcon = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
    <path d="M12 4L4 12M4 4l8 8" stroke="#aab2bd" strokeWidth={1.5} strokeLinecap="round" />
  </svg>
);

export const FADialogBox = ({
  type = 'success',
  title = 'Title Text',
  body = 'Body Text',
  cancelLabel = 'Button',
  confirmLabel = 'Button',
  onCancel,
  onConfirm,
  onClose,
  showBody = true,
}: FADialogBoxProps) => {
  const confirm = confirmButtonStyles[type];

  return (
    <div style={{
      borderRadius: 16,
      border: '1px solid #ccd0d9',
      overflow: 'hidden',
      width: 600,
    }}>
      {/* Type bar */}
      <div style={{ height: 10, background: typeBarColors[type], borderRadius: '5px 5px 0 0' }} />
      {/* Dialog background */}
      <div style={{
        background: '#fff',
        borderRadius: '0 0 5px 5px',
        boxShadow: '0px 3px 10px rgba(0,0,0,0.1)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: showBody ? '30px 20px 8px' : '40px 20px 8px',
        gap: 40,
        position: 'relative',
      }}>
        {/* Text content */}
        <div style={{
          width: 560,
          display: 'flex',
          flexDirection: 'column',
          gap: showBody ? 12 : 0,
          alignItems: 'center',
          textAlign: 'center',
          paddingBottom: showBody ? 0 : 8,
        }}>
          <p style={{
            fontFamily: 'Prompt, sans-serif', fontSize: 20, fontWeight: 400,
            lineHeight: '30px', letterSpacing: '0.1px', color: '#2898cb',
            margin: 0, width: '100%',
          }}>
            {title}
          </p>
          {showBody && (
            <p style={{
              fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500,
              lineHeight: '22px', color: '#000',
              margin: 0, width: '100%',
            }}>
              {body}
            </p>
          )}
        </div>
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          style={{
            position: 'absolute', top: 20, right: 16,
            background: 'none', border: 'none', cursor: 'pointer', padding: 0,
          }}
        >
          <CloseIcon />
        </button>
        {/* Button area */}
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 1, background: '#e6e9ee' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8 }}>
            <button
              type="button"
              onClick={onCancel}
              style={{
                width: 140, height: 30, borderRadius: 6,
                border: '1px solid #ccd0d9', background: '#fff',
                fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500,
                color: '#434a54', cursor: 'pointer', textAlign: 'center',
              }}
            >
              {cancelLabel}
            </button>
            <button
              type="button"
              onClick={onConfirm}
              style={{
                width: 140, height: 30, borderRadius: 6,
                border: `1px solid ${confirm.border}`, background: confirm.bg,
                fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500,
                color: '#fff', cursor: 'pointer', textAlign: 'center',
              }}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Dialog Box with Input ──────────────────────────────────

export interface FADialogBoxInputProps {
  title?: string;
  label?: string;
  placeholder?: string;
  cancelLabel?: string;
  confirmLabel?: string;
  onCancel?: () => void;
  onConfirm?: () => void;
  onClose?: () => void;
}

export const FADialogBoxInput = ({
  title = 'Title Text',
  label = 'Body Text:',
  placeholder = '',
  cancelLabel = 'Button',
  confirmLabel = 'Button',
  onCancel,
  onConfirm,
  onClose,
}: FADialogBoxInputProps) => (
  <div style={{
    borderRadius: 16,
    border: '1px solid #ccd0d9',
    overflow: 'hidden',
    width: 600,
  }}>
    <div style={{ height: 10, background: '#88c426', borderRadius: '5px 5px 0 0' }} />
    <div style={{
      background: '#fff',
      borderRadius: '0 0 5px 5px',
      boxShadow: '0px 3px 10px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '30px 20px 8px',
      gap: 40,
      position: 'relative',
    }}>
      <button
        type="button"
        onClick={onClose}
        style={{
          position: 'absolute', top: 20, right: 16,
          background: 'none', border: 'none', cursor: 'pointer', padding: 0,
        }}
      >
        <CloseIcon />
      </button>
      <div style={{ width: 560, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
        <p style={{
          fontFamily: 'Prompt, sans-serif', fontSize: 20, fontWeight: 400,
          lineHeight: '30px', letterSpacing: '0.1px', color: '#2898cb',
          margin: 0, width: '100%', textAlign: 'center',
        }}>
          {title}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
          <span style={{
            fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500,
            lineHeight: '22px', color: '#000', width: 150,
          }}>
            {label}
          </span>
          <input
            type="text"
            placeholder={placeholder}
            style={{
              width: 320, height: 30, borderRadius: 6,
              border: '1px solid #ccd0d9', background: '#fff',
              padding: '0 8px', fontFamily: 'Sarabun, sans-serif',
              fontSize: 14, outline: 'none',
            }}
          />
        </div>
      </div>
      <div style={{ width: 560, display: 'flex', flexDirection: 'column' }}>
        <div style={{ height: 1, background: '#e6e9ee' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8 }}>
          <button
            type="button"
            onClick={onCancel}
            style={{
              width: 140, height: 30, borderRadius: 6,
              border: '1px solid #ccd0d9', background: '#fff',
              fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500,
              color: '#434a54', cursor: 'pointer', textAlign: 'center',
            }}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            style={{
              width: 140, height: 30, borderRadius: 6,
              border: '1px solid #74ac18', background: '#88c426',
              fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500,
              color: '#fff', cursor: 'pointer', textAlign: 'center',
            }}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  </div>
);

// ─── Print Modal ────────────────────────────────────────────

export interface PrintModalOption {
  label: string;
  checked: boolean;
}

export interface PrintModalSection {
  topic: string;
  showInfo?: boolean;
  options: PrintModalOption[];
}

export interface FAPrintModalProps {
  docNo?: string;
  sections?: PrintModalSection[];
  cancelLabel?: string;
  confirmLabel?: string;
  onCancel?: () => void;
  onConfirm?: () => void;
  onClose?: () => void;
}

const InfoIcon = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="7" stroke="#2898cb" strokeWidth={1} />
    <path d="M8 7v4M8 5v1" stroke="#2898cb" strokeWidth={1.2} strokeLinecap="round" />
  </svg>
);

export const FAPrintModal = ({
  docNo = 'Doc No.',
  sections = [
    { topic: 'หัวข้อ:', showInfo: true, options: [{ label: 'Body text', checked: false }, { label: 'Body text', checked: false }] },
    { topic: 'หัวข้อ:', showInfo: true, options: [{ label: 'Body text', checked: false }] },
  ],
  cancelLabel = 'ยกเลิก',
  confirmLabel = 'พิมพ์',
  onCancel,
  onConfirm,
  onClose,
}: FAPrintModalProps) => (
  <div style={{
    background: '#fff',
    border: '1px solid #ccd0d9',
    borderRadius: 16,
    boxShadow: '0px 3px 10px rgba(0,0,0,0.1)',
    width: 600,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px 20px 0',
    position: 'relative',
  }}>
    {/* Close button */}
    <button
      type="button"
      onClick={onClose}
      style={{
        position: 'absolute', top: 19, right: 17,
        background: 'none', border: 'none', cursor: 'pointer', padding: 0,
      }}
    >
      <CloseIcon />
    </button>
    {/* Title */}
    <div style={{ width: '100%' }}>
      <p style={{
        fontFamily: 'Prompt, sans-serif', fontSize: 24, fontWeight: 400,
        lineHeight: '36px', letterSpacing: '0.1px', color: '#2898cb', margin: 0,
      }}>
        พิมพ์เอกสาร {docNo}
      </p>
    </div>
    {/* Content */}
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, padding: '20px 0' }}>
      {sections.map((section, i) => (
        <div key={i} style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
          <div style={{
            display: 'flex', gap: 4, alignItems: 'center', height: 30, width: 180, flexShrink: 0,
          }}>
            <span style={{
              fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500,
              lineHeight: '22px', color: '#000',
            }}>
              {section.topic}
            </span>
            {section.showInfo && <InfoIcon />}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {section.options.map((opt, j) => (
              <div key={j} style={{ display: 'flex', gap: 8, alignItems: 'center', height: 30 }}>
                <FACheckbox checked={opt.checked} />
                <span style={{
                  fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500,
                  lineHeight: '22px', color: '#000',
                }}>
                  {opt.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
    {/* Footer */}
    <div style={{ width: '100%', paddingTop: 20 }}>
      <div style={{ height: 1, background: '#e6e9ee' }} />
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', alignItems: 'center', padding: '8px 0' }}>
        <button
          type="button"
          onClick={onCancel}
          style={{
            width: 140, height: 30, borderRadius: 6,
            border: '1px solid #e6e9ee', background: '#fff',
            fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500,
            color: '#aab2bd', cursor: 'pointer', textAlign: 'center',
          }}
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          style={{
            width: 140, height: 30, borderRadius: 6,
            border: '1px solid #1a84b5', background: '#2898cb',
            fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500,
            color: '#fff', cursor: 'pointer', textAlign: 'center',
          }}
        >
          {confirmLabel}
        </button>
      </div>
    </div>
  </div>
);

// ─── Onboarding Modal ───────────────────────────────────────

export interface FAOnboardingModalProps {
  headline?: string;
  bodyText?: string;
  imageSrc?: string;
  totalSlides?: number;
  currentSlide?: number;
  checkboxLabel?: string;
  buttonLabel?: string;
  onButton?: () => void;
  onClose?: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

const ChevronLeft = () => (
  <svg width={15} height={24} viewBox="0 0 15 24" fill="none">
    <path d="M13 2L3 12l10 10" stroke="#434a54" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronRight = () => (
  <svg width={15} height={24} viewBox="0 0 15 24" fill="none">
    <path d="M2 2l10 10L2 22" stroke="#434a54" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const FAOnboardingModal = ({
  headline = 'Headline',
  bodyText = 'Body text',
  imageSrc,
  totalSlides = 3,
  currentSlide = 0,
  checkboxLabel = 'Body text',
  buttonLabel = 'Button',
  onButton,
  onClose,
  onPrev,
  onNext,
}: FAOnboardingModalProps) => (
  <div style={{
    background: '#fff',
    border: '1px solid #ccd0d9',
    borderRadius: 16,
    boxShadow: '0px 3px 10px rgba(0,0,0,0.1)',
    width: 740,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    position: 'relative',
  }}>
    {/* Header */}
    <div style={{
      width: '100%', padding: '35px 20px 25px',
      display: 'flex', flexDirection: 'column', gap: 15, alignItems: 'center',
    }}>
      <p style={{
        fontFamily: 'Prompt, sans-serif', fontSize: 24, fontWeight: 400,
        lineHeight: '36px', letterSpacing: '0.1px', color: '#2898cb',
        margin: 0, textAlign: 'center', width: '100%',
      }}>
        {headline}
      </p>
      <p style={{
        fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500,
        lineHeight: '22px', color: '#000',
        margin: 0, textAlign: 'center', width: '100%',
      }}>
        {bodyText}
      </p>
    </div>
    {/* Close button */}
    <button
      type="button"
      onClick={onClose}
      style={{
        position: 'absolute', top: 20, right: 16,
        background: 'none', border: 'none', cursor: 'pointer', padding: 0,
      }}
    >
      <CloseIcon />
    </button>
    {/* Image area */}
    <div style={{ position: 'relative', width: 575, height: 318 }}>
      {imageSrc ? (
        <img src={imageSrc} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        <div style={{
          width: '100%', height: '100%', background: '#f0f1f3',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width={64} height={64} viewBox="0 0 64 64" fill="none">
            <rect x="8" y="12" width="48" height="40" rx="4" stroke="#ccd0d9" strokeWidth={2} />
            <circle cx="22" cy="26" r="5" stroke="#ccd0d9" strokeWidth={2} />
            <path d="M8 40l14-10 10 8 12-14 12 10" stroke="#ccd0d9" strokeWidth={2} strokeLinejoin="round" />
          </svg>
        </div>
      )}
      {/* Navigation arrows */}
      <button
        type="button"
        onClick={onPrev}
        style={{
          position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)',
          background: 'none', border: 'none', cursor: 'pointer', padding: 4,
        }}
      >
        <ChevronLeft />
      </button>
      <button
        type="button"
        onClick={onNext}
        style={{
          position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
          background: 'none', border: 'none', cursor: 'pointer', padding: 4,
        }}
      >
        <ChevronRight />
      </button>
    </div>
    {/* Dots indicator */}
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center', height: 35 }}>
      {Array.from({ length: totalSlides }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 10, height: 10, borderRadius: '50%',
            background: i === currentSlide ? '#2898cb' : '#ccd0d9',
          }}
        />
      ))}
    </div>
    {/* Bottom section */}
    <div style={{ width: '100%', padding: '0 20px' }}>
      <div style={{ height: 1, background: '#e6e9ee' }} />
      <div style={{ display: 'flex', alignItems: 'center', padding: '20px 0', gap: 20 }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8 }}>
          <FACheckbox checked={false} />
          <span style={{
            fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500,
            lineHeight: '22px', color: '#000',
          }}>
            {checkboxLabel}
          </span>
        </div>
        <button
          type="button"
          onClick={onButton}
          style={{
            width: 140, height: 30, borderRadius: 6,
            border: '1px solid #1a84b5', background: '#2898cb',
            fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500,
            color: '#fff', cursor: 'pointer', textAlign: 'center',
          }}
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  </div>
);
