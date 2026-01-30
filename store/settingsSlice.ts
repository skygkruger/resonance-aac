import { StateCreator } from 'zustand';
import type { UserSettings } from '../types';
import { SENSORY_MODES } from '../constants';

export interface SettingsSlice {
  settings: UserSettings;
  setSensoryMode: (mode: string) => void;
  setTheme: (theme: UserSettings['theme']) => void;
  setGridSize: (rows: number, cols: number) => void;
  setShowLabels: (show: boolean) => void;
  setLabelPosition: (position: UserSettings['label_position']) => void;
  setVoiceRate: (rate: number) => void;
  setVoicePitch: (pitch: number) => void;
  setSwitchScanning: (enabled: boolean) => void;
  setLargeTargets: (enabled: boolean) => void;
  setReducedMotion: (enabled: boolean) => void;
  updateSettings: (partial: Partial<UserSettings>) => void;
}

const defaultSettings: UserSettings = {
  // Display
  theme: 'dark',
  grid_size: { rows: 4, cols: 4 },
  button_shape: 'rounded',
  show_labels: true,
  label_position: 'below',

  // Sensory
  haptic_profile: 'engaged',
  visual_profile: 'subtle',
  audio_profile: 'silent',
  sensory_mode: 'engaged',

  // Voice
  voice_type: 'native',
  voice_rate: 1.0,
  voice_pitch: 1.0,

  // Accessibility
  switch_scanning: false,
  scan_speed: 1.5,
  dwell_time: 1.0,
  large_targets: false,
  reduced_motion: false,

  // Privacy
  sync_enabled: false,
  analytics_enabled: false,
  share_with_caregivers: [],
};

export const createSettingsSlice: StateCreator<SettingsSlice> = (set) => ({
  settings: defaultSettings,

  setSensoryMode: (mode) =>
    set((state) => {
      const sensoryMode = SENSORY_MODES[mode];
      if (!sensoryMode) return state;
      return {
        settings: {
          ...state.settings,
          sensory_mode: mode,
          haptic_profile: sensoryMode.haptic,
          visual_profile: sensoryMode.visual,
          audio_profile: sensoryMode.audio,
        },
      };
    }),

  setTheme: (theme) =>
    set((state) => ({
      settings: { ...state.settings, theme },
    })),

  setGridSize: (rows, cols) =>
    set((state) => ({
      settings: { ...state.settings, grid_size: { rows, cols } },
    })),

  setShowLabels: (show) =>
    set((state) => ({
      settings: { ...state.settings, show_labels: show },
    })),

  setLabelPosition: (position) =>
    set((state) => ({
      settings: { ...state.settings, label_position: position },
    })),

  setVoiceRate: (rate) =>
    set((state) => ({
      settings: { ...state.settings, voice_rate: rate },
    })),

  setVoicePitch: (pitch) =>
    set((state) => ({
      settings: { ...state.settings, voice_pitch: pitch },
    })),

  setSwitchScanning: (enabled) =>
    set((state) => ({
      settings: { ...state.settings, switch_scanning: enabled },
    })),

  setLargeTargets: (enabled) =>
    set((state) => ({
      settings: { ...state.settings, large_targets: enabled },
    })),

  setReducedMotion: (enabled) =>
    set((state) => ({
      settings: { ...state.settings, reduced_motion: enabled },
    })),

  updateSettings: (partial) =>
    set((state) => ({
      settings: { ...state.settings, ...partial },
    })),
});
