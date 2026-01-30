import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/constants/Colors';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useVoice, useHaptics } from '@/hooks';
import { useStore } from '@/store';

export default function VoiceScreen() {
  const { voices, speaking, speakText, loadVoices } = useVoice();
  const { onTap } = useHaptics();
  const settings = useStore((state) => state.settings);
  const setVoiceRate = useStore((state) => state.setVoiceRate);
  const setVoicePitch = useStore((state) => state.setVoicePitch);

  useEffect(() => {
    loadVoices();
  }, [loadVoices]);

  const handleTestVoice = async () => {
    await speakText('Hello, I am RESONANCE. Communication without barriers.');
  };

  const adjustRate = async (delta: number) => {
    await onTap();
    const newRate = Math.max(0.5, Math.min(2.0, settings.voice_rate + delta));
    setVoiceRate(newRate);
  };

  const adjustPitch = async (delta: number) => {
    await onTap();
    const newPitch = Math.max(0.5, Math.min(2.0, settings.voice_pitch + delta));
    setVoicePitch(newPitch);
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title}>// VOICE SETTINGS</Text>
        <Text style={styles.subtitle}>Customize how RESONANCE speaks</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Current Voice */}
        <Card>
          <Text style={styles.cardTitle}>CURRENT VOICE</Text>
          <Text style={styles.voiceType}>
            {settings.voice_type === 'native' ? 'System Default' : 'Custom Voice'}
          </Text>
          <View style={styles.tierBadge}>
            <Text style={styles.tierBadgeText}>[FREE TIER]</Text>
          </View>
        </Card>

        {/* Voice Rate */}
        <Card>
          <Text style={styles.cardTitle}>SPEECH RATE</Text>
          <View style={styles.sliderRow}>
            <Pressable onPress={() => adjustRate(-0.1)} style={styles.adjustButton}>
              <Text style={styles.adjustButtonText}>[-]</Text>
            </Pressable>
            <Text style={styles.sliderValue}>{settings.voice_rate.toFixed(1)}x</Text>
            <Pressable onPress={() => adjustRate(0.1)} style={styles.adjustButton}>
              <Text style={styles.adjustButtonText}>[+]</Text>
            </Pressable>
          </View>
        </Card>

        {/* Voice Pitch */}
        <Card>
          <Text style={styles.cardTitle}>PITCH</Text>
          <View style={styles.sliderRow}>
            <Pressable onPress={() => adjustPitch(-0.1)} style={styles.adjustButton}>
              <Text style={styles.adjustButtonText}>[-]</Text>
            </Pressable>
            <Text style={styles.sliderValue}>{settings.voice_pitch.toFixed(1)}x</Text>
            <Pressable onPress={() => adjustPitch(0.1)} style={styles.adjustButton}>
              <Text style={styles.adjustButtonText}>[+]</Text>
            </Pressable>
          </View>
        </Card>

        {/* Test Button */}
        <Button
          title={speaking ? 'Speaking...' : '[>] TEST VOICE'}
          onPress={handleTestVoice}
          disabled={speaking}
          variant="primary"
          size="large"
        />

        {/* Premium Upsell */}
        <Card style={styles.upsellCard}>
          <Text style={styles.upsellTitle}>VOICE CLONING</Text>
          <Text style={styles.upsellText}>
            Clone your own voice or choose from premium voices with the Voice tier.
          </Text>
          <Text style={styles.upsellPrice}>$9.99/month</Text>
          <Text style={styles.upsellNote}>
            15% of your subscription supports free SANCTUARIES
          </Text>
        </Card>

        {/* Available Voices */}
        <Card>
          <Text style={styles.cardTitle}>SYSTEM VOICES ({voices.length})</Text>
          <Text style={styles.voicesNote}>
            {voices.length > 0
              ? `${voices.length} voices available on this device`
              : 'Loading voices...'}
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.DEFAULT,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.DEFAULT,
  },
  title: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: colors.text.muted,
    letterSpacing: 1,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: 'monospace',
    fontSize: 14,
    color: colors.text.DEFAULT,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    gap: 12,
  },
  cardTitle: {
    fontFamily: 'monospace',
    fontSize: 10,
    color: colors.text.muted,
    letterSpacing: 1,
    marginBottom: 8,
  },
  voiceType: {
    fontFamily: 'monospace',
    fontSize: 16,
    color: colors.text.DEFAULT,
    fontWeight: '600',
  },
  tierBadge: {
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  tierBadgeText: {
    fontFamily: 'monospace',
    fontSize: 10,
    color: colors.mint,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  adjustButton: {
    padding: 12,
  },
  adjustButtonText: {
    fontFamily: 'monospace',
    fontSize: 18,
    color: colors.primary.DEFAULT,
  },
  sliderValue: {
    fontFamily: 'monospace',
    fontSize: 24,
    color: colors.text.DEFAULT,
    minWidth: 60,
    textAlign: 'center',
  },
  upsellCard: {
    borderColor: colors.primary.dark,
  },
  upsellTitle: {
    fontFamily: 'monospace',
    fontSize: 14,
    color: colors.primary.DEFAULT,
    fontWeight: '600',
    marginBottom: 8,
  },
  upsellText: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: colors.text.DEFAULT,
    marginBottom: 8,
  },
  upsellPrice: {
    fontFamily: 'monospace',
    fontSize: 16,
    color: colors.text.DEFAULT,
    fontWeight: '600',
    marginBottom: 4,
  },
  upsellNote: {
    fontFamily: 'monospace',
    fontSize: 10,
    color: colors.text.muted,
  },
  voicesNote: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: colors.text.muted,
  },
});
