import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { lightTheme } from '../styles/colors';
import { styles } from '../styles/appStyles';

export default function OnboardingScreen({ onFinish }) {
  const [index, setIndex] = useState(0);

  const pages = [
    { icon: '💊', title: 'Bienvenido a MediReminder', text: 'Administra medicamentos de forma sencilla y accesible.' },
    { icon: '📊', title: 'Historial y estadísticas', text: 'Consulta tomas realizadas, cumplimiento y calendario semanal.' },
    { icon: '📱', title: 'Proyecto integrador', text: 'Incluye usabilidad, accesibilidad, persistencia local y publicación.' }
  ];

  const page = pages[index];

  const next = () => {
    if (index === pages.length - 1) onFinish();
    else setIndex(index + 1);
  };

  return (
    <View style={[styles.onboarding, { backgroundColor: lightTheme.background }]}>
      <Pressable style={styles.skip} onPress={onFinish}>
        <Text style={{ color: lightTheme.primary, fontWeight: '900' }}>Omitir</Text>
      </Pressable>

      <View style={styles.onboardingContent}>
        <View style={[styles.illustration, { backgroundColor: lightTheme.primaryLight }]}>
          <Text style={styles.illustrationIcon}>{page.icon}</Text>
        </View>
        <Text style={[styles.onboardingTitle, { color: lightTheme.text }]}>{page.title}</Text>
        <Text style={[styles.onboardingText, { color: lightTheme.textSecondary }]}>{page.text}</Text>

        <View style={styles.dots}>
          {pages.map((_, i) => (
            <View key={i} style={[styles.dot, { backgroundColor: i === index ? lightTheme.primary : lightTheme.border }, i === index && styles.activeDot]} />
          ))}
        </View>
      </View>

      <Pressable style={[styles.mainButton, { backgroundColor: lightTheme.primary }]} onPress={next}>
        <Text style={styles.mainButtonText}>{index === pages.length - 1 ? 'Comenzar' : 'Siguiente'}</Text>
      </Pressable>
    </View>
  );
}
