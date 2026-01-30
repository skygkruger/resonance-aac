import { useCallback } from 'react';
import { useStore } from '../store';
import { getHapticProfile } from '../constants';
import { triggerHaptic, hapticTap, hapticSpeak, hapticSuccess, hapticError } from '../lib/haptics';

export function useHaptics() {
  const hapticProfileId = useStore((state) => state.settings.haptic_profile);
  const profile = getHapticProfile(hapticProfileId);

  const onTap = useCallback(async () => {
    await hapticTap(profile);
  }, [profile]);

  const onSpeak = useCallback(async () => {
    await hapticSpeak(profile);
  }, [profile]);

  const onSuccess = useCallback(async () => {
    await hapticSuccess(profile);
  }, [profile]);

  const onError = useCallback(async () => {
    await hapticError(profile);
  }, [profile]);

  return {
    profile,
    onTap,
    onSpeak,
    onSuccess,
    onError,
    trigger: triggerHaptic,
  };
}
