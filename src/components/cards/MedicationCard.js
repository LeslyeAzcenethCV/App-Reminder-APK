import React from 'react';
import { Text, View } from 'react-native';
import AppButton from '../buttons/AppButton';
import { useSettings } from '../../context/SettingsContext';
import { styles } from '../../styles/appStyles';
import { medicationDetail } from '../../utils/helpers';

export default function MedicationCard({ item, onToggle, onEdit, onDelete }) {
  const { theme, fontScale } = useSettings();

  return (
    <View style={[styles.medCard, { backgroundColor: theme.surface, borderColor: theme.surfaceVariant }]}>
      <View style={styles.medHeader}>
        <View style={[styles.statusDot, { borderColor: theme.primary }, item.done && { backgroundColor: theme.success, borderColor: theme.success }]} />
        <View style={{ flex: 1 }}>
          <Text style={[styles.medName, { color: item.done ? theme.textSecondary : theme.text, fontSize: 16 * fontScale }, item.done && styles.doneText]}>
            {item.name}
          </Text>
          <Text style={[styles.medDetail, { color: theme.textSecondary, fontSize: 13 * fontScale }]}>
            {medicationDetail(item)}
          </Text>
        </View>
      </View>

      <View style={styles.cardActions}>
        <AppButton title={item.done ? 'Pendiente' : 'Tomado'} onPress={onToggle} variant="secondary" style={styles.cardButton} />
        <AppButton title="Editar" onPress={onEdit} style={styles.cardButton} />
        <AppButton title="Eliminar" onPress={onDelete} variant="danger" style={styles.cardButton} />
      </View>
    </View>
  );
}
