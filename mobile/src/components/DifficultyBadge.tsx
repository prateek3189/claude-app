import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface DifficultyBadgeProps {
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

const config = {
  Easy: { bg: '#E8F5E9', text: '#2E7D32' },
  Medium: { bg: '#FFF3E0', text: '#E65100' },
  Hard: { bg: '#FCE4EC', text: '#C62828' },
};

export function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  const { bg, text } = config[difficulty] ?? config.Medium;
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.label, { color: text }]}>{difficulty}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
  },
});
