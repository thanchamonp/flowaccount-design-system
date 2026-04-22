import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

const theme = create({
  base: 'light',

  // Colors from FlowAccount brand
  colorPrimary: '#3AABCE',
  colorSecondary: '#2B9EC9',

  // UI
  appBg: '#F5F8FA',
  appContentBg: '#FFFFFF',
  appBorderColor: '#E3EDF3',
  appBorderRadius: 6,

  // Typography
  fontBase: '"Inter", "Helvetica Neue", sans-serif',
  fontCode: 'monospace',

  // Text colors
  textColor: '#1A2B3C',
  textInverseColor: '#FFFFFF',
  textMutedColor: '#6B8CA4',

  // Toolbar
  barTextColor: '#6B8CA4',
  barSelectedColor: '#2B9EC9',
  barBg: '#FFFFFF',
  barHoverColor: '#3AABCE',

  // Form
  inputBg: '#FFFFFF',
  inputBorder: '#C8DDE8',
  inputTextColor: '#1A2B3C',
  inputBorderRadius: 4,
});

addons.setConfig({
  theme,
});
