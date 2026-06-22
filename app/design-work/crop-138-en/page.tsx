'use client';

import { useEffect, useState } from 'react';
import {
  FASurveyModal,
  type FASurveyOption,
} from '../../../src/components/FASurveyModal';

// ─────────────────────────────────────────────────────────────
// CROP-138 — Package Selection Page Update (English version)
//
// English copy sourced from: https://flowaccount.com/en/pricing
// Source of original: app/design-work/crop-138/page.tsx
// ─────────────────────────────────────────────────────────────

const fontH = "'Prompt', sans-serif";
const fontThai = "'CS ChatThaiUI', Sarabun, sans-serif";
const fontSarabun = "'Sarabun', sans-serif";
const font = fontThai;

const tokens = {
  brand: '#3077eb',
  textPrimary: '#353d48',
  textPrimaryDark: '#2e3642',
  textSecondary: '#646e7a',
  textSubtle: '#2d3643',
  borderLight: '#cfd4de',
  bgGrey: '#f8f9fb',
  toggleActive: '#007af3',
  toggleInactive: '#353d48',
  toggleDisabled: '#9a9ea3',
  tagOrange: '#f9a800',
  appFlowAccount: '#2898cb',
  appMobilePOS: '#9a99ff',
  appPayroll: '#06b189',
  appAutoKey: '#ff84a0',
} as const;

const resetCSS = `
  .crop138-page svg {
    display: inline !important;
    box-sizing: content-box !important;
  }
`;

// ─── Icons ────────────────────────────────────────────────────

const CheckIcon = ({ color = tokens.appFlowAccount }: { color?: string }) => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
    <path
      d="M3 8.5l3 3 7-7"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

const TicketIcon = () => (
  <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
    <path
      d="M3 7v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1zM7 6v8M13 6v8"
      stroke="#2898cb"
      strokeWidth={1.4}
      fill="none"
    />
  </svg>
);

const ChevronRight = () => (
  <svg width={14} height={14} viewBox="0 0 14 14" fill="none" style={{ marginLeft: 4 }}>
    <path
      d="M5 3l4 4-4 4"
      stroke="#2898cb"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

const FlowAccountLogo = () => (
  <div
    style={{
      width: 20, height: 20, borderRadius: 4,
      background: 'linear-gradient(135deg, #2898cb 0%, #5dade2 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontFamily: fontH, fontSize: 12, fontWeight: 700, flexShrink: 0,
    }}
  >
    F
  </div>
);

const MobilePOSLogo = () => (
  <div
    style={{
      width: 20, height: 20, borderRadius: 4,
      background: 'linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontFamily: fontH, fontSize: 11, fontWeight: 700, flexShrink: 0,
    }}
  >
    M
  </div>
);

const PayrollLogo = () => (
  <div
    style={{
      width: 20, height: 20, borderRadius: 4,
      background: 'linear-gradient(135deg, #88c426 0%, #b4d878 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontFamily: fontH, fontSize: 12, fontWeight: 700, flexShrink: 0,
    }}
  >
    P
  </div>
);

const AutoKeyLogo = () => (
  <div
    style={{
      width: 20, height: 20, borderRadius: 4,
      background: 'linear-gradient(135deg, #f6bb42 0%, #ffd180 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontFamily: fontH, fontSize: 11, fontWeight: 700, flexShrink: 0,
    }}
  >
    A
  </div>
);

const StoreBadge = ({ label }: { label: string }) => (
  <div
    style={{
      height: 24, padding: '0 10px',
      background: '#000', color: '#fff', borderRadius: 4,
      fontFamily: font, fontSize: 9, display: 'flex', alignItems: 'center',
    }}
  >
    {label}
  </div>
);

// ─── Google Reviews row (V1 only) ────────────────────────────

const StarFilled = () => (
  <svg width={18.4} height={18.4} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2.5l2.9 6.4 7 .6-5.3 4.6 1.6 6.9L12 17.3l-6.2 3.7 1.6-6.9L2.1 9.5l7-.6L12 2.5z"
      fill="#f9a800"
    />
  </svg>
);

const GoogleLogo = () => (
  <svg width={24} height={24} viewBox="0 0 48 48" fill="none">
    <path d="M44 24c0-1.4-.1-2.8-.4-4.1H24v8.2h11.3c-.5 2.6-2 4.8-4.2 6.3v5.2h6.8C42 35.7 44 30.3 44 24z" fill="#4285f4" />
    <path d="M24 44c5.7 0 10.5-1.9 14-5.1l-6.8-5.2c-1.9 1.3-4.3 2-7.2 2-5.5 0-10.2-3.7-11.9-8.7H5.1v5.4C8.6 39.5 15.7 44 24 44z" fill="#34a853" />
    <path d="M12.1 27c-.4-1.3-.7-2.6-.7-4s.2-2.7.7-4v-5.4H5.1C3.7 16.3 3 20 3 24s.7 7.7 2.1 10.4l7-5.4z" fill="#fbbc05" />
    <path d="M24 11.4c3.1 0 5.8 1.1 8 3.1l6-6C34.5 4.9 29.7 3 24 3 15.7 3 8.6 7.5 5.1 13.6l7 5.4C13.8 14 18.5 11.4 24 11.4z" fill="#ea4335" />
  </svg>
);

const GoogleReviewsRow = () => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 5,
      marginTop: 30,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
      {Array.from({ length: 5 }).map((_, i) => <StarFilled key={i} />)}
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <span
        style={{
          fontFamily: fontSarabun,
          fontWeight: 400,
          fontSize: 14,
          color: tokens.textSecondary,
          whiteSpace: 'nowrap',
        }}
      >
        4.9/5 from over 2,000+ reviews on
      </span>
      <GoogleLogo />
    </div>
  </div>
);

