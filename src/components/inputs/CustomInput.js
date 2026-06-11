import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { useSettings } from '../../context/SettingsContext';
import { styles } from '../../styles/appStyles';

export default function CustomInput({ label, helper, multiline = false, ...props }) {
  const { theme, fontScale } = useSettings();

  return (
    <View style={styles.inputGroup}>
      <Text style={[styles.inputLabel, { color: theme.text, fontSize: 13 * fontScale }]}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          {
            borderColor: theme.border,
            backgroundColor: theme.surface,
            color: theme.text,
            fontSize: 15 * fontScale
          },
          multiline && styles.inputMultiline
        ]}
        placeholderTextColor={theme.textSecondary}
        multiline={multiline}
        {...props}
      />
      {helper ? <Text style={[styles.helper, { color: theme.textSecondary }]}>{helper}</Text> : null}
    </View>
  );
}
