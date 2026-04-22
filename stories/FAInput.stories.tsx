import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FAInputText, FAInputField, FAInputTextArea, FAInputIcons } from '../src/components/FAInput';

const meta = {
  title: 'FlowAccount/Input',
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/vBdphBiQ4gtgNXhp3MYV3n/MD_Test?node-id=198-266',
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

// Icon options for Storybook controls
const iconOptions = ['none', 'search', 'chevronDown', 'calendar', 'user'] as const;
const resolveIcon = (name: string) => {
  if (name === 'none' || !name) return undefined;
  const icons: Record<string, any> = FAInputIcons;
  const icon = icons[name];
  return typeof icon === 'function' ? icon() : icon;
};

// ─── Input Text ─────────────────────────────────────────────

export const InputTextDefault: Story = {
  name: 'Input Text',
  argTypes: {
    placeholder: { control: 'text' },
    value: { control: 'text' },
    state: { control: 'select', options: ['default', 'hover', 'focus', 'error', 'disabled'] },
    iconLeft: { control: 'select', options: iconOptions, mapping: {} },
    iconRight: { control: 'select', options: iconOptions, mapping: {} },
    showClear: { control: 'boolean' },
    errorMessage: { control: 'text' },
  },
  args: {
    placeholder: 'Placeholder',
    value: '',
    state: undefined,
    iconLeft: 'none',
    iconRight: 'none',
    showClear: false,
    errorMessage: '',
  } as any,
  render: (args: any) => (
    <FAInputText
      placeholder={args.placeholder}
      value={args.value}
      state={args.state || undefined}
      iconLeft={resolveIcon(args.iconLeft)}
      iconRight={resolveIcon(args.iconRight)}
      showClear={args.showClear}
      errorMessage={args.errorMessage}
    />
  ),
};

export const InputTextAllStates: Story = {
  name: 'Input Text — All States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 16 }}>
        <FAInputText placeholder="Default" />
        <FAInputText placeholder="Hover" state="hover" />
        <FAInputText placeholder="Focus" state="focus" />
      </div>
      <div style={{ display: 'flex', gap: 16 }}>
        <FAInputText value="Input text" state="focus" />
        <FAInputText state="error" errorMessage="ข้อความผิดพลาด" />
        <FAInputText state="disabled" placeholder="Disabled" />
      </div>
    </div>
  ),
};

export const InputTextWithIcons: Story = {
  name: 'Input Text — With Icons',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 16 }}>
        <FAInputText iconLeft={FAInputIcons.search()} placeholder="Search" />
        <FAInputText iconRight={FAInputIcons.chevronDown()} placeholder="Dropdown" />
        <FAInputText iconLeft={FAInputIcons.search()} iconRight={FAInputIcons.chevronDown()} placeholder="Search + Dropdown" />
      </div>
      <div style={{ display: 'flex', gap: 16 }}>
        <FAInputText iconLeft={FAInputIcons.calendar()} placeholder="Date" />
        <FAInputText iconLeft={FAInputIcons.user()} placeholder="User" />
        <FAInputText iconLeft={FAInputIcons.search()} showClear value="Clearable" />
      </div>
      <div style={{ display: 'flex', gap: 16 }}>
        <FAInputText iconLeft={FAInputIcons.search()} iconRight={FAInputIcons.chevronDown()} showClear value="All icons" />
      </div>
    </div>
  ),
};

export const InputTextWithError: Story = {
  name: 'Input Text — Error States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 16 }}>
        <FAInputText state="error" placeholder="Error empty" />
        <FAInputText state="error" value="Input text" errorMessage="ข้อความผิดพลาด" />
        <FAInputText state="error" iconLeft={FAInputIcons.search()} value="Search error" errorMessage="ข้อความผิดพลาด" />
      </div>
    </div>
  ),
};

// ─── Input Field (with label) ───────────────────────────────

export const InputField: Story = {
  name: 'Input Field (with Label)',
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    value: { control: 'text' },
    state: { control: 'select', options: ['default', 'hover', 'focus', 'error', 'disabled'] },
    iconLeft: { control: 'select', options: iconOptions },
    iconRight: { control: 'select', options: iconOptions },
    showClear: { control: 'boolean' },
    errorMessage: { control: 'text' },
  },
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    value: '',
    state: undefined,
    iconLeft: 'none',
    iconRight: 'none',
    showClear: false,
    errorMessage: '',
  } as any,
  render: (args: any) => (
    <FAInputField
      label={args.label}
      placeholder={args.placeholder}
      value={args.value}
      state={args.state || undefined}
      iconLeft={resolveIcon(args.iconLeft)}
      iconRight={resolveIcon(args.iconRight)}
      showClear={args.showClear}
      errorMessage={args.errorMessage}
    />
  ),
};

