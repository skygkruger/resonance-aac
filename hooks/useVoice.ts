import { useCallback, useState } from 'react';
import { useStore } from '../store';
import { speak, stopSpeaking, isSpeaking, buildSentence, getAvailableVoices } from '../lib/tts';
import type { Symbol } from '../types';

export function useVoice() {
  const settings = useStore((state) => state.settings);
  const [speaking, setSpeaking] = useState(false);
  const [voices, setVoices] = useState<Awaited<ReturnType<typeof getAvailableVoices>>>([]);

  const speakText = useCallback(
    async (text: string) => {
      setSpeaking(true);
      try {
        await speak(text, {
          rate: settings.voice_rate,
          pitch: settings.voice_pitch,
          voiceId: settings.voice_id,
        });
      } finally {
        setSpeaking(false);
      }
    },
    [settings.voice_rate, settings.voice_pitch, settings.voice_id]
  );

  const speakSymbols = useCallback(
    async (symbols: { name: string; vocalization?: string }[]) => {
      const sentence = buildSentence(symbols);
      if (sentence) {
        await speakText(sentence);
      }
    },
    [speakText]
  );

  const stop = useCallback(() => {
    stopSpeaking();
    setSpeaking(false);
  }, []);

  const loadVoices = useCallback(async () => {
    const availableVoices = await getAvailableVoices();
    setVoices(availableVoices);
    return availableVoices;
  }, []);

  return {
    speaking,
    voices,
    speakText,
    speakSymbols,
    stop,
    loadVoices,
  };
}
