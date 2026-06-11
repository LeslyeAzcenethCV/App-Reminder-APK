import { Alert, Platform } from 'react-native';

export function showFeedback(message) {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    window.alert(message);
  } else {
    Alert.alert('MediReminder', message);
  }
}
