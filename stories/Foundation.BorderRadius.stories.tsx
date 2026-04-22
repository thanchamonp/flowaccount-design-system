import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta = {
  title: 'Foundation/Border Radius',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const radii = [
  { token: 'radius-1',    value: 4,   label: '4px',   usedFor: 'Checkboxes, tags' },
  { token: 'radius-2',    value: 6,   label: '6px',   usedFor: 'Default — buttons, inputs, badges, chips' },
  { token: 'radius-3',    value: 12,  label: '12px',  usedFor: 'Cards, panels, dropdowns' },
  { token: 'radius-4',    value: 16,  label: '16px',  usedFor: 'Modals, drawers' },
  { token: 'radius-full', value: 360, label: '360px', usedFor: 'Pill — capsule filters, avatars' },
];

export const Scale: Story = {
  render: () => (
    <div style={{ maxWidth: 800, background: '#fff', padding: 32, borderRadius: 12, border: '1px solid #e6e9ee' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
        {radii.map(({ token, value, label, usedFor }) => (
          <div key={token} style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
            <div
              style={{
                width: 120,
                height: 80,
                background: 'rgba(40,152,203,0.08)',
                border: '2px solid #2898cb',
                borderRadius: value,
              }}
            />
            <div style={{ fontFamily: 'sans-serif' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#2a2e33', fontFamily: 'monospace' }}>{token}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#2898cb', marginTop: 2 }}>{label}</div>
              <div style={{ fontSize: 11, color: '#aab2bd', marginTop: 4, maxWidth: 120, lineHeight: 1.5 }}>{usedFor}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
};
