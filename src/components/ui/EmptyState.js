import React from 'react';
import { Text, View } from 'react-native';
import { useSettings } from '../../context/SettingsContext';
import { styles } from '../../styles/appStyles';

export default function EmptyState({ text }) {
  const { theme } = useSettings();

  return (
    <View style={[styles.emptyState, { backgroundColor: theme.surface, borderColor: theme.surfaceVariant }]}>
      <Text style={styles.emptyIcon}>📋</Text>
      <Text style={[styles.emptyTitle, { color: theme.text }]}>Sin registros</Text>
      <Text style={[styles.emptyText, { color: theme.textSecondary }]}>{text}</Text>
    </View>
  );
}
