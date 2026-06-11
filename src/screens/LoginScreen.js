import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import AppButton from '../components/buttons/AppButton';
import CustomInput from '../components/inputs/CustomInput';
import { lightTheme } from '../styles/colors';
import { styles } from '../styles/appStyles';
import { login } from '../services/authService';

export default function LoginScreen({ onLogin, onRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const response = login({ email, password });

    if (!response.ok) {
      Alert.alert('No pudimos iniciar sesión', response.message);
      return;
    }

    onLogin(response.user);
  };

  return (
    <KeyboardAvoidingView style={[styles.screen, { backgroundColor: lightTheme.background }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.authContent} keyboardShouldPersistTaps="handled">
        <View style={[styles.authIllustration, { backgroundColor: lightTheme.primaryLight }]}>
          <Text style={styles.authIcon}>🔐</Text>
        </View>
        <Text style={[styles.screenTitle, { color: lightTheme.text }]}>Iniciar sesión</Text>
        <Text style={[styles.paragraph, { color: lightTheme.textSecondary }]}>Accede para consultar tus medicamentos y recordatorios.</Text>
        <CustomInput label="Correo electrónico" helper="Ingresa tu correo" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        <CustomInput label="Contraseña" helper="Mínimo 4 caracteres" value={password} onChangeText={setPassword} secureTextEntry />
        <AppButton title="Iniciar sesión" onPress={handleLogin} />
        <AppButton title="Crear cuenta" onPress={onRegister} variant="secondary" style={{ marginTop: 12 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
