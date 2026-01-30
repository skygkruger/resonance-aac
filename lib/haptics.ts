import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import type { HapticPattern, HapticProfile } from '../types/sensory';

// Check if haptics are available
export const hapticsAvailable = Platform.OS === 'ios' || Platform.OS === 'android';

// Trigger a haptic pattern
export async function triggerHaptic(pattern: HapticPattern): Promise<void> {
  if (!hapticsAvailable) return;

  // Skip if intensity is 0 or disabled
  if (pattern.intensity === 0) return;

  try {
    switch (pattern.type) {
      case 'impact':
        await Haptics.impactAsync(
          pattern.intensity === 'light'
            ? Haptics.ImpactFeedbackStyle.Light
            : pattern.intensity === 'medium'
            ? Haptics.ImpactFeedbackStyle.Medium
            : Haptics.ImpactFeedbackStyle.Heavy
        );
        break;

      case 'notification':
        await Haptics.notificationAsync(
          pattern.intensity === 'light'
            ? Haptics.NotificationFeedbackType.Success
            : pattern.intensity === 'medium'
            ? Haptics.NotificationFeedbackType.Warning
            : Haptics.NotificationFeedbackType.Error
        );
        break;

      case 'selection':
        await Haptics.selectionAsync();
        break;

      case 'custom':
        if (pattern.pattern) {
          await playCustomPattern(pattern.pattern);
        }
        break;
    }
  } catch (error) {
    // Haptics might fail on some devices - fail silently
    console.warn('Haptic feedback failed:', error);
  }
}

// Play a custom vibration pattern
// Pattern format: [vibrate, pause, vibrate, pause, ...]
async function playCustomPattern(pattern: number[]): Promise<void> {
  for (let i = 0; i < pattern.length; i++) {
    if (i % 2 === 0) {
      // Vibrate
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      await delay(pattern[i]);
    } else {
      // Pause
      await delay(pattern[i]);
    }
  }
}

// Helper delay function
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Convenience functions for common haptic events
export async function hapticTap(profile: HapticProfile): Promise<void> {
  await triggerHaptic(profile.onTap);
}

export async function hapticSpeak(profile: HapticProfile): Promise<void> {
  await triggerHaptic(profile.onSpeak);
}

export async function hapticSuccess(profile: HapticProfile): Promise<void> {
  await triggerHaptic(profile.onSuccess);
}

export async function hapticError(profile: HapticProfile): Promise<void> {
  await triggerHaptic(profile.onError);
}
