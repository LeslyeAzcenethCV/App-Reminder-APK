import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSettings } from '../../context/SettingsContext';
import { styles } from '../../styles/appStyles';

export default function TabsMenu({ activeTab, setActiveTab }) {
  const { theme, fontScale } = useSettings();

  return (
    <View style={[styles.tabs, { backgroundColor: theme.surfaceVariant }]}>
      {['Todos', 'Pendientes', 'Tomados'].map((tab) => (
        <Pressable
          key={tab}
          style={[styles.tab, activeTab === tab && { backgroundColor: theme.surface }]}
          onPress={() => setActiveTab(tab)}
        >
          <Text style={[styles.tabText, { color: activeTab === tab ? theme.primary : theme.textSecondary, fontSize: 14 * fontScale }]}>
            {tab}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
