import { Alert, Platform } from 'react-native';

let ImagePicker = null;

try {
  ImagePicker = require('expo-image-picker');
} catch {
  ImagePicker = null;
}

function pickImageFromWebFile() {
  return new Promise((resolve) => {
    if (typeof document === 'undefined') {
      resolve(null);
      return;
    }

    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';

    input.onchange = () => {
      const file = input.files && input.files[0];

      if (!file) {
        resolve(null);
        return;
      }

      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    };

    input.click();
  });
}

export async function pickProfileImage() {
  if (Platform.OS === 'web') {
    return await pickImageFromWebFile();
  }

  if (!ImagePicker) {
    Alert.alert('Imagen de perfil', 'El módulo para seleccionar imágenes no está disponible.');
    return null;
  }

  try {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permission.status !== 'granted') {
      Alert.alert('Permiso requerido', 'Se necesita permiso para acceder a la galería.');
      return null;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.75
    });

    if (result.canceled) return null;

    return result.assets?.[0]?.uri || null;
  } catch {
    Alert.alert('Imagen de perfil', 'No fue posible seleccionar la imagen.');
    return null;
  }
}
