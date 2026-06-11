import React from 'react';
import { Text, View } from 'react-native';
import { useSettings } from '../../context/SettingsContext';
import { styles } from '../../styles/appStyles';

export default function StatCard({ icon, label, value }) {
  const { theme, fontScale } = useSettings();

  return (
    <View style={[styles.statCard, { backgroundColor: theme.surface, borderColor: theme.surfaceVariant }]}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={[styles.statValue, { color: theme.primary, fontSize: 22 * fontScale }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: theme.textSecondary }]}>{label}</Text>
    </View>
  );
}
