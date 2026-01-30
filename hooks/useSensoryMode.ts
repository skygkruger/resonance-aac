import { useCallback } from 'react';
import { useStore } from '../store';
import { SENSORY_MODES, getSensoryMode } from '../constants';

export function useSensoryMode() {
  const currentModeId = useStore((state) => state.settings.sensory_mode);
  const setSensoryMode = useStore((state) => state.setSensoryMode);

  const currentMode = getSensoryMode(currentModeId);
  const availableModes = Object.values(SENSORY_MODES);

  const setMode = useCallback(
    (modeId: string) => {
      setSensoryMode(modeId);
    },
    [setSensoryMode]
  );

  return {
    currentMode,
    currentModeId,
    availableModes,
    setMode,
  };
}
