import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import Screen from '../components/layout/Screen';
import StatCard from '../components/cards/StatCard';
import { useSettings } from '../context/SettingsContext';
import { styles } from '../styles/appStyles';
import { completion } from '../utils/helpers';
import { weekSummary } from '../utils/dateUtils';

export default function StatsScreen({ medications, history }) {
  const { theme, fontScale } = useSettings();
  const stats = completion(medications, history);

  const bars = [
    { label: 'Tomados', value: stats.completed, total: Math.max(stats.total, 1), color: theme.success },
    { label: 'Pendientes', value: stats.pending, total: Math.max(stats.total, 1), color: theme.warning },
    { label: 'Tomas hoy', value: stats.todayTakes, total: Math.max(history.length, 1), color: theme.primary }
  ];

  return (
    <Screen contentStyle={{ paddingTop: 26, paddingBottom: 86 }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 22, paddingBottom: 120 }}>
        <Text style={[styles.screenTitle, { color: theme.text, fontSize: 28 * fontScale }]}>Estadísticas</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary, marginBottom: 18 }]}>Resumen visual del tratamiento y seguimiento.</Text>

        <View style={styles.statsRowNoPadding}>
          <StatCard icon="📋" label="Historial" value={stats.historyCount} />
          <StatCard icon="📅" label="Hoy" value={stats.todayTakes} />
        </View>

        <View style={[styles.percentBox, { backgroundColor: theme.primary }]}>
          <Text style={styles.percentBig}>{stats.percent}%</Text>
          <Text style={styles.percentLabel}>Cumplimiento actual</Text>
        </View>

        {bars.map((bar) => {
          const width = `${Math.min(100, Math.round((bar.value / bar.total) * 100))}%`;

          return (
            <View key={bar.label} style={[styles.barCard, { backgroundColor: theme.surface, borderColor: theme.surfaceVariant }]}>
              <View style={styles.barHeader}>
                <Text style={[styles.barLabel, { color: theme.text }]}>{bar.label}</Text>
                <Text style={[styles.barValue, { color: theme.textSecondary }]}>{bar.value}</Text>
              </View>
              <View style={[styles.barTrack, { backgroundColor: theme.surfaceVariant }]}>
                <View style={[styles.barFill, { backgroundColor: bar.color, width }]} />
              </View>
            </View>
          );
        })}

        <View style={[styles.weekCard, { backgroundColor: theme.surface, borderColor: theme.surfaceVariant }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Calendario semanal</Text>
          <View style={styles.weekRow}>
            {weekSummary(history).map((day) => (
              <View key={day.key} style={[styles.dayBox, { backgroundColor: day.count > 0 ? theme.primaryLight : theme.surfaceVariant }]}>
                <Text style={[styles.dayLabel, { color: day.count > 0 ? theme.primary : theme.textSecondary }]}>{day.label}</Text>
                <Text style={[styles.dayCount, { color: day.count > 0 ? theme.primary : theme.textSecondary }]}>{day.count}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}
