import React from 'react';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import TopBar from '../components/layout/TopBar';
import { useSettings } from '../context/SettingsContext';
import { styles } from '../styles/appStyles';

export default function AboutScreen({ onBack }) {
  const { theme, fontScale } = useSettings();

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.background }]}>
      <TopBar title="Acerca de" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.aboutContent}>
        <Text style={styles.aboutLogo}>💊</Text>
        <Text style={[styles.screenTitle, { color: theme.text, fontSize: 28 * fontScale, textAlign: 'center' }]}>MediReminder</Text>
        <Text style={[styles.version, { color: theme.primary }]}>Versión final estructurada</Text>
        <Text style={[styles.aboutText, { color: theme.textSecondary }]}>
          Aplicación móvil desarrollada como proyecto integrador para la materia Diseño Gráfico y Usabilidad en Aplicaciones Móviles.
        </Text>
        <Text style={[styles.aboutText, { color: theme.textSecondary }]}>
          Integra prototipado, usabilidad, accesibilidad, CRUD, persistencia local, historial, estadísticas, publicación y tendencias móviles.
        </Text>
        <View style={[styles.aboutCard, { backgroundColor: theme.surface, borderColor: theme.surfaceVariant }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Tecnologías utilizadas</Text>
          <Text style={[styles.aboutItem, { color: theme.textSecondary }]}>• React Native</Text>
          <Text style={[styles.aboutItem, { color: theme.textSecondary }]}>• Expo</Text>
          <Text style={[styles.aboutItem, { color: theme.textSecondary }]}>• Componentes reutilizables</Text>
          <Text style={[styles.aboutItem, { color: theme.textSecondary }]}>• Context API</Text>
          <Text style={[styles.aboutItem, { color: theme.textSecondary }]}>• Persistencia local por usuario</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
