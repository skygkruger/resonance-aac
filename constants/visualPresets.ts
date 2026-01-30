import type { VisualProfile, AudioProfile, SensoryMode } from '../types/sensory';

export const VISUAL_PRESETS: VisualProfile[] = [
  {
    id: 'subtle',
    name: 'Subtle',
    onTap: { type: 'glow', duration: 150, intensity: 30 },
    buttonHighlight: { type: 'border', color: 'accent' },
    transitions: { duration: 200, easing: 'ease-out' },
  },
  {
    id: 'playful',
    name: 'Playful',
    onTap: { type: 'bounce', duration: 200, intensity: 50 },
    buttonHighlight: { type: 'scale', color: 'accent' },
    transitions: { duration: 300, easing: 'spring' },
  },
  {
    id: 'minimal',
    name: 'Minimal',
    onTap: { type: 'none' },
    buttonHighlight: { type: 'border', color: 'muted' },
    transitions: { duration: 100, easing: 'linear' },
  },
];

export const AUDIO_PRESETS: AudioProfile[] = [
  {
    id: 'clicks',
    name: 'Soft Clicks',
    onTap: { type: 'click', volume: 30 },
    onSpeak: { type: 'chime', volume: 20 },
    onNavigate: { type: 'whoosh', volume: 20 },
  },
  {
    id: 'chimes',
    name: 'Gentle Chimes',
    onTap: { type: 'chime', volume: 40 },
    onSpeak: { type: 'chime', volume: 30 },
    onNavigate: { type: 'chime', volume: 25 },
  },
  {
    id: 'silent',
    name: 'Silent',
    onTap: null,
    onSpeak: null,
    onNavigate: null,
  },
];

// Combined Sensory Modes (Quick Switch)
export const SENSORY_MODES: Record<string, SensoryMode> = {
  calm: {
    id: 'calm',
    haptic: 'calm',
    visual: 'subtle',
    audio: 'silent',
    description: 'Minimal feedback for low-sensory needs',
  },
  engaged: {
    id: 'engaged',
    haptic: 'engaged',
    visual: 'playful',
    audio: 'clicks',
    description: 'Satisfying feedback for motivated communication',
  },
  sensory_seeking: {
    id: 'sensory_seeking',
    haptic: 'sensory-seeking',
    visual: 'playful',
    audio: 'chimes',
    description: 'Maximum feedback for sensory-seeking users',
  },
  focus: {
    id: 'focus',
    haptic: 'calm',
    visual: 'minimal',
    audio: 'silent',
    description: 'Distraction-free for high-focus tasks',
  },
};

export const getVisualProfile = (id: string): VisualProfile => {
  return VISUAL_PRESETS.find((p) => p.id === id) || VISUAL_PRESETS[0];
};

export const getAudioProfile = (id: string): AudioProfile => {
  return AUDIO_PRESETS.find((p) => p.id === id) || AUDIO_PRESETS[0];
};

export const getSensoryMode = (id: string): SensoryMode => {
  return SENSORY_MODES[id] || SENSORY_MODES.calm;
};
