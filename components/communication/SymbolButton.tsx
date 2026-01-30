import React from 'react';
import { Pressable, Text, Image, StyleSheet, View } from 'react-native';
import { colors } from '../../constants/Colors';
import { useHaptics } from '../../hooks';
import { TOUCH_TARGETS } from '../../constants';
import type { Symbol } from '../../types';

interface SymbolButtonProps {
  symbol: Symbol;
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
  labelPosition?: 'above' | 'below';
  onPress: (symbol: Symbol) => void;
  disabled?: boolean;
}

const SIZE_MAP = {
  small: { button: TOUCH_TARGETS.small, image: 32, text: 10 },
  medium: { button: TOUCH_TARGETS.medium, image: 40, text: 12 },
  large: { button: TOUCH_TARGETS.large, image: 56, text: 14 },
};

export function SymbolButton({
  symbol,
  size = 'medium',
  showLabel = true,
  labelPosition = 'below',
  onPress,
  disabled = false,
}: SymbolButtonProps) {
  const { onTap } = useHaptics();

  const handlePress = async () => {
    if (!disabled) {
      await onTap();
      onPress(symbol);
    }
  };

  const s = SIZE_MAP[size];

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        { width: s.button, height: s.button },
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
      ]}
      accessibilityLabel={symbol.name}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
    >
      {showLabel && labelPosition === 'above' && (
        <Text style={[styles.label, { fontSize: s.text }]} numberOfLines={1}>
          {symbol.name}
        </Text>
      )}

      {symbol.image_uri ? (
        <Image
          source={{ uri: symbol.image_uri }}
          style={{ width: s.image, height: s.image }}
          resizeMode="contain"
          accessibilityElementsHidden
        />
      ) : (
        <View style={[styles.placeholder, { width: s.image, height: s.image }]}>
          <Text style={styles.placeholderText}>
            {symbol.name.charAt(0).toUpperCase()}
          </Text>
        </View>
      )}

      {showLabel && labelPosition === 'below' && (
        <Text style={[styles.label, { fontSize: s.text }]} numberOfLines={1}>
          {symbol.name}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg.card,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.border.DEFAULT,
    padding: 4,
  },
  pressed: {
    borderColor: colors.primary.DEFAULT,
    backgroundColor: colors.bg.light,
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    fontFamily: 'monospace',
    color: colors.text.DEFAULT,
    textAlign: 'center',
    marginVertical: 2,
  },
  placeholder: {
    backgroundColor: colors.bg.light,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontFamily: 'monospace',
    fontSize: 20,
    color: colors.text.muted,
  },
});
