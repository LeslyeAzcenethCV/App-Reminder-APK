import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, View } from 'react-native';
import AppButton from '../components/buttons/AppButton';
import CustomInput from '../components/inputs/CustomInput';
import TopBar from '../components/layout/TopBar';
import { useSettings } from '../context/SettingsContext';
import { styles } from '../styles/appStyles';
import { createId, isBlank } from '../utils/helpers';
import { nowText } from '../utils/dateUtils';
import { scheduleMedicationReminder } from '../services/notificationService';
import { showFeedback } from '../services/feedbackService';

export default function AddMedicationScreen({ params, medications, setMedications, onBack }) {
  const { theme, settings } = useSettings();
  const current = medications.find((item) => item.id === params?.medicationId);
  const isEditing = Boolean(current);

  const [name, setName] = useState(current?.name || '');
  const [dose, setDose] = useState(current?.dose || '');
  const [time, setTime] = useState(current?.time || '08:00');
  const [frequency, setFrequency] = useState(current?.frequency || 'Diario');
  const [instructions, setInstructions] = useState(current?.instructions || '');

  const save = async () => {
    if (isBlank(name) || isBlank(dose) || isBlank(time)) {
      Alert.alert('Datos incompletos', 'Agrega nombre, dosis y hora para guardar el medicamento.');
      return;
    }

    const data = {
      id: current?.id || createId(),
      name: name.trim(),
      dose: dose.trim(),
      time: time.trim(),
      frequency: frequency.trim() || 'Diario',
      instructions: instructions.trim() || 'Sin instrucciones adicionales.',
      done: current?.done || false,
      createdAt: current?.createdAt || nowText()
    };

    if (isEditing) {
      setMedications((list) => list.map((m) => (m.id === data.id ? data : m)));
    } else {
      setMedications((list) => [data, ...list]);
    }

    await scheduleMedicationReminder(data, settings.notificationsEnabled);
    showFeedback(isEditing ? 'Medicamento actualizado correctamente.' : 'Medicamento guardado correctamente.');
    onBack();
  };

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.background }]}>
      <TopBar title={isEditing ? 'Editar medicamento' : 'Nuevo medicamento'} onBack={onBack} />
      <ScrollView contentContainerStyle={styles.authContent} keyboardShouldPersistTaps="handled">
        <CustomInput label="Nombre" helper="Ejemplo: Ibuprofeno" value={name} onChangeText={setName} />
        <CustomInput label="Dosis" helper="Ejemplo: 400 mg" value={dose} onChangeText={setDose} />
        <CustomInput label="Hora" helper="Formato recomendado: 08:00" value={time} onChangeText={setTime} />
        <CustomInput label="Frecuencia" helper="Ejemplo: Diario, cada 8 horas" value={frequency} onChangeText={setFrequency} />
        <CustomInput label="Indicaciones" helper="Ejemplo: Después de comer" value={instructions} onChangeText={setInstructions} multiline />
        <View style={styles.formFooter}>
          <AppButton title="Cancelar" onPress={onBack} variant="secondary" style={{ flex: 1 }} />
          <AppButton title={isEditing ? 'Actualizar' : 'Guardar'} onPress={save} style={{ flex: 1 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
