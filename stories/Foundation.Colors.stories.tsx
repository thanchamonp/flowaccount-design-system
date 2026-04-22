import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta = {
  title: 'Foundation/Colors',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const isDark = (hex: string) => {
  const c = hex.replace('#', '');
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 128;
};

const Swatch = ({
  name,
  hex,
  token,
  isKey,
  alpha,
}: {
  name: string;
  hex: string;
  token?: string;
  isKey?: boolean;
  alpha?: string;
}) => {
  const dark = isDark(hex);
  const bg = alpha ?? hex;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: 80 }}>
      <div
        style={{
          height: 56,
          background: bg,
          borderRadius: '6px 6px 0 0',
          border: alpha ? '1px dashed #ccd0d9' : '1px solid rgba(0,0,0,0.08)',
          outline: isKey ? `2px solid rgba(0,0,0,0.25)` : undefined,
          outlineOffset: isKey ? -2 : undefined,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'flex-end',
          padding: 4,
        }}
      >
        <span style={{ fontSize: 9, fontFamily: 'monospace', color: dark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.4)' }}>
          {hex}
        </span>
      </div>
      <div style={{ padding: '5px 4px', background: '#fff', borderRadius: '0 0 6px 6px', border: '1px solid rgba(0,0,0,0.08)', borderTop: 'none' }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: '#2a2e33', fontFamily: 'sans-serif', lineHeight: 1.3 }}>{name}</div>
        {token && <div style={{ fontSize: 10, color: '#aab2bd', fontFamily: 'sans-serif', lineHeight: 1.4, marginTop: 2 }}>{token}</div>}
      </div>
    </div>
  );
};

const Group = ({ label, meta: groupMeta, children }: { label: string; meta?: string; children: React.ReactNode }) => (
  <div style={{ marginBottom: 28 }}>
    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#aab2bd', paddingBottom: 10, borderBottom: '1px solid #e6e9ee', marginBottom: 12, fontFamily: 'sans-serif' }}>
      {label}{groupMeta && <span style={{ fontWeight: 400, letterSpacing: 0, textTransform: 'none', marginLeft: 6 }}>· {groupMeta}</span>}
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{children}</div>
  </div>
);