// ─── Pill / segmented switch ──────────────────────────────────

interface PackageSwitchProps {
  options: { id: string; label: string; badge?: string }[];
  value: string;
  onChange: (id: string) => void;
}

const PackageSwitch = ({ options, value, onChange }: PackageSwitchProps) => (
  <div
    style={{
      display: 'inline-flex',
      background: '#fff',
      border: `1px solid ${tokens.borderLight}`,
      borderRadius: 30,
      padding: 2,
      alignItems: 'center',
      position: 'relative',
    }}
  >
    {options.map((opt) => {
      const active = opt.id === value;
      const inactiveColor = opt.id === '2y' ? tokens.toggleDisabled : tokens.toggleInactive;
      return (
        <button
          key={opt.id}
          onClick={() => onChange(opt.id)}
          style={{
            position: 'relative',
            width: 138,
            height: 38,
            border: 'none',
            background: active ? tokens.toggleActive : 'transparent',
            color: active ? '#fff' : inactiveColor,
            opacity: !active && opt.id === 'monthly' ? 0.5 : 1,
            fontFamily: fontH,
            fontWeight: 500,
            fontSize: 20,
            borderRadius: 30,
            cursor: 'pointer',
            transition: 'background 0.15s',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 0,
          }}
        >
          {opt.label}
          {opt.badge && (
            <span
              style={{
                position: 'absolute',
                top: -30,
                left: '50%',
                transform: 'translateX(-50%)',
                fontFamily: fontH,
                color: tokens.tagOrange,
                whiteSpace: 'nowrap',
                pointerEvents: 'none',
                lineHeight: 1,
              }}
            >
              <span style={{ fontWeight: 500, fontSize: 15 }}>Save </span>
              <span style={{ fontWeight: 500, fontSize: 20 }}>17%</span>
              <span style={{ fontWeight: 500, fontSize: 15 }}>+</span>
            </span>
          )}
        </button>
      );
    })}
  </div>
);

// ─── Inline tag ───────────────────────────────────────────────

const InlineTag = ({ label, color = tokens.tagOrange }: { label: string; color?: string }) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: fontH,
      fontWeight: 500,
      fontSize: 13,
      lineHeight: 1,
      color: '#fff',
      background: color,
      padding: '4px 10px',
      borderRadius: 5,
      verticalAlign: 'middle',
      height: 20,
      boxSizing: 'border-box',
    }}
  >
    {label}
  </span>
);

const NewBadge = () => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: fontH,
      fontWeight: 500,
      fontSize: 15,
      lineHeight: 1,
      color: '#fff',
      background: tokens.tagOrange,
      padding: '0 10px',
      borderRadius: 5,
      height: 20,
      marginLeft: 8,
      verticalAlign: 'middle',
    }}
  >
    New!
  </span>
);

// ─── Section block ────────────────────────────────────────────

type Feature = { text: string; isNew?: boolean; muted?: boolean };
type Section = {
  title: string;
  subtitle?: string;
  logo: React.ReactNode;
  appColor?: string;
  features: Feature[];
  showStoreBadges?: boolean;
};

const appColorByTitle: Record<string, string> = {
  FlowAccount: tokens.appFlowAccount,
  MobilePOS: tokens.appMobilePOS,
  Payroll: tokens.appPayroll,
  AutoKey: tokens.appAutoKey,
};

