import React from 'react';
import { Image, SafeAreaView, Text, View } from 'react-native';
import TopBar from '../components/layout/TopBar';
import { useSettings } from '../context/SettingsContext';
import { styles } from '../styles/appStyles';

export default function ImageViewerScreen({ imageUri, onBack }) {
  const { theme } = useSettings();

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.background }]}>
      <TopBar title="Imagen de perfil" onBack={onBack} />
      <View style={styles.imageViewerContent}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.fullProfileImage} resizeMode="contain" />
        ) : (
          <Text style={[styles.aboutText, { color: theme.textSecondary }]}>No hay imagen de perfil configurada.</Text>
        )}
      </View>
    </SafeAreaView>
  );
}
