import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, APP_NAME, APP_VERSION } from '@/constants';
import { Card } from '@/components/ui/Card';
import { useHaptics } from '@/hooks';
import { useStore } from '@/store';

export default function SettingsScreen() {
  const { onTap } = useHaptics();
  const settings = useStore((state) => state.settings);
  const updateSettings = useStore((state) => state.updateSettings);
  const setLargeTargets = useStore((state) => state.setLargeTargets);
  const setReducedMotion = useStore((state) => state.setReducedMotion);
  const setSwitchScanning = useStore((state) => state.setSwitchScanning);

  const handleToggle = async (key: string, value: boolean) => {
    await onTap();
    switch (key) {
      case 'large_targets':
        setLargeTargets(value);
        break;
      case 'reduced_motion':
        setReducedMotion(value);
        break;
      case 'switch_scanning':
        setSwitchScanning(value);
        break;
      case 'sync_enabled':
        updateSettings({ sync_enabled: value });
        break;
      case 'analytics_enabled':
        updateSettings({ analytics_enabled: value });
        break;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title}>// SETTINGS</Text>
        <Text style={styles.subtitle}>Customize your experience</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Accessibility */}
        <Text style={styles.sectionTitle}>ACCESSIBILITY</Text>

        <Card>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingName}>Large Touch Targets</Text>
              <Text style={styles.settingDescription}>Bigger buttons for easier tapping</Text>
            </View>
            <Switch
              value={settings.large_targets}
              onValueChange={(v) => handleToggle('large_targets', v)}
              trackColor={{ false: colors.border.DEFAULT, true: colors.primary.DEFAULT }}
              thumbColor={colors.text.DEFAULT}
            />
          </View>
        </Card>

        <Card>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingName}>Reduced Motion</Text>
              <Text style={styles.settingDescription}>Minimize animations</Text>
            </View>
            <Switch
              value={settings.reduced_motion}
              onValueChange={(v) => handleToggle('reduced_motion', v)}
              trackColor={{ false: colors.border.DEFAULT, true: colors.primary.DEFAULT }}
              thumbColor={colors.text.DEFAULT}
            />
          </View>
        </Card>

        <Card>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingName}>Switch Scanning</Text>
              <Text style={styles.settingDescription}>Navigate with external switch</Text>
            </View>
            <Switch
              value={settings.switch_scanning}
              onValueChange={(v) => handleToggle('switch_scanning', v)}
              trackColor={{ false: colors.border.DEFAULT, true: colors.primary.DEFAULT }}
              thumbColor={colors.text.DEFAULT}
            />
          </View>
        </Card>

        {/* Privacy */}
        <Text style={styles.sectionTitle}>PRIVACY</Text>

        <Card>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingName}>Cloud Sync</Text>
              <Text style={styles.settingDescription}>Sync boards across devices</Text>
            </View>
            <Switch
              value={settings.sync_enabled}
              onValueChange={(v) => handleToggle('sync_enabled', v)}
              trackColor={{ false: colors.border.DEFAULT, true: colors.primary.DEFAULT }}
              thumbColor={colors.text.DEFAULT}
            />
          </View>
        </Card>

        <Card>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingName}>Usage Analytics</Text>
              <Text style={styles.settingDescription}>Help improve RESONANCE</Text>
            </View>
            <Switch
              value={settings.analytics_enabled}
              onValueChange={(v) => handleToggle('analytics_enabled', v)}
              trackColor={{ false: colors.border.DEFAULT, true: colors.primary.DEFAULT }}
              thumbColor={colors.text.DEFAULT}
            />
          </View>
        </Card>

        {/* Privacy Commitment */}
        <Card style={styles.privacyCard}>
          <Text style={styles.privacyTitle}>YOUR DATA, YOUR CONTROL</Text>
          <Text style={styles.privacyText}>[/] Communication logs stay on YOUR device</Text>
          <Text style={styles.privacyText}>[/] We cannot read what you say</Text>
          <Text style={styles.privacyText}>[/] Export or delete all data anytime</Text>
        </Card>

        {/* About */}
        <Text style={styles.sectionTitle}>ABOUT</Text>

        <Card>
          <Text style={styles.aboutName}>{APP_NAME}</Text>
          <Text style={styles.aboutVersion}>Version {APP_VERSION}</Text>
          <Text style={styles.aboutTagline}>Communication Without Barriers</Text>
          <View style={styles.aboutDivider} />
          <Text style={styles.aboutNote}>
            Built by VERIDIAN SYNTHETICS{'\n'}
            15% of revenue supports free SANCTUARIES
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
  sectionTitle: {
    fontFamily: 'monospace',
    fontSize: 10,
    color: colors.text.muted,
    letterSpacing: 1,
    marginTop: 8,
    marginBottom: 4,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingName: {
    fontFamily: 'monospace',
    fontSize: 14,
    color: colors.text.DEFAULT,
    fontWeight: '600',
  },
  settingDescription: {
    fontFamily: 'monospace',
    fontSize: 11,
    color: colors.text.muted,
    marginTop: 2,
  },
  privacyCard: {
    borderColor: colors.mint,
  },
  privacyTitle: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: colors.mint,
    fontWeight: '600',
    marginBottom: 8,
  },
  privacyText: {
    fontFamily: 'monospace',
    fontSize: 11,
    color: colors.text.DEFAULT,
    marginBottom: 4,
  },
  aboutName: {
    fontFamily: 'monospace',
    fontSize: 18,
    color: colors.primary.DEFAULT,
    fontWeight: '600',
  },
  aboutVersion: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: colors.text.muted,
    marginTop: 2,
  },
  aboutTagline: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: colors.text.DEFAULT,
    marginTop: 8,
  },
  aboutDivider: {
    height: 1,
    backgroundColor: colors.border.DEFAULT,
    marginVertical: 12,
  },
  aboutNote: {
    fontFamily: 'monospace',
    fontSize: 10,
    color: colors.text.muted,
    lineHeight: 16,
  },
});