const SectionBlock = ({ section }: { section: Section }) => {
  const checkColor = section.appColor ?? appColorByTitle[section.title] ?? tokens.appFlowAccount;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        {section.logo}
        <span
          style={{
            fontFamily: fontH,
            fontWeight: 500,
            fontSize: 16,
            color: tokens.textPrimary,
            lineHeight: 1,
          }}
        >
          {section.title}
        </span>
      </div>
      {section.subtitle && (
        <div
          style={{
            fontFamily: fontThai,
            fontSize: 16,
            color: tokens.textSecondary,
            lineHeight: '22px',
          }}
        >
          {section.subtitle}
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {section.features.map((f, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <div style={{ paddingTop: 3 }}>
              <CheckIcon color={checkColor} />
            </div>
            <span
              style={{
                fontFamily: fontThai,
                fontSize: 15,
                lineHeight: '22px',
                color: f.muted ? '#aab2bd' : tokens.textSecondary,
                flex: 1,
              }}
            >
              {f.text}
              {f.isNew && <NewBadge />}
            </span>
          </div>
        ))}
      </div>
      {section.showStoreBadges && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            <StoreBadge label="App Store" />
            <StoreBadge label="Google Play" />
          </div>
          <StoreBadge label="AppGallery" />
        </div>
      )}
    </div>
  );
};

// ─── Package card ─────────────────────────────────────────────

interface PackageCardProps {
  subtitle: string;
  name: string;
  nameTag?: { label: string; color?: string };
  wasPrice?: string;
  wasPriceUnit?: string;
  price: string;
  priceUnit?: string;
  pricePrefix?: string;
  priceSuffix?: string;
  annualNote?: string;
  savingsLabel?: string;
  ctaLabel: string;
  ctaVariant?: CTAVariant;
  secondaryCtaLabel?: string;
  secondaryCtaVariant?: CTAVariant;
  highlight?: boolean;
  highlightLabel?: string;
  reserveOptionalSlots?: boolean;
  sections: Section[];
}

type CTAVariant = 'outline-brand' | 'filled-brand' | 'outline-secondary' | 'outline-tertiary';

const ctaStyles: Record<CTAVariant, { bg: string; border: string; color: string }> = {
  'outline-brand':     { bg: '#fff',         border: tokens.brand,           color: tokens.brand },
  'filled-brand':      { bg: tokens.brand,   border: tokens.brand,           color: '#fff' },
  'outline-secondary': { bg: '#fff',         border: tokens.textSecondary,   color: tokens.textSecondary },
  'outline-tertiary':  { bg: '#fff',         border: tokens.borderLight,     color: tokens.textSecondary },
};

