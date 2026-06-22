'use client';

export type BadgeVariant =
  | 'neutral'
  | 'info'
  | 'warning'
  | 'success'
  | 'danger'
  | 'pink'
  | 'deleted'
  | 'trial'
  | 'trial-outline';

export type BadgeShape = 'pill' | 'rect';

export interface FABadgeProps {
  label: string;
  variant?: BadgeVariant;
  shape?: BadgeShape;
  showIconLeft?: boolean;
  showIconRight?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

const IconPlaceholder = () => (
  <span
    aria-hidden
    style={{
      display: 'inline-block',
      width: 12,
      height: 12,
      background: 'currentColor',
      opacity: 0.45,
      borderRadius: 2,
      flexShrink: 0,
    }}
  />
);

type StyleDef = {
  bg: string;
  color: string;
  border?: string;
  font: string;
  fontWeight: number;
};

const colorStyles: Record<BadgeVariant, StyleDef> = {
  neutral:         { bg: 'rgba(170,178,189,0.15)', color: '#434a54',  font: 'CS ChatThaiUI', fontWeight: 400 },
  info:            { bg: 'rgba(79,192,232,0.15)',  color: '#2898cb',  font: 'CS ChatThaiUI', fontWeight: 400 },
  warning:         { bg: 'rgba(255,207,85,0.2)',   color: '#fea000',  font: 'CS ChatThaiUI', fontWeight: 400 },
  success:         { bg: 'rgba(136,196,38,0.15)',  color: '#4cb050',  font: 'CS ChatThaiUI', fontWeight: 400 },
  danger:          { bg: 'rgba(237,85,100,0.1)',   color: '#ed5564',  font: 'CS ChatThaiUI', fontWeight: 400 },
  pink:            { bg: 'rgba(236,136,192,0.15)', color: '#ec88c0',  font: 'CS ChatThaiUI', fontWeight: 400 },
  deleted:         { bg: '#f6f7fb',                color: '#aab2bd',  font: 'CS ChatThaiUI', fontWeight: 400 },
  trial:           { bg: '#fea000',                color: '#ffffff',  font: 'Prompt',        fontWeight: 500 },
  'trial-outline': { bg: 'transparent',            color: '#aab2bd',  font: 'Prompt',        fontWeight: 500, border: '1px solid #aab2bd' },
};

const shapeStyles: Record<BadgeShape, { height: number; px: number; borderRadius: number; fontSize: number; width?: number }> = {
  pill: { height: 20, px: 8,  borderRadius: 360, fontSize: 12 },
  rect: { height: 30, px: 8,  borderRadius: 5,   fontSize: 15, width: 130 },
};

export const FABadge = ({
  label,
  variant = 'neutral',
  shape = 'pill',
  showIconLeft = false,
  showIconRight = false,
  iconLeft,
  iconRight,
}: FABadgeProps) => {
  const c = colorStyles[variant];

  // trial tags only make sense as pills — fall back gracefully
  const effectiveShape = (variant === 'trial' || variant === 'trial-outline') ? 'pill' : shape;
  const s = shapeStyles[effectiveShape];

  const hasIcon = showIconLeft || showIconRight;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: hasIcon ? 5 : 0,
        height: s.height,
        width: s.width,
        padding: `0 ${s.px}px`,
        borderRadius: s.borderRadius,
        background: c.bg,
        border: c.border ?? 'none',
        color: c.color,
        fontFamily: `'${c.font}', sans-serif`,
        fontWeight: c.fontWeight,
        fontSize: s.fontSize,
        lineHeight: `${s.height}px`,
        whiteSpace: 'nowrap',
        boxSizing: 'border-box',
        textAlign: 'center',
      }}
    >
      {showIconLeft && (iconLeft ?? <IconPlaceholder />)}
      {label}
      {showIconRight && (iconRight ?? <IconPlaceholder />)}
    </span>
  );
};
