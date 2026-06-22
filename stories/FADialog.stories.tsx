import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FADialogBox, FADialogBoxInput, FAPrintModal } from '../src/components/FADialog';

const meta = {
  title: 'FlowAccount/Dialog',
  component: FADialogBox,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/vBdphBiQ4gtgNXhp3MYV3n/MD_Test?node-id=199-696',
    },
  },
  argTypes: {
    type:             { control: 'select',  options: ['success', 'danger', 'info'] },
    title:            { control: 'text' },
    body:             { control: 'text' },
    cancelLabel:      { control: 'text' },
    confirmLabel:     { control: 'text' },
    showBody:         { control: 'boolean' },
    showClose:        { control: 'boolean' },
    bordered:         { control: 'boolean' },
    showInput:        { control: 'boolean' },
    inputLabel:       { control: 'text' },
    inputPlaceholder: { control: 'text' },
  },
  args: {
    type: 'success',
    title: 'Title Text',
    body: 'Body Text',
    cancelLabel: 'Button',
    confirmLabel: 'Button',
    showBody: true,
    showClose: true,
    bordered: false,
    showInput: false,
    inputLabel: 'Body Text:',
    inputPlaceholder: '',
  },
} satisfies Meta<typeof FADialogBox>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Dialog Box ─────────────────────────────────────────────

export const DialogSuccess: Story = {
  name: 'Dialog — Success',
  args: { type: 'success' },
};

export const DialogSuccessNoBody: Story = {
  name: 'Dialog — Success (Title Only)',
  args: { type: 'success', showBody: false },
};

export const DialogSuccessInput: Story = {
  name: 'Dialog — Success with Input',
  args: { type: 'success', showBody: false, showInput: true },
};

export const DialogDanger: Story = {
  name: 'Dialog — Danger',
  args: { type: 'danger' },
};

export const DialogInfo: Story = {
  name: 'Dialog — Info',
  args: { type: 'info' },
};

export const DialogInfoNoBody: Story = {
  name: 'Dialog — Info (Title Only)',
  args: { type: 'info', showBody: false },
};

// ─── Bordered Dialog Box ────────────────────────────────────

export const DialogBorderedInfo: Story = {
  name: 'Dialog — Bordered Info',
  args: { type: 'info', bordered: true },
};

export const DialogBorderedInfoNoBody: Story = {
  name: 'Dialog — Bordered Info (Title Only)',
  args: { type: 'info', bordered: true, showBody: false },
};

export const DialogBorderedDanger: Story = {
  name: 'Dialog — Bordered Danger',
  args: { type: 'danger', bordered: true },
};

export const DialogAllVariants: Story = {
  name: 'Dialog — All Variants',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <FADialogBox type="success" />
      <FADialogBoxInput />
      <FADialogBox type="success" showBody={false} />
      <FADialogBox type="danger" />
      <FADialogBox type="info" />
      <FADialogBox type="info" showBody={false} />
      <FADialogBox type="info"   bordered />
      <FADialogBox type="info"   bordered showBody={false} />
      <FADialogBox type="danger" bordered />
    </div>
  ),
};

// ─── Print Modal ────────────────────────────────────────────

export const PrintModal: Story = {
  name: 'Print Modal — Compact (2 sections)',
  argTypes: {
    docNo: { control: 'text' },
    topic1: { control: 'text', name: 'Section 1 Topic' },
    option1a: { control: 'text', name: 'Section 1 Option A' },
    option1b: { control: 'text', name: 'Section 1 Option B' },
    topic2: { control: 'text', name: 'Section 2 Topic' },
    option2a: { control: 'text', name: 'Section 2 Option A' },
    cancelLabel: { control: 'text' },
    confirmLabel: { control: 'text' },
  },
  args: {
    docNo: 'Doc No.',
    topic1: 'หัวข้อ:',
    option1a: 'Body text',
    option1b: 'Body text',
    topic2: 'หัวข้อ:',
    option2a: 'Body text',
    cancelLabel: 'ยกเลิก',
    confirmLabel: 'พิมพ์',
  } as any,
  render: (args: any) => (
    <FAPrintModal
      docNo={args.docNo}
      cancelLabel={args.cancelLabel}
      confirmLabel={args.confirmLabel}
      sections={[
        { topic: args.topic1, showInfo: true, options: [{ label: args.option1a, checked: false }, { label: args.option1b, checked: false }] },
        { topic: args.topic2, showInfo: true, options: [{ label: args.option2a, checked: false }] },
      ]}
    />
  ),
};

export const PrintModalWide: Story = {
  name: 'Print Modal — Wide (1 section)',
  argTypes: {
    docNo: { control: 'text' },
    topic: { control: 'text', name: 'Topic' },
    option1: { control: 'text', name: 'Option 1' },
    option2: { control: 'text', name: 'Option 2' },
    option3: { control: 'text', name: 'Option 3' },
    cancelLabel: { control: 'text' },
    confirmLabel: { control: 'text' },
  },
  args: {
    docNo: 'Doc No.',
    topic: 'หัวข้อ:',
    option1: 'Body text',
    option2: 'Body text',
    option3: 'Body text',
    cancelLabel: 'ยกเลิก',
    confirmLabel: 'พิมพ์',
  } as any,
  render: (args: any) => (
    <FAPrintModal
      docNo={args.docNo}
      cancelLabel={args.cancelLabel}
      confirmLabel={args.confirmLabel}
      sections={[
        { topic: args.topic, showInfo: true, options: [{ label: args.option1, checked: false }, { label: args.option2, checked: false }, { label: args.option3, checked: false }] },
      ]}
    />
  ),
};

export const PrintModalAllVariants: Story = {
  name: 'Print Modal — All Variants',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <FAPrintModal />
      <FAPrintModal
        sections={[
          {
            topic: 'หัวข้อ:',
            showInfo: true,
            options: [
              { label: 'Body text', checked: false },
              { label: 'Body text', checked: false },
              { label: 'Body text', checked: false },
            ],
          },
        ]}
      />
    </div>
  ),
};

// ─── All Dialogs ────────────────────────────────────────────

export const AllDialogs: Story = {
  name: 'All Dialogs',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, alignItems: 'center' }}>
      <FADialogBox type="success" />
      <FADialogBox type="danger" />
      <FADialogBox type="info" />
      <FADialogBoxInput />
      <FAPrintModal />
    </div>
  ),
};
