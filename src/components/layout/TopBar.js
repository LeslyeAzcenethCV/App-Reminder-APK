import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSettings } from '../../context/SettingsContext';
import { styles } from '../../styles/appStyles';

export default function TopBar({ title, onBack }) {
  const { theme, fontScale } = useSettings();

  return (
    <View style={styles.topBar}>
      <Pressable style={[styles.backButton, { backgroundColor: theme.primaryLight }]} onPress={onBack}>
        <Text style={[styles.backText, { color: theme.primary }]}>‹</Text>
      </Pressable>
      <Text style={[styles.topBarTitle, { color: theme.text, fontSize: 16 * fontScale }]}>{title}</Text>
      <View style={{ width: 44 }} />
    </View>
  );
}
