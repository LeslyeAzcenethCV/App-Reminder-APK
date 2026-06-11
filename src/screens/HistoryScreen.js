import React from 'react';
import { Alert, FlatList, Text, View } from 'react-native';
import AppButton from '../components/buttons/AppButton';
import Screen from '../components/layout/Screen';
import EmptyState from '../components/ui/EmptyState';
import { useSettings } from '../context/SettingsContext';
import { styles } from '../styles/appStyles';
import { exportHistoryPdf, shareHistoryToWhatsApp } from '../services/exportService';

export default function HistoryScreen({ history, setHistory, userEmail }) {
  const { theme, fontScale } = useSettings();

  const clearHistory = () => {
    const clear = () => setHistory([]);

    if (typeof window !== 'undefined' && typeof window.confirm === 'function') {
      if (window.confirm('¿Deseas limpiar el historial de tomas?')) clear();
      return;
    }

    Alert.alert('Historial', '¿Deseas limpiar el historial de tomas?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Limpiar', style: 'destructive', onPress: clear }
    ]);
  };

  return (
    <Screen contentStyle={{ paddingTop: 26, paddingBottom: 86 }}>
      <View style={styles.headerOnly}>
        <Text style={[styles.screenTitle, { color: theme.text, fontSize: 28 * fontScale }]}>Historial</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>Registro completo de tomas realizadas.</Text>
      </View>

      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={history.length > 0 ? (
          <View style={styles.historyHeaderActionsColumn}>
            <View style={styles.historyHeaderActions}>
              <AppButton title="Generar PDF" onPress={() => exportHistoryPdf(history, userEmail)} style={{ flex: 1 }} />
              <AppButton title="WhatsApp Web" onPress={() => shareHistoryToWhatsApp(history, userEmail, 'web')} variant="secondary" style={{ flex: 1 }} />
            </View>
            <View style={styles.historyHeaderActions}>
              <AppButton title="WhatsApp Desktop" onPress={() => shareHistoryToWhatsApp(history, userEmail, 'desktop')} variant="secondary" style={{ flex: 1 }} />
              <AppButton title="Limpiar" variant="danger" onPress={clearHistory} style={{ flex: 1 }} />
            </View>
          </View>
        ) : null}
        ListEmptyComponent={<EmptyState text="Todavía no hay tomas registradas. Marca un medicamento como tomado para generar historial." />}
        renderItem={({ item }) => (
          <View style={[styles.historyCard, { backgroundColor: theme.surface, borderColor: theme.surfaceVariant }]}>
            <Text style={[styles.historyTitle, { color: theme.text }]}>{item.medicationName}</Text>
            <Text style={[styles.historyText, { color: theme.textSecondary }]}>Dosis: {item.dose}</Text>
            <Text style={[styles.historyText, { color: theme.textSecondary }]}>Fecha: {item.takenAt}</Text>
            <Text style={[styles.historyStatus, { color: theme.success }]}>{item.status}</Text>
          </View>
        )}
      />
    </Screen>
  );
}
