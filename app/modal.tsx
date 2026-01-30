import { StatusBar } from 'expo-status-bar';
import { Platform, StyleSheet, View, Text, ScrollView } from 'react-native';

import { colors } from '@/constants/Colors';
import { Card } from '@/components/ui/Card';

export default function ModalScreen() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>// QUICK SETTINGS</Text>

        <Card>
          <Text style={styles.cardTitle}>RESONANCE</Text>
          <Text style={styles.cardText}>
            Sensory-First AAC Communication App
          </Text>
          <Text style={styles.cardSubtext}>
            Communication Without Barriers
          </Text>
        </Card>

        <Card>
          <Text style={styles.cardTitle}>SENSORY FEEDBACK</Text>
          <Text style={styles.cardText}>
            Adjust haptics, visuals, and audio from the main communication screen.
          </Text>
        </Card>

        <Card>
          <Text style={styles.cardTitle}>NEED HELP?</Text>
          <Text style={styles.cardText}>
            Visit resonance.io/help for guides and tutorials.
          </Text>
        </Card>
      </ScrollView>

      {/* Use a light status bar on iOS to account for the black space above the modal */}
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.DEFAULT,
  },
  content: {
    padding: 16,
    gap: 12,
  },
  title: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: colors.text.muted,
    letterSpacing: 1,
    marginBottom: 8,
  },
  cardTitle: {
    fontFamily: 'monospace',
    fontSize: 10,
    color: colors.text.muted,
    letterSpacing: 1,
    marginBottom: 8,
  },
  cardText: {
    fontFamily: 'monospace',
    fontSize: 14,
    color: colors.text.DEFAULT,
  },
  cardSubtext: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: colors.primary.DEFAULT,
    marginTop: 4,
  },
});
