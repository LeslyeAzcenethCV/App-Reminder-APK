import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSettings } from '../../context/SettingsContext';
import { styles } from '../../styles/appStyles';

export default function BottomNav({ active, setScreen }) {
  const { theme } = useSettings();

  const items = [
    { key: 'Dashboard', label: 'Inicio', icon: '🏠' },
    { key: 'History', label: 'Historial', icon: '🕒' },
    { key: 'Stats', label: 'Estadísticas', icon: '📊' },
    { key: 'Profile', label: 'Perfil', icon: '👤' }
  ];

  return (
    <View style={[styles.bottomNav, { backgroundColor: theme.surface, borderColor: theme.surfaceVariant }]}>
      {items.map((item) => (
        <Pressable
          key={item.key}
          style={[styles.navItem, active === item.key && { backgroundColor: theme.primaryLight }]}
          onPress={() => setScreen(item.key)}
        >
          <Text style={styles.navIcon}>{item.icon}</Text>
          <Text style={[styles.navLabel, { color: active === item.key ? theme.primary : theme.textSecondary }]}>
            {item.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
