// Voice Configuration Types
export type VoiceType = 'native' | 'elevenlabs' | 'cloned';
export type EmotionType = 'neutral' | 'happy' | 'sad' | 'angry' | 'fearful' | 'surprised';

export interface VoiceSettings {
  stability: number; // 0-1
  similarity_boost: number; // 0-1
  style?: number; // 0-1
  use_speaker_boost?: boolean;
}

export interface VoiceConfig {
  type: VoiceType;
  voiceId?: string;
  settings: VoiceSettings;
  rate: number; // speech rate
  pitch: number; // speech pitch
  emotion?: EmotionType;
}

export interface VoiceSample {
  id: string;
  audio_uri: string;
  duration_seconds: number;
  transcript?: string;
  uploaded_at: Date;
}

export type VoiceProfileStatus = 'collecting' | 'processing' | 'ready' | 'error';

export interface VoiceProfile {
  id: string;
  user_id: string;
  elevenlabs_voice_id?: string;
  samples: VoiceSample[];
  status: VoiceProfileStatus;
  created_at: Date;
}
