import * as Speech from 'expo-speech';
import type { VoiceConfig } from '../types/voice';

// Check if TTS is available
export async function isTTSAvailable(): Promise<boolean> {
  try {
    const voices = await Speech.getAvailableVoicesAsync();
    return voices.length > 0;
  } catch {
    return false;
  }
}

// Get available voices
export async function getAvailableVoices(): Promise<Speech.Voice[]> {
  try {
    return await Speech.getAvailableVoicesAsync();
  } catch {
    return [];
  }
}

// Speak text using native TTS
export async function speak(
  text: string,
  config?: Partial<VoiceConfig>
): Promise<void> {
  const options: Speech.SpeechOptions = {
    rate: config?.rate ?? 1.0,
    pitch: config?.pitch ?? 1.0,
    language: 'en-US',
  };

  if (config?.voiceId) {
    options.voice = config.voiceId;
  }

  return new Promise((resolve, reject) => {
    Speech.speak(text, {
      ...options,
      onDone: () => resolve(),
      onError: (error) => reject(error),
    });
  });
}

// Stop any ongoing speech
export function stopSpeaking(): void {
  Speech.stop();
}

// Check if currently speaking
export async function isSpeaking(): Promise<boolean> {
  return Speech.isSpeakingAsync();
}

// Build sentence from symbols
export function buildSentence(symbols: { name: string; vocalization?: string }[]): string {
  return symbols
    .map((s) => s.vocalization || s.name)
    .join(' ')
    .trim();
}
