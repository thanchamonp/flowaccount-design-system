import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta = {
  title: 'Foundation/Spacing',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const scale = [
  { token: 'spacing-0',  value: 0 },
  { token: 'spacing-1',  value: 4 },
  { token: 'spacing-2',  value: 8 },
  { token: 'spacing-3',  value: 10 },
  { token: 'spacing-4',  value: 12 },
  { token: 'spacing-5',  value: 16 },
  { token: 'spacing-6',  value: 20 },
  { token: 'spacing-7',  value: 24 },
  { token: 'spacing-8',  value: 30 },
  { token: 'spacing-9',  value: 32 },
  { token: 'spacing-10', value: 40 },
  { token: 'spacing-11', value: 48 },
  { token: 'spacing-12', value: 60 },
  { token: 'spacing-13', value: 80 },
  { token: 'spacing-14', value: 96 },
];

export const Scale: Story = {
  render: () => (
    <div style={{ maxWidth: 700, background: '#fff', padding: 32, borderRadius: 12, border: '1px solid #e6e9ee' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {scale.map(({ token, value }) => (
          <div
            key={token}
            style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '10px 0', borderBottom: '1px solid #f4f5f7' }}
          >
            <div style={{ width: 100, fontSize: 12, fontWeight: 600, color: '#2a2e33', fontFamily: 'monospace' }}>
              {token}
            </div>
            <div style={{ width: 48, fontSize: 12, color: '#aab2bd', fontFamily: 'sans-serif' }}>
              {value}px
            </div>
            <div
              style={{
                height: 20,
                width: value || 1,
                background: value === 0 ? '#e6e9ee' : '#2898cb',
                borderRadius: 2,
                flexShrink: 0,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  ),
};
