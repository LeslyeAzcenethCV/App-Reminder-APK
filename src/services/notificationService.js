import { Alert, Platform } from 'react-native';
import { nextDateForTime } from '../utils/dateUtils';

let Notifications = null;

try {
  Notifications = require('expo-notifications');
} catch {
  Notifications = null;
}

export async function requestNotificationPermission() {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined') {
      window.alert('Notificaciones simuladas activadas para la versión web.');
    }
    return true;
  }

  if (!Notifications) {
    Alert.alert('Notificaciones', 'El módulo de notificaciones no está disponible.');
    return false;
  }

  try {
    const current = await Notifications.getPermissionsAsync();
    let status = current.status;

    if (status !== 'granted') {
      const requested = await Notifications.requestPermissionsAsync();
      status = requested.status;
    }

    if (status !== 'granted') {
      Alert.alert('Permiso requerido', 'No se otorgó permiso para notificaciones.');
      return false;
    }

    Alert.alert('Notificaciones', 'Permiso de notificaciones activado.');
    return true;
  } catch {
    Alert.alert('Notificaciones', 'No fue posible activar notificaciones.');
    return false;
  }
}

export async function notifyMedicationTaken(name) {
  if (Platform.OS === 'web' || !Notifications) return;

  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'MediReminder',
        body: `${name} fue marcado como tomado.`
      },
      trigger: null
    });
  } catch {}
}

export async function scheduleMedicationReminder(medication, notificationsEnabled) {
  if (!notificationsEnabled) return;

  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined') {
      window.alert(`Recordatorio simulado: ${medication.name} programado a las ${medication.time}.`);
    }
    return;
  }

  if (!Notifications) return;

  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Recordatorio de medicamento',
        body: `Es hora de tomar ${medication.name} (${medication.dose}).`
      },
      trigger: nextDateForTime(medication.time)
    });
  } catch {}
}
