import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSettings } from '../../context/SettingsContext';
import { styles } from '../../styles/appStyles';

export default function SettingSwitch({ label, description, value, onPress }) {
  const { theme } = useSettings();

  return (
    <Pressable style={[styles.settingRow, { borderBottomColor: theme.surfaceVariant }]} onPress={onPress}>
      <View style={{ flex: 1, paddingRight: 12 }}>
        <Text style={[styles.settingLabel, { color: theme.text }]}>{label}</Text>
        <Text style={[styles.settingDesc, { color: theme.textSecondary }]}>{description}</Text>
      </View>
      <View style={[styles.switchPill, { backgroundColor: value ? theme.primary : theme.border }]}>
        <Text style={styles.switchText}>{value ? 'Sí' : 'No'}</Text>
      </View>
    </Pressable>
  );
}
