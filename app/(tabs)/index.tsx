import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/constants/Colors';
import { MessageBar } from '@/components/communication/MessageBar';
import { SymbolButton } from '@/components/communication/SymbolButton';
import { SensoryModeSwitcher } from '@/components/sensory/SensoryModeSwitcher';
import { useBoard, useVoice, useHaptics } from '@/hooks';
import type { Symbol } from '@/types';

// Demo symbols for initial testing
const DEMO_SYMBOLS: Symbol[] = [
  { id: '1', name: 'I', library: 'custom', image_uri: '', tags: ['pronoun'], locale: 'en' },
  { id: '2', name: 'want', library: 'custom', image_uri: '', tags: ['verb'], locale: 'en' },
  { id: '3', name: 'need', library: 'custom', image_uri: '', tags: ['verb'], locale: 'en' },
  { id: '4', name: 'help', library: 'custom', image_uri: '', tags: ['verb', 'noun'], locale: 'en' },
  { id: '5', name: 'more', library: 'custom', image_uri: '', tags: ['adjective'], locale: 'en' },
  { id: '6', name: 'stop', library: 'custom', image_uri: '', tags: ['verb'], locale: 'en' },
  { id: '7', name: 'yes', library: 'custom', image_uri: '', tags: ['response'], locale: 'en' },
  { id: '8', name: 'no', library: 'custom', image_uri: '', tags: ['response'], locale: 'en' },
  { id: '9', name: 'please', library: 'custom', image_uri: '', tags: ['polite'], locale: 'en' },
  { id: '10', name: 'thank you', library: 'custom', image_uri: '', tags: ['polite'], locale: 'en' },
  { id: '11', name: 'eat', library: 'custom', image_uri: '', tags: ['verb'], locale: 'en' },
  { id: '12', name: 'drink', library: 'custom', image_uri: '', tags: ['verb'], locale: 'en' },
];

export default function CommunicateScreen() {
  const {
    currentMessage,
    addSymbolToMessage,
    removeLastSymbol,
    clearMessage,
    saveMessageToHistory,
  } = useBoard();
  const { speakSymbols } = useVoice();
  const { onSuccess } = useHaptics();

  const handleSymbolPress = (symbol: Symbol) => {
    addSymbolToMessage(symbol);
  };

  const handleSpeak = async () => {
    if (currentMessage.length > 0) {
      await speakSymbols(currentMessage.map((s) => s.symbol));
      await onSuccess();
      saveMessageToHistory();
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      {/* Message Bar */}
      <View style={styles.messageBarContainer}>
        <MessageBar
          symbols={currentMessage}
          onSpeak={handleSpeak}
          onClear={clearMessage}
          onBackspace={removeLastSymbol}
        />
      </View>

      {/* Symbol Grid */}
      <ScrollView style={styles.gridContainer} contentContainerStyle={styles.gridContent}>
        <View style={styles.grid}>
          {DEMO_SYMBOLS.map((symbol) => (
            <SymbolButton
              key={symbol.id}
              symbol={symbol}
              size="large"
              showLabel={true}
              labelPosition="below"
              onPress={handleSymbolPress}
            />
          ))}
        </View>
      </ScrollView>

      {/* Sensory Mode Switcher */}
      <View style={styles.sensoryContainer}>
        <SensoryModeSwitcher />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.DEFAULT,
  },
  messageBarContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  gridContainer: {
    flex: 1,
  },
  gridContent: {
    padding: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
  },
  sensoryContainer: {
    borderTopWidth: 1,
    borderTopColor: colors.border.DEFAULT,
  },
});
