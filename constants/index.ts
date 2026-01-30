export * from './Colors';
export * from './hapticPresets';
export * from './visualPresets';

// App-wide constants
export const APP_NAME = 'RESONANCE';
export const APP_TAGLINE = 'Communication Without Barriers';
export const APP_VERSION = '1.0.0';

// Grid defaults
export const DEFAULT_GRID = {
  rows: 4,
  columns: 4,
  gap: 8,
};

// Touch target sizes (in points)
export const TOUCH_TARGETS = {
  small: 44, // WCAG minimum
  medium: 60,
  large: 88,
};

// Animation durations
export const ANIMATION = {
  fast: 150,
  normal: 250,
  slow: 400,
};
