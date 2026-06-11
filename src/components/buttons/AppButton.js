import React from 'react';
import { Pressable, Text } from 'react-native';
import { useSettings } from '../../context/SettingsContext';
import { styles } from '../../styles/appStyles';

export default function AppButton({ title, onPress, variant = 'primary', style }) {
  const { theme, fontScale } = useSettings();

  const backgroundColor =
    variant === 'secondary'
      ? theme.primaryLight
      : variant === 'danger'
        ? theme.errorSoft
        : theme.primary;

  const color =
    variant === 'secondary'
      ? theme.primary
      : variant === 'danger'
        ? theme.error
        : '#FFFFFF';

  return (
    <Pressable style={[styles.button, { backgroundColor }, style]} onPress={onPress}>
      <Text style={[styles.buttonText, { color, fontSize: 15 * fontScale }]}>{title}</Text>
    </Pressable>
  );
}
