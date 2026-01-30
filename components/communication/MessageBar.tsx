import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Image,
  StyleSheet,
} from 'react-native';
import { colors } from '../../constants/Colors';
import { useHaptics } from '../../hooks';
import type { SentenceSymbol } from '../../types';

interface MessageBarProps {
  symbols: SentenceSymbol[];
  onSpeak: () => void;
  onClear: () => void;
  onBackspace: () => void;
}

export function MessageBar({
  symbols,
  onSpeak,
  onClear,
  onBackspace,
}: MessageBarProps) {
  const { onTap, onSpeak: hapticSpeak } = useHaptics();

  const handleSpeak = async () => {
    await hapticSpeak();
    onSpeak();
  };

  const handleClear = async () => {
    await onTap();
    onClear();
  };

  const handleBackspace = async () => {
    await onTap();
    onBackspace();
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        style={styles.symbolRow}
        contentContainerStyle={styles.symbolRowContent}
        showsHorizontalScrollIndicator={false}
        accessibilityLabel="Current message"
      >
        {symbols.length === 0 ? (
          <Text style={styles.placeholder}>// TAP SYMBOLS TO BUILD MESSAGE</Text>
        ) : (
          symbols.map((item, index) => (
            <View key={index} style={styles.messageSymbol}>
              {item.symbol.image_uri ? (
                <Image
                  source={{ uri: item.symbol.image_uri }}
                  style={styles.smallSymbol}
                  resizeMode="contain"
                />
              ) : (
                <View style={styles.symbolPlaceholder}>
                  <Text style={styles.symbolPlaceholderText}>
                    {item.symbol.name.charAt(0).toUpperCase()}
                  </Text>
                </View>
              )}
              <Text style={styles.symbolLabel} numberOfLines={1}>
                {item.symbol.name}
              </Text>
            </View>
          ))
        )}
      </ScrollView>

      <View style={styles.actions}>
        <Pressable
          onPress={handleBackspace}
          style={styles.actionButton}
          accessibilityLabel="Delete last symbol"
          accessibilityRole="button"
          disabled={symbols.length === 0}
        >
          <Text
            style={[
              styles.actionText,
              symbols.length === 0 && styles.actionTextDisabled,
            ]}
          >
            [←]
          </Text>
        </Pressable>

        <Pressable
          onPress={handleClear}
          style={styles.actionButton}
          accessibilityLabel="Clear all"
          accessibilityRole="button"
          disabled={symbols.length === 0}
        >
          <Text
            style={[
              styles.actionText,
              symbols.length === 0 && styles.actionTextDisabled,
            ]}
          >
            [X]
          </Text>
        </Pressable>

        <Pressable
          onPress={handleSpeak}
          style={[styles.actionButton, styles.speakButton]}
          accessibilityLabel="Speak message"
          accessibilityRole="button"
          disabled={symbols.length === 0}
        >
          <Text
            style={[
              styles.actionText,
              styles.speakText,
              symbols.length === 0 && styles.actionTextDisabled,
            ]}
          >
            [▶ SPEAK]
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.card,
    borderWidth: 1,
    borderColor: colors.border.DEFAULT,
    borderRadius: 4,
    padding: 8,
    minHeight: 72,
  },
  symbolRow: {
    flex: 1,
  },
  symbolRowContent: {
    alignItems: 'center',
    gap: 8,
    paddingRight: 8,
  },
  placeholder: {
    fontFamily: 'monospace',
    fontSize: 10,
    color: colors.text.muted,
    letterSpacing: 1,
  },
  messageSymbol: {
    alignItems: 'center',
    width: 48,
  },
  smallSymbol: {
    width: 32,
    height: 32,
  },
  symbolPlaceholder: {
    width: 32,
    height: 32,
    backgroundColor: colors.bg.light,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbolPlaceholderText: {
    fontFamily: 'monospace',
    fontSize: 14,
    color: colors.text.muted,
  },
  symbolLabel: {
    fontFamily: 'monospace',
    fontSize: 8,
    color: colors.text.DEFAULT,
    textAlign: 'center',
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginLeft: 8,
    borderLeftWidth: 1,
    borderLeftColor: colors.border.DEFAULT,
    paddingLeft: 8,
  },
  actionButton: {
    padding: 8,
  },
  actionText: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: colors.text.DEFAULT,
  },
  actionTextDisabled: {
    color: colors.text.muted,
  },
  speakButton: {
    backgroundColor: colors.primary.DEFAULT,
    borderRadius: 4,
  },
  speakText: {
    color: colors.bg.DEFAULT,
    fontWeight: '600',
  },
});
