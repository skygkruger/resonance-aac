import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../../constants/Colors';
import { useSensoryMode, useHaptics } from '../../hooks';

const MODE_ICONS: Record<string, string> = {
  calm: '◯',
  engaged: '◉',
  sensory_seeking: '✦',
  focus: '▪',
};

export function SensoryModeSwitcher() {
  const { currentModeId, availableModes, setMode } = useSensoryMode();
  const { onTap } = useHaptics();

  const handleModePress = async (modeId: string) => {
    await onTap();
    setMode(modeId);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>// SENSORY MODE</Text>
      <View style={styles.modeButtons}>
        {availableModes.map((mode) => (
          <Pressable
            key={mode.id}
            onPress={() => handleModePress(mode.id)}
            style={[
              styles.modeButton,
              currentModeId === mode.id && styles.modeButtonActive,
            ]}
            accessibilityLabel={`${mode.id} mode`}
            accessibilityState={{ selected: currentModeId === mode.id }}
            accessibilityRole="button"
          >
            <Text
              style={[
                styles.modeIcon,
                currentModeId === mode.id && styles.modeIconActive,
              ]}
            >
              {MODE_ICONS[mode.id] || '○'}
            </Text>
            <Text
              style={[
                styles.modeLabel,
                currentModeId === mode.id && styles.modeLabelActive,
              ]}
            >
              {mode.id.replace('_', ' ').toUpperCase()}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  label: {
    fontFamily: 'monospace',
    fontSize: 10,
    color: colors.text.muted,
    marginBottom: 8,
    letterSpacing: 1,
  },
  modeButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  modeButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.border.DEFAULT,
    backgroundColor: colors.bg.card,
  },
  modeButtonActive: {
    borderColor: colors.primary.DEFAULT,
    backgroundColor: colors.bg.light,
  },
  modeIcon: {
    fontSize: 18,
    color: colors.text.muted,
    marginBottom: 4,
  },
  modeIconActive: {
    color: colors.primary.DEFAULT,
  },
  modeLabel: {
    fontFamily: 'monospace',
    fontSize: 8,
    color: colors.text.muted,
    textAlign: 'center',
  },
  modeLabelActive: {
    color: colors.text.DEFAULT,
  },
});