const PackageCTA = ({
  label,
  variant = 'outline-brand',
}: {
  label: string;
  variant?: CTAVariant;
}) => {
  const s = ctaStyles[variant];
  return (
    <button
      style={{
        width: 140,
        height: 40,
        borderRadius: 5,
        border: `1px solid ${s.border}`,
        background: s.bg,
        color: s.color,
        fontFamily: fontThai,
        fontSize: 16,
        fontWeight: 500,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {label}
    </button>
  );
};

const PackageCard = ({
  subtitle,
  name,
  nameTag,
  wasPrice,
  wasPriceUnit,
  price,
  priceUnit,
  pricePrefix,
  priceSuffix,
  annualNote,
  savingsLabel,
  ctaLabel,
  ctaVariant = 'outline-brand',
  secondaryCtaLabel,
  secondaryCtaVariant = 'outline-secondary',
  highlight = false,
  highlightLabel,
  reserveOptionalSlots = false,
  sections,
}: PackageCardProps) => (
  <div
    style={{
      width: 290,
      borderRadius: 8,
      border: `1px solid ${highlight ? tokens.brand : tokens.borderLight}`,
      background: '#fff',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      boxShadow: highlight
        ? `0 4px 24px 0 ${tokens.brand}33`
        : '0 1px 4px 0 rgba(0,0,0,0.06)',
      flexShrink: 0,
    }}
  >
    {/* Highlight ribbon */}
    {highlight ? (
      <div
        style={{
          background: tokens.brand,
          height: 32,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: fontH,
          fontWeight: 600,
          fontSize: 13,
          color: '#fff',
          letterSpacing: 1,
        }}
      >
        {highlightLabel}
      </div>
    ) : (
      <div style={{ height: 32 }} />
    )}

    {/* Card header */}
    <div style={{ padding: '20px 20px 0' }}>
      <div
        style={{
          fontFamily: fontSarabun,
          fontWeight: 500,
          fontSize: 14,
          color: tokens.textSecondary,
          marginBottom: 4,
        }}
      >
        {subtitle}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span
          style={{
            fontFamily: fontH,
            fontWeight: 600,
            fontSize: 22,
            color: tokens.textPrimaryDark,
            lineHeight: 1,
          }}
        >
          {name}
        </span>
        {nameTag && (
          <InlineTag label={nameTag.label} color={nameTag.color ?? tokens.tagOrange} />
        )}
      </div>

      {/* Was-price row (V1 annual tabs) */}
      {wasPrice ? (
        <div
          style={{
            marginTop: 12,
            fontFamily: fontH,
            fontSize: 14,
            color: tokens.textSecondary,
            textDecoration: 'line-through',
          }}
        >
          {wasPrice} <span style={{ fontSize: 12 }}>{wasPriceUnit}</span>
        </div>
      ) : reserveOptionalSlots ? (
        <div style={{ marginTop: 12, height: 21 }} />
      ) : null}

      {/* Price row */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: wasPrice ? 2 : 12 }}>
        {pricePrefix && (
          <span style={{ fontFamily: fontH, fontSize: 14, color: tokens.textSecondary }}>
            {pricePrefix}
          </span>
        )}
        <span
          style={{
            fontFamily: fontH,
            fontWeight: 700,
            fontSize: 32,
            color: highlight ? tokens.brand : tokens.textPrimaryDark,
            lineHeight: 1,
          }}
        >
          {price}
        </span>
        {priceUnit && (
          <span
            style={{
              fontFamily: fontH,
              fontSize: 14,
              color: tokens.textSecondary,
              alignSelf: 'flex-end',
              paddingBottom: 3,
            }}
          >
            {priceUnit}
          </span>
        )}
        {priceSuffix && (
          <span
            style={{
              fontFamily: fontH,
              fontSize: 14,
              color: tokens.textSecondary,
              alignSelf: 'flex-end',
              paddingBottom: 3,
            }}
          >
            {priceSuffix}
          </span>
        )}
      </div>

      {/* V1 only: orange savings label */}
      {savingsLabel ? (
        <div
          style={{
            marginTop: 6,
            fontFamily: fontH,
            fontWeight: 500,
            fontSize: 15,
            color: tokens.tagOrange,
          }}
        >
          {savingsLabel}
        </div>
      ) : reserveOptionalSlots ? (
        <div style={{ marginTop: 6, height: 22 }} />
      ) : null}

      {/* Annual note */}
      {annualNote && (
        <div
          style={{
            marginTop: 4,
            fontFamily: fontSarabun,
            fontSize: 12,
            color: tokens.textSecondary,
          }}
        >
          {annualNote}
        </div>
      )}

      {/* CTA area */}
      <div
        style={{
          marginTop: 16,
          marginBottom: 20,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 8,
        }}
      >
        <PackageCTA label={ctaLabel} variant={ctaVariant} />
        {secondaryCtaLabel ? (
          <PackageCTA label={secondaryCtaLabel} variant={secondaryCtaVariant} />
        ) : reserveOptionalSlots ? (
          <div style={{ height: 40 }} />
        ) : null}
      </div>
    </div>

    {/* Feature area — gray bg */}
    <div
      style={{
        background: tokens.bgGrey,
        padding: '20px 20px 50px',
        display: 'flex',
        flexDirection: 'column',
        gap: 50,
        flex: 1,
      }}
    >
      {sections.map((s, i) => (
        <SectionBlock key={i} section={s} />
      ))}
    </div>
  </div>
);

// ─── Feature data (English) ───────────────────────────────────

const freeSections: Section[] = [
  {
    title: 'FlowAccount',
    logo: <FlowAccountLogo />,
    features: [
      { text: '1 user' },
      { text: 'Standard document templates' },
      { text: 'Unlimited document creation' },
      { text: 'Manage unlimited products and contacts' },
      { text: 'Sales and output tax reports' },
      { text: 'Business overview dashboard' },
      { text: 'iOS and Android mobile application' },
    ],
    showStoreBadges: true,
  },
  {
    title: 'MobilePOS',
    logo: <MobilePOSLogo />,
    features: [
      { text: '1 user' },
      { text: 'Start selling instantly with the FlowAccount app' },
      { text: 'Create cash bills and receipt' },
      { text: 'Support receipt printing via thermal printers' },
      { text: 'Effortlessly review your store\'s sales reports' },
    ],
  },
  {
    title: 'Payroll',
    logo: <PayrollLogo />,
    features: [
      { text: '1 user' },
      { text: 'Calculate and prepare payroll' },
      { text: 'Help calculate withholding tax and social security' },
      { text: 'Manage departments and employee records' },
    ],
  },
];

const standardSections: Section[] = [
  {
    title: 'FlowAccount',
    subtitle: 'Everything in Free Plan',
    logo: <FlowAccountLogo />,
    features: [
      { text: '1 user' },
      { text: 'Bank Reconcile' },
      { text: 'Collect online payments by Stripe' },
      { text: 'Import sales reports' },
      { text: 'Send e-Tax Invoice by Time Stamp' },
      { text: 'Support multiple currencies' },
      { text: 'Record expenses and generate withholding tax documents' },
      { text: 'Submit withholding tax online and manage VAT' },
      { text: 'Manage assets and depreciation' },
      { text: 'Real-time financial statements' },
    ],
  },
  {
    title: 'MobilePOS',
    subtitle: 'Everything in Free Plan',
    logo: <MobilePOSLogo />,
    features: [
      { text: '1 user' },
      { text: 'Accept credit card payments through Stripe' },
      { text: 'Automatically manage your accounts, working seamlessly with accountants' },
      { text: 'Create and share full tax-invoice (Unlimited)' },
      { text: 'Supports KBank\'s dynamic QR scanning for payments' },
    ],
  },
  {
    title: 'Payroll',
    subtitle: 'Everything in Free Plan',
    logo: <PayrollLogo />,
    features: [
      { text: '1 user' },
      { text: 'Calculate and prepare payroll' },
      { text: 'Help calculate withholding tax and social security' },
      { text: 'Manage departments and employee records' },
    ],
  },
  {
    title: 'AutoKey',
    logo: <AutoKeyLogo />,
    features: [
      { text: '1 user' },
      { text: 'Scan and extract data from receipts with OCR — 100 documents/month' },
    ],
  },
];

const proSections: Section[] = [
  {
    title: 'FlowAccount',
    subtitle: 'Everything in Standard Plan',
    logo: <FlowAccountLogo />,
    features: [
      { text: 'Unlimited users with user roles & permissions settings' },
      { text: 'Generate all types of sales documents' },
      { text: 'Create a payment schedule' },
      { text: 'Manage Inventory' },
      { text: 'Create purchase orders and receive inventory' },
      { text: 'Track average purchase and selling prices' },
      { text: 'Support multiple units' },
      { text: 'Partial payments, deposits, and delivery goods' },
    ],
  },
  {
    title: 'MobilePOS',
    subtitle: 'Everything in Standard Plan',
    logo: <MobilePOSLogo />,
    features: [
      { text: 'Unlimited users' },
      { text: 'Create and manage product stock efficiently' },
      { text: 'Support barcode scanning on products through your mobile camera' },
      { text: 'Full analytics reports for Top product and Sales by staff' },
    ],
  },
  {
    title: 'Payroll',
    subtitle: 'Everything in Standard Plan',
    logo: <PayrollLogo />,
    features: [
      { text: 'Calculate and prepare payroll' },
      { text: 'Help calculate withholding tax and social security' },
      { text: 'Manage departments and employee records' },
    ],
  },
  {
    title: 'AutoKey',
    logo: <AutoKeyLogo />,
    features: [
      { text: 'Scan and extract data from receipts with OCR — 100 documents/month' },
    ],
  },
];

const proBusinessSections: Section[] = [
  {
    title: 'FlowAccount',
    subtitle: 'Everything in Pro Plan',
    logo: <FlowAccountLogo />,
    features: [
      { text: 'Manage multiple warehouses' },
      { text: 'Connect your e-Commerce stores and auto-sync orders to your account' },
      { text: 'Lazada' },
      { text: 'Shopee' },
      { text: 'TikTok Shop', isNew: true },
      { text: 'FoodStory' },
      { text: 'SilomPOS' },
      { text: 'Readyplanet', isNew: true },
    ],
  },
  {
    title: 'MobilePOS',
    subtitle: 'Everything in Pro Plan',
    logo: <MobilePOSLogo />,
    features: [
      { text: 'Unlimited users' },
      { text: 'Support on holding orders' },
      { text: 'Create and manage product stock efficiently' },
      { text: 'Support barcode scanning on products through your mobile camera' },
      { text: 'Full analytics reports for Top product and Sales by staff' },
    ],
  },
  {
    title: 'Payroll',
    subtitle: 'Everything in Pro Plan',
    logo: <PayrollLogo />,
    features: [
      { text: 'Send payslips and 50 Tawi by email in batch' },
      { text: 'Prepare files for withholding tax (P.N.D. 1 and P.N.D. 1 kor) and social security online submission' },
      { text: 'Support banks payroll templates (KBank, SCB, Krungsri)' },
    ],
  },
  {
    title: 'AutoKey',
    logo: <AutoKeyLogo />,
    features: [
      { text: 'Scan and extract data from receipts with OCR — Unlimited/month' },
      { text: 'Support for itemized expenses', isNew: true },
    ],
  },
];

// ─── Survey config (Control only) ────────────────────────────

const ReasonIcons = {
  Table: () => (
    <svg width={40} height={40} viewBox="0 0 40 40" fill="none">
      <rect x="8" y="10" width="24" height="20" rx="2" stroke="#2898cb" strokeWidth={1.6} fill="none" />
      <path d="M8 16h24M8 22h24M16 10v20M24 10v20" stroke="#2898cb" strokeWidth={1.4} />
    </svg>
  ),
  Missing: () => (
    <svg width={40} height={40} viewBox="0 0 40 40" fill="none">
      <rect x="9" y="9" width="22" height="22" rx="2" stroke="#2898cb" strokeWidth={1.6} fill="none" />
      <path d="M14 16h12M14 20h8M14 24h10" stroke="#2898cb" strokeWidth={1.4} strokeLinecap="round" />
      <circle cx="29" cy="29" r="6" fill="#fff" stroke="#2898cb" strokeWidth={1.6} />
      <path d="M26 29h6" stroke="#2898cb" strokeWidth={1.6} strokeLinecap="round" />
    </svg>
  ),
  Unclear: () => (
    <svg width={40} height={40} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="11" stroke="#2898cb" strokeWidth={1.6} fill="none" />
      <path d="M16 17a4 4 0 1 1 5.5 3.7c-1 .4-1.5 1-1.5 2.3" stroke="#2898cb" strokeWidth={1.6} strokeLinecap="round" fill="none" />
      <circle cx="20" cy="27" r="1.2" fill="#2898cb" />
    </svg>
  ),
  Expensive: () => (
    <svg width={40} height={40} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="11" stroke="#2898cb" strokeWidth={1.6} fill="none" />
      <path d="M23 16h-4.5a2 2 0 0 0 0 4h3a2 2 0 0 1 0 4H17M20 14v2M20 24v2" stroke="#2898cb" strokeWidth={1.6} strokeLinecap="round" fill="none" />
    </svg>
  ),
  NeedTime: () => (
    <svg width={40} height={40} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="11" stroke="#2898cb" strokeWidth={1.6} fill="none" />
      <path d="M20 13v8l5 3" stroke="#2898cb" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  ),
  Other: () => (
    <svg width={40} height={40} viewBox="0 0 40 40" fill="none">
      <circle cx="13" cy="20" r="2" fill="#2898cb" />
      <circle cx="20" cy="20" r="2" fill="#2898cb" />
      <circle cx="27" cy="20" r="2" fill="#2898cb" />
    </svg>
  ),
};

const surveyOptions: FASurveyOption[] = [
  { id: 'table-hard',  label: 'The comparison table is hard to understand', icon: <ReasonIcons.Table /> },
  { id: 'missing',     label: 'Features I need are missing',                 icon: <ReasonIcons.Missing /> },
  { id: 'unclear',     label: 'Pricing is unclear',                          icon: <ReasonIcons.Unclear /> },
  { id: 'expensive',   label: 'Price is too expensive',                      icon: <ReasonIcons.Expensive /> },
  { id: 'need-time',   label: 'I need more time to decide',                  icon: <ReasonIcons.NeedTime /> },
  {
    id: 'other',
    label: 'Other',
    icon: <ReasonIcons.Other />,
    requiresInput: true,
    inputLabel: 'Please specify your reason:',
    inputRequired: true,
    inputPlaceholder: 'Please share your reason to help us improve',
  },
];

// ─── Page ─────────────────────────────────────────────────────

type Variation = 'control' | 'v1';
type BillingPeriod = 'monthly' | '1y' | '2y';

export default function CROP138EnPage() {
  const [variation, setVariation] = useState<Variation>('control');
  const [period, setPeriod] = useState<BillingPeriod>('1y');
  const [surveyOpen, setSurveyOpen] = useState(false);
  const [surveyTriggered, setSurveyTriggered] = useState(false);

  useEffect(() => {
    if (variation !== 'control' || surveyTriggered) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 10) {
        setSurveyOpen(true);
        setSurveyTriggered(true);
      }
    };

    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [variation, surveyTriggered]);

  useEffect(() => {
    if (variation !== 'control') {
      setSurveyOpen(false);
    }
  }, [variation]);

  const periodOptions = [
    { id: 'monthly', label: 'Monthly' },
    { id: '1y', label: '1 Year', badge: 'save' },
    { id: '2y', label: '2 Years' },
  ];

  return (
    <div
      className="crop138-page"
      style={{
        minHeight: '100vh',
        background: '#f6f7f8',
        fontFamily: font,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: resetCSS }} />

      <div style={{ flex: 1, padding: '24px 24px 80px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>

          {/* Back button */}
          <button
            onClick={() => {
              if (variation === 'control') setSurveyOpen(true);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              background: 'none',
              border: 'none',
              padding: 0,
              marginBottom: 24,
              fontFamily: fontThai,
              fontSize: 15,
              color: tokens.textSecondary,
              cursor: 'pointer',
              lineHeight: 1,
            }}
          >
            <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
              <path
                d="M10 3L5 8l5 5"
                stroke={tokens.textSecondary}
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
            Back
          </button>

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <h1
              style={{
                fontFamily: fontH,
                fontSize: 30,
                fontWeight: 600,
                color: tokens.textPrimaryDark,
                margin: 0,
                lineHeight: '46px',
              }}
            >
              Choose the best package for your business
            </h1>
            <p
              style={{
                fontFamily: fontSarabun,
                fontWeight: 500,
                fontSize: 15,
                color: tokens.textSubtle,
                margin: '8px 0 0',
              }}
            >
              Get expert advice for the right package. Contact our team at{' '}
              <span style={{ color: '#1c62d3', fontWeight: 700 }}>02-026-8989</span>
            </p>

            {variation === 'v1' && <GoogleReviewsRow />}

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 54 }}>
              <PackageSwitch
                options={periodOptions}
                value={period}
                onChange={(id) => setPeriod(id as BillingPeriod)}
              />
            </div>
          </div>

          {variation === 'control' && (
            <ControlVariation period={period} />
          )}

          {variation === 'v1' && <V1Variation period={period} />}

          {/* Footer link */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 8,
              marginTop: 40,
              fontFamily: font,
              fontSize: 14,
              color: '#2898cb',
              cursor: 'pointer',
            }}
          >
            <TicketIcon />
            <span>Special privileges for new sign-ups or package renewals</span>
            <ChevronRight />
          </div>
        </div>
      </div>

      {/* Variation switcher */}
      <div
        style={{
          background: '#1a1a2e',
          padding: '8px 32px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          fontFamily: fontH,
          fontSize: 13,
          flexShrink: 0,
        }}
      >
        <span style={{ color: '#888', marginRight: 8 }}>CROP-138 Wireframe (EN):</span>
        {([
          { key: 'control' as const, label: 'Control — Current page' },
          { key: 'v1' as const, label: 'V1 — Summary cards + reviews + badge' },
        ]).map((v) => (
          <button
            key={v.key}
            onClick={() => setVariation(v.key)}
            style={{
              fontFamily: fontH,
              fontSize: 12,
              cursor: 'pointer',
              padding: '4px 12px',
              borderRadius: 4,
              border: 'none',
              background: variation === v.key ? '#f5a623' : '#333',
              color: variation === v.key ? '#000' : '#aaa',
              fontWeight: variation === v.key ? 600 : 400,
            }}
          >
            {v.label}
          </button>
        ))}

        {variation === 'control' && (
          <button
            onClick={() => setSurveyOpen(true)}
            style={{
              fontFamily: fontH,
              fontSize: 11,
              cursor: 'pointer',
              padding: '4px 10px',
              borderRadius: 4,
              border: '1px solid #555',
              background: '#222',
              color: '#aaa',
              marginLeft: 'auto',
            }}
          >
            ⚡ Trigger exit-intent survey
          </button>
        )}
      </div>

      {variation === 'control' && (
        <FASurveyModal
          open={surveyOpen}
          pillLabel="Before you leave"
          question="What is the main reason you haven't selected a package yet?"
          options={surveyOptions}
          submitLabel="Submit"
          onClose={() => setSurveyOpen(false)}
          onLater={() => {
            console.log('[CROP-138-EN survey] dismissed');
          }}
          onSubmit={(id, customText) => {
            console.log('[CROP-138-EN survey] submitted', { id, customText });
            setSurveyOpen(false);
          }}
        />
      )}
    </div>
  );
}