export const All: Story = {
  name: 'All Colors',
  render: () => (
    <div style={{ maxWidth: 980, background: '#fff', padding: 32, borderRadius: 12, border: '1px solid #e6e9ee' }}>

      <Group label="Base" meta="2 colors · universal">
        <Swatch name="Base/Black" hex="#000000" />
        <Swatch name="Base/White" hex="#FFFFFF" />
      </Group>

      <Group label="Blue" meta="10 shades · primary brand">
        <Swatch name="Blue/50"  hex="#F3FBFE" />
        <Swatch name="Blue/100" hex="#BCDFEF" />
        <Swatch name="Blue/200" hex="#9CD0E7" />
        <Swatch name="Blue/300" hex="#6FBADC" />
        <Swatch name="Blue/400" hex="#53ADD5" />
        <Swatch name="Blue/500" hex="#2898CB" token="Brand Primary" isKey />
        <Swatch name="Blue/600" hex="#1A84B5" token="Hover/Dark" />
        <Swatch name="Blue/700" hex="#1C6C90" />
        <Swatch name="Blue/800" hex="#165470" />
        <Swatch name="Blue/900" hex="#0C2C3A" />
      </Group>

      <Group label="Blue Accent" meta="4 shades · table headers, inputs">
        <Swatch name="Blue A/A100" hex="#80D7F2" />
        <Swatch name="Blue A/A200" hex="#4FC0E8" token="Text/Table · Input" isKey />
        <Swatch name="Blue A/A300" hex="#1AAAE3" />
        <Swatch name="Blue A/A700" hex="#008ACD" />
      </Group>

      <Group label="Gray" meta="10 shades · neutral / text / border">
        <Swatch name="Gray/50"  hex="#FDFDFD" />
        <Swatch name="Gray/100" hex="#F6F7FB" token="Surface/Neutral" />
        <Swatch name="Gray/200" hex="#EDEFF5" token="Menu Hover" />
        <Swatch name="Gray/300" hex="#E6E9EE" token="Border/1" />
        <Swatch name="Gray/400" hex="#CCD0D9" token="Border/2" />
        <Swatch name="Gray/500" hex="#AAB2BD" token="Placeholder" />
        <Swatch name="Gray/600" hex="#646E7A" token="Text/Tertiary" />
        <Swatch name="Gray/700" hex="#434A54" token="Text/Secondary" />
        <Swatch name="Gray/800" hex="#2A2E33" />
        <Swatch name="Gray/900" hex="#121416" />
      </Group>

      <Group label="Gray 2" meta="8 shades · dark navy range">
        <Swatch name="Gray2/A50"  hex="#F6F7F9" />
        <Swatch name="Gray2/A100" hex="#F0F2F7" />
        <Swatch name="Gray2/A200" hex="#D0D4DD" />
        <Swatch name="Gray2/A300" hex="#C5CCD6" />
        <Swatch name="Gray2/A400" hex="#485567" />
        <Swatch name="Gray2/A500" hex="#353D48" />
        <Swatch name="Gray2/A600" hex="#2E3642" />
        <Swatch name="Gray2/A700" hex="#27313E" />
      </Group>

      <Group label="Green" meta="10 shades · success">
        <Swatch name="Green/50"  hex="#F3F9E9" />
        <Swatch name="Green/100" hex="#DAEDBC" />
        <Swatch name="Green/200" hex="#C8E49B" />
        <Swatch name="Green/300" hex="#AFD76E" />
        <Swatch name="Green/400" hex="#A0D051" />
        <Swatch name="Green/500" hex="#88C426" token="Success Primary" isKey />
        <Swatch name="Green/600" hex="#74AC18" token="Success Dark" />
        <Swatch name="Green/700" hex="#618B1B" />
        <Swatch name="Green/800" hex="#476515" />
        <Swatch name="Green/900" hex="#2F430D" />
      </Group>

      <Group label="Yellow" meta="10 shades · warning">
        <Swatch name="Yellow/50"  hex="#FFFAEE" />
        <Swatch name="Yellow/100" hex="#FFEFC8" />
        <Swatch name="Yellow/200" hex="#FFE4A1" />
        <Swatch name="Yellow/300" hex="#FFDA7B" />
        <Swatch name="Yellow/400" hex="#FFCF55" token="Warning Primary" isKey />
        <Swatch name="Yellow/500" hex="#DDB140" token="Warning Dark" />
        <Swatch name="Yellow/600" hex="#BB932E" />
        <Swatch name="Yellow/700" hex="#99761F" />
        <Swatch name="Yellow/800" hex="#775B13" />
        <Swatch name="Yellow/900" hex="#554009" />
      </Group>

      <Group label="Red" meta="10 shades · danger / error">
        <Swatch name="Red/50"  hex="#FFEEF0" />
        <Swatch name="Red/100" hex="#FFCACF" />
        <Swatch name="Red/200" hex="#FFA5AE" />
        <Swatch name="Red/300" hex="#F97D8A" />
        <Swatch name="Red/400" hex="#ED5564" token="Danger Primary" isKey />
        <Swatch name="Red/500" hex="#DA4553" token="Danger Dark" />
        <Swatch name="Red/600" hex="#A92E3A" />
        <Swatch name="Red/700" hex="#871E29" />
        <Swatch name="Red/800" hex="#65121A" />
        <Swatch name="Red/900" hex="#43090F" />
      </Group>

      <Group label="Royal Blue — Token V2" meta="10 shades · new brand (rebrand)">
        <Swatch name="RB/B50"  hex="#EFF4FF" token="Surface/Brand Light" />
        <Swatch name="RB/B100" hex="#C1D9FF" />
        <Swatch name="RB/B200" hex="#97BEFF" />
        <Swatch name="RB/B300" hex="#75A4F1" token="Graph/1" />
        <Swatch name="RB/B400" hex="#428AFF" />
        <Swatch name="RB/B500" hex="#3077EB" token="New Brand Primary" isKey />
        <Swatch name="RB/B600" hex="#1C62D3" token="New Brand Dark" />
        <Swatch name="RB/B700" hex="#1049A7" token="Graph/3" />
        <Swatch name="RB/B800" hex="#053685" />
        <Swatch name="RB/B900" hex="#002663" />
      </Group>

      <Group label="Others / Status" meta="5 colors · badge & status tokens">
        <Swatch name="Others/Pink"      hex="#EC88C0" token="Status/3" />
        <Swatch name="Others/Orange"    hex="#FEA000" token="Status/4" />
        <Swatch name="Others/Green"     hex="#4CB050" token="Status/5" />
        <Swatch name="Others/Deep Blue" hex="#286090" />
        <Swatch name="Others/Gray"      hex="#5F5F5F" />
      </Group>

      <Group label="Alpha Variants" meta="12 tokens · overlay & tinted surfaces">
        <Swatch name="Gray/500-a15"   hex="#AAB2BD" alpha="rgba(170,178,189,0.15)" token="15% opacity" />
        <Swatch name="Gray/100-a50"   hex="#F6F7FB" alpha="rgba(246,247,251,0.5)"  token="50% opacity" />
        <Swatch name="BlueA/A200-a15" hex="#4FC0E8" alpha="rgba(79,192,232,0.15)"  token="15% opacity" />
        <Swatch name="Pink-a15"       hex="#EC88C0" alpha="rgba(236,136,192,0.15)" token="15% opacity" />
        <Swatch name="Green-a5"       hex="#4CB050" alpha="rgba(76,176,80,0.05)"   token="5% opacity" />
        <Swatch name="Green-a10"      hex="#4CB050" alpha="rgba(76,176,80,0.10)"   token="10% opacity" />
        <Swatch name="Yellow-a20"     hex="#FFCF55" alpha="rgba(255,207,85,0.20)"  token="20% opacity" />
        <Swatch name="Green/500-a15"  hex="#88C426" alpha="rgba(136,196,38,0.15)"  token="15% opacity" />
        <Swatch name="Red/400-a10"    hex="#ED5564" alpha="rgba(237,85,100,0.10)"  token="10% opacity" />
        <Swatch name="RB/B500-a15"    hex="#3077EB" alpha="rgba(48,119,235,0.15)"  token="15% opacity" />
        <Swatch name="RB/B500-a50"    hex="#3077EB" alpha="rgba(48,119,235,0.50)"  token="50% opacity" />
        <Swatch name="RB/B600-a40"    hex="#1C62D3" alpha="rgba(28,98,211,0.40)"   token="40% opacity" />
      </Group>

    </div>
  ),
};
