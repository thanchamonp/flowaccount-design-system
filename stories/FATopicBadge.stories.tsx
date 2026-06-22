import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FATopicBadge } from '../src/components/FATopicBadge';

const meta = {
  title: 'FlowAccount/TopicBadge',
  component: FATopicBadge,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/vBdphBiQ4gtgNXhp3MYV3n/MD_Test?node-id=415-6539',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['ai-suggest', 'search', 'document'],
    },
    label: { control: 'text' },
  },
  args: {
    type: 'ai-suggest',
    label: 'ผลลัพธ์ AI Suggest',
  },
} satisfies Meta<typeof FATopicBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AiSuggest: Story = {
  name: 'AI Suggest',
  args: { type: 'ai-suggest', label: 'ผลลัพธ์ AI Suggest' },
};

export const Search: Story = {
  args: { type: 'search', label: 'ผลลัพธ์การค้นหา' },
};

export const Document: Story = {
  args: { type: 'document', label: 'เอกสารตามช่วงวันที่' },
};

export const AllTopicBadges: Story = {
  name: 'All Topic Badges',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0, borderRadius: 8, overflow: 'hidden', border: '1px solid #e6e9ee', width: 280 }}>
      <FATopicBadge type="ai-suggest" label="ผลลัพธ์ AI Suggest" />
      <FATopicBadge type="search"     label="ผลลัพธ์การค้นหา" />
      <FATopicBadge type="document"   label="เอกสารตามช่วงวันที่" />
    </div>
  ),
  parameters: { layout: 'padded' },
};
