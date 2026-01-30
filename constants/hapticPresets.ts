import type { HapticProfile } from '../types/sensory';

export const HAPTIC_PRESETS: HapticProfile[] = [
  {
    id: 'calm',
    name: 'Calm',
    onTap: { type: 'selection', intensity: 'light' },
    onSpeak: { type: 'notification', intensity: 'light' },
    onSuccess: { type: 'impact', intensity: 'light' },
    onError: { type: 'notification', intensity: 'medium' },
  },
  {
    id: 'engaged',
    name: 'Engaged',
    onTap: { type: 'impact', intensity: 'medium' },
    onSpeak: { type: 'notification', intensity: 'medium' },
    onSuccess: { type: 'custom', pattern: [50, 30, 100], intensity: 'medium' },
    onError: { type: 'notification', intensity: 'heavy' },
  },
  {
    id: 'sensory-seeking',
    name: 'Sensory Seeking',
    onTap: { type: 'impact', intensity: 'heavy' },
    onSpeak: { type: 'custom', pattern: [100, 50, 100, 50, 150], intensity: 'heavy' },
    onSuccess: { type: 'custom', pattern: [50, 25, 50, 25, 50, 25, 150], intensity: 'heavy' },
    onError: { type: 'custom', pattern: [200, 100, 200], intensity: 'heavy' },
  },
  {
    id: 'silent',
    name: 'Silent',
    onTap: { type: 'selection', intensity: 0 },
    onSpeak: { type: 'selection', intensity: 0 },
    onSuccess: { type: 'selection', intensity: 0 },
    onError: { type: 'selection', intensity: 0 },
  },
];

export const getHapticProfile = (id: string): HapticProfile => {
  return HAPTIC_PRESETS.find((p) => p.id === id) || HAPTIC_PRESETS[0];
};
