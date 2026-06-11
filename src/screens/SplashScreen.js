import React from 'react';
import { Text, View } from 'react-native';
import { lightTheme } from '../styles/colors';
import { styles } from '../styles/appStyles';

export default function SplashScreen() {
  return (
    <View style={[styles.splash, { backgroundColor: lightTheme.background }]}>
      <View style={[styles.logo, { backgroundColor: lightTheme.primaryLight }]}>
        <Text style={styles.logoEmoji}>💊</Text>
      </View>
      <Text style={[styles.appTitle, { color: lightTheme.primary }]}>MediReminder</Text>
      <Text style={[styles.splashSub, { color: lightTheme.textSecondary }]}>Proyecto final unidades 2 a 5</Text>
      <Text style={[styles.version, { color: lightTheme.primary }]}>Versión final estructurada</Text>
    </View>
  );
}
