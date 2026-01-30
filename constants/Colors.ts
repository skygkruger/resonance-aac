// RESONANCE Color Palette
// Primary Color: Lavender (#c4a7e7)

export const colors = {
  // Base - Purple-tinted dark tones
  bg: {
    DEFAULT: '#16141a',
    light: '#1f1c25',
    card: '#1a1720',
  },

  // Text
  text: {
    DEFAULT: '#e8e3db',
    muted: '#7a7267',
  },

  // Primary Accent - Lavender
  primary: {
    DEFAULT: '#c4a7e7',
    light: '#d4bff0',
    dark: '#a48ac7',
  },

  // Secondary Accent - Soft Mint (for success states)
  secondary: '#a8d8b9',

  // Functional
  mint: '#a8d8b9',
  coral: '#eb6f92',

  // Borders
  border: {
    DEFAULT: '#3d3847',
    light: '#2d2935',
  },

  // Semantic
  success: '#a8d8b9',
  error: '#eb6f92',
  warning: '#d4a76a',
} as const;

// High Contrast Mode Colors
export const highContrastColors = {
  bg: {
    DEFAULT: '#000000',
    light: '#1a1a1a',
    card: '#0d0d0d',
  },
  text: {
    DEFAULT: '#ffffff',
    muted: '#cccccc',
  },
  primary: {
    DEFAULT: '#e0c8ff',
    light: '#f0e0ff',
    dark: '#c4a7e7',
  },
  border: {
    DEFAULT: '#ffffff',
    light: '#808080',
  },
} as const;

// Legacy format for compatibility with Expo template
const tintColorLight = '#c4a7e7';
const tintColorDark = '#c4a7e7';

export default {
  light: {
    text: colors.text.DEFAULT,
    background: colors.bg.light,
    tint: tintColorLight,
    tabIconDefault: colors.text.muted,
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: colors.text.DEFAULT,
    background: colors.bg.DEFAULT,
    tint: tintColorDark,
    tabIconDefault: colors.text.muted,
    tabIconSelected: tintColorDark,
  },
};

export type ColorScheme = typeof colors;
