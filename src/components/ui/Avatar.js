import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { useSettings } from '../../context/SettingsContext';
import { styles } from '../../styles/appStyles';

export default function Avatar({ initials, imageUri, onPress }) {
  const { theme } = useSettings();

  const content = imageUri ? (
    <Image source={{ uri: imageUri }} style={styles.avatarImage} />
  ) : (
    <Text style={[styles.avatarText, { color: theme.primary }]}>{initials}</Text>
  );

  if (onPress) {
    return (
      <Pressable style={[styles.avatar, { backgroundColor: theme.primaryLight }]} onPress={onPress}>
        {content}
      </Pressable>
    );
  }

  return (
    <View style={[styles.avatar, { backgroundColor: theme.primaryLight }]}>
      {content}
    </View>
  );
}
