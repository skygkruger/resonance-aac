// Haptic Feedback Types
export interface HapticPattern {
  type: 'impact' | 'notification' | 'selection' | 'custom';
  intensity: 'light' | 'medium' | 'heavy' | number; // 0-100 for custom
  duration?: number; // ms, for custom patterns
  pattern?: number[]; // [vibrate, pause, vibrate, pause, ...]
}

export interface HapticProfile {
  id: string;
  name: string;
  onTap: HapticPattern;
  onSpeak: HapticPattern;
  onSuccess: HapticPattern;
  onError: HapticPattern;
}

// Visual Feedback Types
export interface VisualEffect {
  type: 'glow' | 'ripple' | 'pulse' | 'bounce' | 'none';
  color?: string; // defaults to accent color
  duration?: number; // ms
  intensity?: number; // 0-100
}

export interface HighlightStyle {
  type: 'border' | 'fill' | 'glow' | 'scale';
  color: string;
}

export interface TransitionStyle {
  duration: number;
  easing: 'ease-out' | 'spring' | 'linear';
}

export interface VisualProfile {
  id: string;
  name: string;
  onTap: VisualEffect;
  buttonHighlight: HighlightStyle;
  transitions: TransitionStyle;
}

// Audio Feedback Types
export interface AudioCue {
  type: 'click' | 'chime' | 'pop' | 'whoosh' | 'custom';
  volume: number; // 0-100
  file?: string; // for custom sounds
}

export interface AudioProfile {
  id: string;
  name: string;
  onTap: AudioCue | null;
  onSpeak: AudioCue | null;
  onNavigate: AudioCue | null;
}

// Combined Sensory Mode
export interface SensoryMode {
  id: string;
  haptic: string; // HapticProfile id
  visual: string; // VisualProfile id
  audio: string; // AudioProfile id
  description: string;
}