export const InputFieldAllStates: Story = {
  name: 'Input Field — All States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 16 }}>
        <FAInputField label="Default" placeholder="Placeholder" />
        <FAInputField label="With Value" value="Input text" />
        <FAInputField label="Focus" state="focus" value="Input text" />
      </div>
      <div style={{ display: 'flex', gap: 16 }}>
        <FAInputField label="Error" state="error" errorMessage="ข้อความผิดพลาด" />
        <FAInputField label="Disabled" state="disabled" placeholder="Disabled" />
        <FAInputField label="Search" iconLeft={FAInputIcons.search()} iconRight={FAInputIcons.chevronDown()} placeholder="Search" />
      </div>
    </div>
  ),
};

// ─── Input Text Area ────────────────────────────────────────

export const InputTextArea: Story = {
  name: 'Input Text Area',
  argTypes: {
    placeholder: { control: 'text' },
    value: { control: 'text' },
    state: { control: 'select', options: ['default', 'hover', 'focus', 'error', 'disabled'] },
    rows: { control: { type: 'number', min: 1, max: 10 } },
    errorMessage: { control: 'text' },
  },
  args: {
    placeholder: 'Placeholder',
    value: '',
    state: undefined,
    rows: 3,
    errorMessage: '',
  } as any,
  render: (args: any) => <FAInputTextArea {...args} state={args.state || undefined} />,
};

export const InputTextAreaAllStates: Story = {
  name: 'Input Text Area — All States',
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      <FAInputTextArea placeholder="Default" />
      <FAInputTextArea state="focus" value="Focus state" />
      <FAInputTextArea state="error" value="Error" errorMessage="ข้อความผิดพลาด" />
      <FAInputTextArea state="disabled" placeholder="Disabled" />
    </div>
  ),
};

// ─── All Inputs ─────────────────────────────────────────────

export const DropdownInput: Story = {
  name: 'Input — Dropdown',
  argTypes: {
    placeholder: { control: 'text' },
    size: { control: 'select', options: ['small', 'medium'] },
  },
  args: {
    placeholder: 'เลือกลูกค้า หรือพิมพ์เพื่อสร้างใหม่',
    size: 'medium',
  } as any,
  render: (args: any) => (
    <div style={{ width: 380 }}>
      <div style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, color: '#2a2e33', marginBottom: 4 }}>
        ชื่อผู้จำหน่าย<span style={{ color: '#ed5564' }}>*</span>
      </div>
      <FAInputText
        placeholder={args.placeholder}
        size={args.size}
        iconRight={FAInputIcons.chevronDown()}
      />
    </div>
  ),
};

export const InputSizes: Story = {
  name: 'Input — Sizes',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 380 }}>
      <div>
        <div style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 12, color: '#aab2bd', marginBottom: 4 }}>Small (30px)</div>
        <FAInputText placeholder="Small input" size="small" />
      </div>
      <div>
        <div style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 12, color: '#aab2bd', marginBottom: 4 }}>Medium (40px)</div>
        <FAInputText placeholder="Medium input" size="medium" />
      </div>
      <div>
        <div style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 12, color: '#aab2bd', marginBottom: 4 }}>Medium with dropdown icon</div>
        <FAInputText placeholder="Select or type..." size="medium" iconRight={FAInputIcons.chevronDown()} />
      </div>
    </div>
  ),
};

export const AllInputs: Story = {
  name: 'All Inputs',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div>
        <h3 style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, color: '#aab2bd', marginBottom: 12 }}>Input Text — States</h3>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <FAInputText placeholder="Default" />
          <FAInputText state="focus" value="Focus" />
          <FAInputText state="error" errorMessage="ข้อความผิดพลาด" />
          <FAInputText state="disabled" placeholder="Disabled" />
        </div>
      </div>
      <div>
        <h3 style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, color: '#aab2bd', marginBottom: 12 }}>Input Text — Icon Slots</h3>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <FAInputText iconLeft={FAInputIcons.search()} placeholder="Search" />
          <FAInputText iconRight={FAInputIcons.chevronDown()} placeholder="Dropdown" />
          <FAInputText iconLeft={FAInputIcons.calendar()} placeholder="Date" />
          <FAInputText iconLeft={FAInputIcons.user()} placeholder="User" />
          <FAInputText iconLeft={FAInputIcons.search()} iconRight={FAInputIcons.chevronDown()} showClear value="All" />
        </div>
      </div>
      <div>
        <h3 style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, color: '#aab2bd', marginBottom: 12 }}>Input Field (with Label)</h3>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <FAInputField label="Label" placeholder="Placeholder" />
          <FAInputField label="With Icon" iconLeft={FAInputIcons.search()} placeholder="Search" />
          <FAInputField label="Error" state="error" errorMessage="ข้อความผิดพลาด" />
        </div>
      </div>
      <div>
        <h3 style={{ fontFamily: 'Sarabun, sans-serif', fontSize: 14, fontWeight: 500, color: '#aab2bd', marginBottom: 12 }}>Input Text Area</h3>
        <div style={{ display: 'flex', gap: 16 }}>
          <FAInputTextArea placeholder="Default" />
          <FAInputTextArea state="focus" value="Focus" />
          <FAInputTextArea state="disabled" placeholder="Disabled" />
        </div>
      </div>
    </div>
  ),
};
