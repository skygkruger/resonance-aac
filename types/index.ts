// Re-export all types
export * from './sensory';
export * from './board';
export * from './symbol';
export * from './voice';

// User Types
export type UserTier = 'free' | 'plus' | 'voice' | 'lifetime';

export interface UserSettings {
  // Display
  theme: 'light' | 'dark' | 'high-contrast';
  grid_size: { rows: number; cols: number };
  button_shape: 'square' | 'rounded' | 'circle';
  show_labels: boolean;
  label_position: 'above' | 'below' | 'hidden';

  // Sensory
  haptic_profile: string;
  visual_profile: string;
  audio_profile: string;
  sensory_mode: string;

  // Voice
  voice_type: 'native' | 'elevenlabs' | 'cloned';
  voice_id?: string;
  voice_rate: number;
  voice_pitch: number;

  // Accessibility
  switch_scanning: boolean;
  scan_speed: number;
  dwell_time: number;
  large_targets: boolean;
  reduced_motion: boolean;

  // Privacy
  sync_enabled: boolean;
  analytics_enabled: boolean;
  share_with_caregivers: string[]; // user IDs
}

export interface User {
  id: string;
  email?: string;
  created_at: Date;
  tier: UserTier;
  settings: UserSettings;
}