// ─── Per-period price data ────────────────────────────────────

type PriceData = {
  wasPrice?: string;
  wasPriceUnit?: string;
  price: string;
  priceUnit?: string;
  annualNote?: string;
};

// ─── Control variation ────────────────────────────────────────

const controlPrices: Record<BillingPeriod, { standard: PriceData; pro: PriceData; proBusiness: PriceData }> = {
  monthly: {
    standard:    { price: '199', priceUnit: 'Baht/month' },
    pro:         { price: '299', priceUnit: 'Baht/month' },
    proBusiness: { price: '549', priceUnit: 'Baht/month' },
  },
  '1y': {
    standard:    { price: '165', priceUnit: 'Baht/month', annualNote: '*Billed 1,990 Baht/year' },
    pro:         { price: '249', priceUnit: 'Baht/month', annualNote: '*Billed 2,990 Baht/year' },
    proBusiness: { price: '457', priceUnit: 'Baht/month', annualNote: '*Billed 5,490 Baht/year' },
  },
  '2y': {
    standard:    { price: '153', priceUnit: 'Baht/month', annualNote: '*Billed 3,672 Baht / 2 years' },
    pro:         { price: '230', priceUnit: 'Baht/month', annualNote: '*Billed 5,520 Baht / 2 years' },
    proBusiness: { price: '422', priceUnit: 'Baht/month', annualNote: '*Billed 10,128 Baht / 2 years' },
  },
};

