import { create } from 'zustand';
import { createSettingsSlice, SettingsSlice } from './settingsSlice';
import { createBoardSlice, BoardSlice } from './boardSlice';

// Combined store type
type StoreState = SettingsSlice & BoardSlice;

// Create the combined store
export const useStore = create<StoreState>()((...a) => ({
  ...createSettingsSlice(...a),
  ...createBoardSlice(...a),
}));

// Convenience selectors
export const useSettings = () => useStore((state) => state.settings);
export const useSensoryMode = () => useStore((state) => state.settings.sensory_mode);
export const useCurrentBoard = () => useStore((state) => state.currentBoard);
export const useCurrentMessage = () => useStore((state) => state.currentMessage);
export const useMessageHistory = () => useStore((state) => state.messageHistory);

// Re-export slices
export * from './settingsSlice';
export * from './boardSlice';
