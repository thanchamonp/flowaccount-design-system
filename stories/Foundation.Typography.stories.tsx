import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta = {
  title: 'Foundation/Typography',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const Row = ({
  label,
  children,
  meta,
  changed,
}: {
  label: string;
  children: React.ReactNode;
  meta: string;
  changed?: boolean;
}) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, padding: '16px 0', borderBottom: '1px solid #f4f5f7' }}>
    <div style={{ width: 140, flexShrink: 0, fontSize: 11, color: '#aab2bd', fontWeight: 500, fontFamily: 'sans-serif' }}>
      {label}
      {changed && (
        <span style={{ display: 'inline-block', background: 'rgba(40,152,203,0.1)', color: '#2898cb', fontSize: 10, fontWeight: 600, padding: '1px 6px', borderRadius: 4, marginLeft: 6 }}>
          changed
        </span>
      )}
    </div>
    <div style={{ flex: 1 }}>{children}</div>
    <div style={{ fontSize: 11, color: '#aab2bd', textAlign: 'right', lineHeight: 1.6, whiteSpace: 'nowrap', fontFamily: 'sans-serif' }}>
      {meta}
    </div>
  </div>
);

const GroupLabel = ({ children }: { children: React.ReactNode }) => (
  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#aab2bd', padding: '20px 0 8px', borderBottom: '1px solid #e6e9ee', fontFamily: 'sans-serif' }}>
    {children}
  </div>
);

export const All: Story = {
  name: 'All Styles',
  render: () => (
    <div style={{ maxWidth: 800, background: '#fff', padding: 32, borderRadius: 12, border: '1px solid #e6e9ee' }}>
      <GroupLabel>Headings — Prompt</GroupLabel>
      <Row label="Heading-01" meta="30px / 46 / 400">
        <span style={{ fontFamily: 'Prompt, sans-serif', fontSize: 30, lineHeight: '46px', fontWeight: 400 }}>
          The quick brown fox ข้อความตัวอย่าง
        </span>
      </Row>
      <Row label="Heading-02" meta="24px / 36 / 400">
        <span style={{ fontFamily: 'Prompt, sans-serif', fontSize: 24, lineHeight: '36px', fontWeight: 400 }}>
          The quick brown fox ข้อความตัวอย่าง
        </span>
      </Row>
      <Row label="Heading-03" meta="18px / 28 / 400">
        <span style={{ fontFamily: 'Prompt, sans-serif', fontSize: 18, lineHeight: '28px', fontWeight: 400 }}>
          The quick brown fox ข้อความตัวอย่าง
        </span>
      </Row>
      <Row label="Title-01" meta="20px / 30 / 500">
        <span style={{ fontFamily: 'Prompt, sans-serif', fontSize: 20, lineHeight: '30px', fontWeight: 500 }}>
          The quick brown fox ข้อความตัวอย่าง
        </span>
      </Row>

      <GroupLabel>Body — Sarabun</GroupLabel>
      <Row label="Subject Text_L" meta="30px / 30 / 500">
        <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 30, lineHeight: '30px', fontWeight: 500 }}>
          ข้อความตัวอย่าง Sample
        </span>
      </Row>
      <Row label="Subject Text_M" meta="20px / 20 / 600">
        <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 20, lineHeight: '20px', fontWeight: 600 }}>
          ข้อความตัวอย่าง Sample
        </span>
      </Row>
      <Row label="Subject Text" meta="18px / 23 / 400">
        <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 18, lineHeight: '23px', fontWeight: 400 }}>
          ข้อความตัวอย่าง Sample
        </span>
      </Row>
      <Row label="Head Text" meta="16px / 22 / 500">
        <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 16, lineHeight: '22px', fontWeight: 500 }}>
          ข้อความตัวอย่าง Sample
        </span>
      </Row>
      <Row label="Head Text_S" meta="14px / 18 / 500">
        <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, lineHeight: '18px', fontWeight: 500 }}>
          ข้อความตัวอย่าง Sample
        </span>
      </Row>
      <Row label="Body Text" meta="14px / 18 / 400">
        <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, lineHeight: '18px', fontWeight: 400 }}>
          ข้อความตัวอย่าง Sample
        </span>
      </Row>
      <Row label="Caption" meta="12px / 21 / 400 / ls 1.2">
        <span style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 12, lineHeight: '21px', fontWeight: 400, letterSpacing: 1.2 }}>
          ข้อความตัวอย่าง Sample
        </span>
      </Row>
    </div>
  ),
};