const ControlVariation = ({ period }: { period: BillingPeriod }) => {
  const p = controlPrices[period];

  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', justifyContent: 'center' }}>
      <PackageCard
        subtitle="Best for freelancers"
        name="Free"
        price="Free"
        priceSuffix="Forever"
        ctaLabel="Current Package"
        ctaVariant="outline-tertiary"
        sections={freeSections}
      />
      <PackageCard
        subtitle="Best for start-ups"
        name="Standard"
        {...p.standard}
        ctaLabel="Sign Up"
        sections={standardSections}
      />
      <PackageCard
        subtitle="Best for business"
        name="Pro"
        {...p.pro}
        ctaLabel="Sign Up"
        sections={proSections}
      />
      <PackageCard
        subtitle="Best for e-Commerce"
        name="Pro Business"
        nameTag={{ label: 'Advance' }}
        {...p.proBusiness}
        ctaLabel="Sign Up"
        highlight
        highlightLabel="BEST VALUE"
        sections={proBusinessSections}
      />
    </div>
  );
};

// ─── V1 variation ─────────────────────────────────────────────

const v1Prices: Record<BillingPeriod, { standard: PriceData; pro: PriceData; proBusiness: PriceData }> = {
  monthly: {
    standard:    { price: '199', priceUnit: 'Baht/month' },
    pro:         { price: '299', priceUnit: 'Baht/month' },
    proBusiness: { price: '549', priceUnit: 'Baht/month' },
  },
  '1y': {
    standard:    { wasPrice: '199', wasPriceUnit: 'Baht/month', price: '165', priceUnit: 'Baht/month', annualNote: '*Billed 1,990 Baht/year' },
    pro:         { wasPrice: '299', wasPriceUnit: 'Baht/month', price: '249', priceUnit: 'Baht/month', annualNote: '*Billed 2,990 Baht/year' },
    proBusiness: { wasPrice: '549', wasPriceUnit: 'Baht/month', price: '457', priceUnit: 'Baht/month', annualNote: '*Billed 5,490 Baht/year' },
  },
  '2y': {
    standard:    { wasPrice: '199', wasPriceUnit: 'Baht/month', price: '153', priceUnit: 'Baht/month', annualNote: '*Billed 3,672 Baht / 2 years' },
    pro:         { wasPrice: '299', wasPriceUnit: 'Baht/month', price: '230', priceUnit: 'Baht/month', annualNote: '*Billed 5,520 Baht / 2 years' },
    proBusiness: { wasPrice: '549', wasPriceUnit: 'Baht/month', price: '422', priceUnit: 'Baht/month', annualNote: '*Billed 10,128 Baht / 2 years' },
  },
};

