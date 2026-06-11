import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text } from 'react-native';
import AppButton from '../components/buttons/AppButton';
import CustomInput from '../components/inputs/CustomInput';
import TopBar from '../components/layout/TopBar';
import { lightTheme } from '../styles/colors';
import { styles } from '../styles/appStyles';
import { normalizeEmail } from '../utils/helpers';
import { saveUserProfile } from '../services/authService';

export default function RegisterScreen({ onBack, onRegister }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const handleRegister = () => {
    if (!name.trim() || !email.includes('@') || password.length < 4 || password !== confirm) {
      Alert.alert('Validación', 'Verifica nombre, correo y que las contraseñas coincidan.');
      return;
    }

    const normalized = normalizeEmail(email);
    saveUserProfile(normalized, { name: name.trim() });
    onRegister({ name: name.trim(), email: normalized });
  };

  return (
    <KeyboardAvoidingView style={[styles.screen, { backgroundColor: lightTheme.background }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <TopBar title="Crear cuenta" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.authContent} keyboardShouldPersistTaps="handled">
        <Text style={[styles.paragraph, { color: lightTheme.textSecondary }]}>Un usuario nuevo inicia sin medicamentos registrados.</Text>
        <CustomInput label="Nombre" value={name} onChangeText={setName} />
        <CustomInput label="Correo electrónico" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        <CustomInput label="Contraseña" value={password} onChangeText={setPassword} secureTextEntry />
        <CustomInput label="Confirmar contraseña" value={confirm} onChangeText={setConfirm} secureTextEntry />
        <AppButton title="Registrar" onPress={handleRegister} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
