import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/constants/Colors';
import { Card } from '@/components/ui/Card';
import { useHaptics } from '@/hooks';

// Placeholder boards for initial testing
const PLACEHOLDER_BOARDS = [
  { id: '1', name: 'Core Words', description: 'Essential vocabulary for everyday communication', buttonCount: 12 },
  { id: '2', name: 'Food & Drink', description: 'Meals, snacks, and beverages', buttonCount: 24 },
  { id: '3', name: 'Feelings', description: 'Express emotions and states', buttonCount: 16 },
  { id: '4', name: 'Activities', description: 'Things to do', buttonCount: 20 },
];

export default function BoardsScreen() {
  const { onTap } = useHaptics();

  const handleBoardPress = async (boardId: string) => {
    await onTap();
    // TODO: Navigate to board
    console.log('Navigate to board:', boardId);
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title}>// VOCABULARY BOARDS</Text>
        <Text style={styles.subtitle}>Manage your communication boards</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {PLACEHOLDER_BOARDS.map((board) => (
          <Pressable
            key={board.id}
            onPress={() => handleBoardPress(board.id)}
          >
            <Card style={styles.boardCard}>
              <View style={styles.boardHeader}>
                <Text style={styles.boardName}>{board.name}</Text>
                <Text style={styles.boardCount}>[{board.buttonCount}]</Text>
              </View>
              <Text style={styles.boardDescription}>{board.description}</Text>
            </Card>
          </Pressable>
        ))}

        <Pressable onPress={async () => { await onTap(); }}>
          <Card style={styles.addBoard}>
            <Text style={styles.addBoardText}>[+] CREATE NEW BOARD</Text>
          </Card>
        </Pressable>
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
  boardCard: {
    marginBottom: 0,
  },
  boardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  boardName: {
    fontFamily: 'monospace',
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.DEFAULT,
  },
  boardCount: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: colors.primary.DEFAULT,
  },
  boardDescription: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: colors.text.muted,
  },
  addBoard: {
    alignItems: 'center',
    justifyContent: 'center',
    borderStyle: 'dashed',
    paddingVertical: 24,
  },
  addBoardText: {
    fontFamily: 'monospace',
    fontSize: 14,
    color: colors.primary.DEFAULT,
  },
});