const V1Variation = ({ period }: { period: BillingPeriod }) => {
  const p = v1Prices[period];

  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', justifyContent: 'center' }}>
      <PackageCard
        subtitle="Best for freelancers"
        name="Free"
        price="Free"
        priceSuffix="Forever"
        ctaLabel="Current Package"
        ctaVariant="outline-tertiary"
        reserveOptionalSlots
        sections={freeSections}
      />
      <PackageCard
        subtitle="Best for start-ups"
        name="Standard"
        {...p.standard}
        ctaLabel="Sign Up"
        ctaVariant="outline-brand"
        secondaryCtaLabel="Contact Sales"
        reserveOptionalSlots
        sections={standardSections}
      />
      <PackageCard
        subtitle="Best for business"
        name="Pro"
        {...p.pro}
        ctaLabel="Sign Up"
        ctaVariant="filled-brand"
        secondaryCtaLabel="Contact Sales"
        highlight
        highlightLabel="MOST POPULAR"
        reserveOptionalSlots
        sections={proSections}
      />
      <PackageCard
        subtitle="Best for e-Commerce"
        name="Pro Business"
        nameTag={{ label: 'Advance' }}
        {...p.proBusiness}
        ctaLabel="Sign Up"
        ctaVariant="outline-brand"
        secondaryCtaLabel="Contact Sales"
        reserveOptionalSlots
        sections={proBusinessSections}
      />
    </div>
  );
};
