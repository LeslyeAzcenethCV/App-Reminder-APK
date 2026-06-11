import React, { useMemo, useState } from 'react';
import { Alert, FlatList, Pressable, Text, View } from 'react-native';
import AppButton from '../components/buttons/AppButton';
import CustomInput from '../components/inputs/CustomInput';
import MedicationCard from '../components/cards/MedicationCard';
import StatCard from '../components/cards/StatCard';
import Screen from '../components/layout/Screen';
import Avatar from '../components/ui/Avatar';
import EmptyState from '../components/ui/EmptyState';
import TabsMenu from '../components/navigation/TabsMenu';
import { useSettings } from '../context/SettingsContext';
import { styles } from '../styles/appStyles';
import { completion, createId } from '../utils/helpers';
import { nowText, todayKey } from '../utils/dateUtils';
import { notifyMedicationTaken } from '../services/notificationService';
import { showFeedback } from '../services/feedbackService';

export default function DashboardScreen({ user, medications, setMedications, history, setHistory, navigate }) {
  const { theme, fontScale, settings } = useSettings();
  const [activeTab, setActiveTab] = useState('Todos');
  const [searchText, setSearchText] = useState('');
  const [sortMode, setSortMode] = useState('Hora');
  const stats = completion(medications, history);

  const filtered = useMemo(() => {
    let result = medications;

    if (activeTab === 'Tomados') result = result.filter((m) => m.done);
    if (activeTab === 'Pendientes') result = result.filter((m) => !m.done);

    if (searchText.trim()) {
      const term = searchText.trim().toLowerCase();
      result = result.filter((m) =>
        String(m.name || '').toLowerCase().includes(term) ||
        String(m.dose || '').toLowerCase().includes(term) ||
        String(m.instructions || '').toLowerCase().includes(term)
      );
    }

    result = [...result].sort((a, b) => {
      if (sortMode === 'Nombre') return String(a.name || '').localeCompare(String(b.name || ''));
      if (sortMode === 'Estado') return Number(a.done) - Number(b.done);
      return String(a.time || '').localeCompare(String(b.time || ''));
    });

    return result;
  }, [activeTab, medications, searchText, sortMode]);

  const toggle = async (item) => {
    const nextDone = !item.done;

    setMedications((current) => current.map((m) => (m.id === item.id ? { ...m, done: nextDone } : m)));

    if (nextDone) {
      const record = {
        id: createId(),
        medicationId: item.id,
        medicationName: item.name,
        dose: item.dose,
        takenAt: nowText(),
        dateKey: todayKey(),
        status: 'Tomado'
      };

      setHistory((current) => [record, ...current]);

      if (settings.notificationsEnabled) {
        await notifyMedicationTaken(item.name);
      }

      showFeedback('Toma registrada en el historial.');
    } else {
      showFeedback('Medicamento marcado como pendiente.');
    }
  };

  const remove = (item) => {
    const doDelete = () => {
      setMedications((current) => current.filter((m) => m.id !== item.id));
      showFeedback('Medicamento eliminado correctamente.');
    };

    if (typeof window !== 'undefined' && typeof window.confirm === 'function') {
      if (window.confirm(`¿Eliminar ${item.name}?`)) doDelete();
      return;
    }

    Alert.alert('Eliminar', `¿Eliminar ${item.name}?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: doDelete }
    ]);
  };

  return (
    <Screen contentStyle={{ paddingTop: 22, paddingBottom: 86 }}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: theme.text, fontSize: 28 * fontScale }]}>Hola, {user?.name?.split(' ')[0]}</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>Tus medicamentos para hoy</Text>
        </View>
        <Avatar initials={(user?.name || 'M').slice(0, 1)} imageUri={settings.profileImageUri} onPress={() => settings.profileImageUri && navigate('ImageViewer')} />
      </View>

      <View style={styles.statsRow}>
        <StatCard icon="💊" label="Total" value={stats.total} />
        <StatCard icon="✅" label="Tomados" value={stats.completed} />
        <StatCard icon="⏳" label="Pendientes" value={stats.pending} />
      </View>

      <View style={[styles.progressCard, { backgroundColor: theme.primary }]}>
        <Text style={styles.progressValue}>{stats.percent}%</Text>
        <Text style={styles.progressText}>Cumplimiento del tratamiento registrado</Text>
      </View>

      <TabsMenu activeTab={activeTab} setActiveTab={setActiveTab} />

      <View style={styles.searchSection}>
        <CustomInput
          label="Buscar medicamento"
          helper="Busca por nombre, dosis o indicaciones."
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Ej. Paracetamol"
        />

        <View style={styles.sortRow}>
          {['Hora', 'Nombre', 'Estado'].map((mode) => (
            <Pressable
              key={mode}
              style={[
                styles.sortChip,
                {
                  borderColor: theme.border,
                  backgroundColor: sortMode === mode ? theme.primaryLight : theme.surface
                }
              ]}
              onPress={() => setSortMode(mode)}
            >
              <Text style={[styles.sortChipText, { color: sortMode === mode ? theme.primary : theme.textSecondary }]}>
                {mode}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={<AppButton title="+ Nuevo medicamento" onPress={() => navigate('AddMedication')} style={{ marginBottom: 14 }} />}
        ListEmptyComponent={<EmptyState text="No hay medicamentos aquí. Agrega uno nuevo o cambia el filtro." />}
        renderItem={({ item }) => (
          <MedicationCard
            item={item}
            onToggle={() => toggle(item)}
            onEdit={() => navigate('AddMedication', { medicationId: item.id })}
            onDelete={() => remove(item)}
          />
        )}
      />
    </Screen>
  );
}
