'use client';

export type TopicBadgeType = 'ai-suggest' | 'search' | 'document';

export interface FATopicBadgeProps {
  type: TopicBadgeType;
  label: string;
}

const AiIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M8 1.5L9.2 5.8L13.5 7L9.2 8.2L8 12.5L6.8 8.2L2.5 7L6.8 5.8L8 1.5Z" fill="#646e7a" />
    <path d="M13 1L13.6 2.9L15.5 3.5L13.6 4.1L13 6L12.4 4.1L10.5 3.5L12.4 2.9L13 1Z" fill="#646e7a" opacity="0.6" />
  </svg>
);

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <circle cx="6.5" cy="6.5" r="4" stroke="#646e7a" strokeWidth="1.4" />
    <line x1="9.7" y1="9.7" x2="13.5" y2="13.5" stroke="#646e7a" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const DocumentIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M4 2h5.5L12 4.5V14H4V2Z" stroke="#2898cb" strokeWidth="1.3" strokeLinejoin="round" fill="none" />
    <path d="M9.5 2v3H12" stroke="#2898cb" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="6" y1="7" x2="10" y2="7" stroke="#2898cb" strokeWidth="1.1" strokeLinecap="round" />
    <line x1="6" y1="9.5" x2="10" y2="9.5" stroke="#2898cb" strokeWidth="1.1" strokeLinecap="round" />
    <line x1="6" y1="12" x2="9" y2="12" stroke="#2898cb" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

const icons: Record<TopicBadgeType, React.ReactNode> = {
  'ai-suggest': <AiIcon />,
  'search':     <SearchIcon />,
  'document':   <DocumentIcon />,
};

export const FATopicBadge = ({ type, label }: FATopicBadgeProps) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      background: '#f6f7fb',
      padding: '4px 20px',
      color: '#646e7a',
      fontFamily: "'CS ChatThaiUI', sans-serif",
      fontWeight: 400,
      fontSize: 13,
      lineHeight: '21px',
      whiteSpace: 'nowrap',
      boxSizing: 'border-box',
    }}
  >
    {icons[type]}
    <span>{label}</span>
  </div>
);
