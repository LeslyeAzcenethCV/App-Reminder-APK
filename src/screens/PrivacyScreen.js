import React from 'react';
import { SafeAreaView, ScrollView, Text } from 'react-native';
import TopBar from '../components/layout/TopBar';
import { useSettings } from '../context/SettingsContext';
import { styles } from '../styles/appStyles';

export default function PrivacyScreen({ onBack }) {
  const { theme, fontScale } = useSettings();

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.background }]}>
      <TopBar title="Privacidad" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.authContent}>
        <Text style={[styles.screenTitle, { color: theme.text, fontSize: 28 * fontScale }]}>Política de privacidad</Text>
        <Text style={[styles.aboutText, { color: theme.textSecondary }]}>
          MediReminder funciona sin servidor. La información registrada permanece localmente en el dispositivo o navegador del usuario.
        </Text>
        <Text style={[styles.aboutText, { color: theme.textSecondary }]}>
          La aplicación no envía datos a servidores externos, no comparte información con terceros y no solicita permisos sensibles salvo galería y notificaciones cuando el usuario las activa.
        </Text>
        <Text style={[styles.cardTitle, { color: theme.text, marginTop: 12 }]}>Datos utilizados</Text>
        <Text style={[styles.aboutItem, { color: theme.textSecondary }]}>• Correo del usuario para separar registros.</Text>
        <Text style={[styles.aboutItem, { color: theme.textSecondary }]}>• Nombre visible del usuario.</Text>
        <Text style={[styles.aboutItem, { color: theme.textSecondary }]}>• Medicamentos registrados.</Text>
        <Text style={[styles.aboutItem, { color: theme.textSecondary }]}>• Historial de tomas.</Text>
        <Text style={[styles.aboutItem, { color: theme.textSecondary }]}>• Imagen de perfil local.</Text>
        <Text style={[styles.aboutItem, { color: theme.textSecondary }]}>• Preferencias de accesibilidad.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
