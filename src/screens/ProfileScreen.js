import React, { useState } from 'react';
import { Alert, ScrollView, Text, View, Pressable } from 'react-native';
import AppButton from '../components/buttons/AppButton';
import CustomInput from '../components/inputs/CustomInput';
import Screen from '../components/layout/Screen';
import Avatar from '../components/ui/Avatar';
import SettingSwitch from '../components/ui/SettingSwitch';
import { useSettings } from '../context/SettingsContext';
import { styles } from '../styles/appStyles';
import { pickProfileImage } from '../services/imageService';
import { requestNotificationPermission } from '../services/notificationService';
import { removeStorage, keyForMedications, keyForHistory, keyForProfile, keyForSettings } from '../services/storage';
import { saveUserProfile } from '../services/authService';
import { showFeedback } from '../services/feedbackService';

export default function ProfileScreen({ user, setUser, medications, setMedications, history, setHistory, onLogout, navigate }) {
  const { theme, settings, toggleSetting, setSettingValue, fontScale } = useSettings();
  const [profileName, setProfileName] = useState(user.name);

  const clearMeds = () => {
    const clear = () => {
      removeStorage(keyForMedications(user.email));
      setMedications([]);
      showFeedback('Medicamentos limpiados correctamente.');
    };

    if (typeof window !== 'undefined' && typeof window.confirm === 'function') {
      if (window.confirm('¿Deseas limpiar todos los medicamentos del usuario actual?')) clear();
      return;
    }

    Alert.alert('Restablecer', '¿Deseas limpiar todos los medicamentos del usuario actual?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Restablecer', style: 'destructive', onPress: clear }
    ]);
  };

  const deleteAccount = () => {
    const removeAccount = () => {
      removeStorage(keyForMedications(user.email));
      removeStorage(keyForHistory(user.email));
      removeStorage(keyForProfile(user.email));
      removeStorage(keyForSettings(user.email));
      setMedications([]);
      setHistory([]);
      showFeedback('Cuenta eliminada correctamente.');
      onLogout();
    };

    if (typeof window !== 'undefined' && typeof window.confirm === 'function') {
      if (window.confirm('¿Deseas eliminar tu cuenta? Se borrarán tus medicamentos, historial, perfil y configuración.')) {
        removeAccount();
      }
      return;
    }

    Alert.alert(
      'Eliminar cuenta',
      '¿Deseas eliminar tu cuenta? Se borrarán tus medicamentos, historial, perfil y configuración.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar cuenta', style: 'destructive', onPress: removeAccount }
      ]
    );
  };

  const toggleNotifications = async () => {
    if (settings.notificationsEnabled) {
      setSettingValue('notificationsEnabled', false);
      showFeedback('Notificaciones desactivadas.');
      return;
    }

    const ok = await requestNotificationPermission();
    setSettingValue('notificationsEnabled', ok);
  };

  const saveProfileData = () => {
    const cleanName = profileName.trim();

    if (!cleanName) {
      Alert.alert('Perfil', 'El nombre no puede quedar vacío.');
      return;
    }

    saveUserProfile(user.email, { name: cleanName });
    setUser((current) => ({ ...current, name: cleanName }));
    showFeedback('Datos del perfil actualizados.');
  };

  const changeProfileImage = async () => {
    const uri = await pickProfileImage();

    if (uri) {
      setSettingValue('profileImageUri', uri);
    }
  };

  const removeProfileImage = () => {
    setSettingValue('profileImageUri', null);
  };

  return (
    <Screen contentStyle={{ paddingTop: 26, paddingBottom: 86 }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={styles.headerOnly}>
          <Text style={[styles.screenTitle, { color: theme.text, fontSize: 28 * fontScale }]}>Perfil</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>Configuración, accesibilidad y datos del usuario.</Text>
        </View>

        <View style={[styles.profileCard, { backgroundColor: theme.surface, borderColor: theme.surfaceVariant }]}>
          <Avatar initials={(user?.name || 'M').slice(0, 1)} imageUri={settings.profileImageUri} onPress={() => settings.profileImageUri && navigate('ImageViewer')} />
          <Text style={[styles.profileName, { color: theme.text }]}>{user.name}</Text>
          <Text style={[styles.profileEmail, { color: theme.textSecondary }]}>{user.email}</Text>
          <View style={styles.profileImageActions}>
            <AppButton title="Seleccionar foto" onPress={changeProfileImage} variant="secondary" style={{ flex: 1 }} />
            <AppButton title="Quitar" onPress={removeProfileImage} variant="danger" style={{ flex: 1 }} />
          </View>
        </View>

        <View style={[styles.settingsCard, { backgroundColor: theme.surface, borderColor: theme.surfaceVariant }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Datos del usuario</Text>
          <CustomInput
            label="Nombre visible"
            helper="Este nombre se muestra en el saludo y perfil."
            value={profileName}
            onChangeText={setProfileName}
          />
          <AppButton title="Guardar datos" onPress={saveProfileData} />
        </View>

        <View style={[styles.settingsCard, { backgroundColor: theme.surface, borderColor: theme.surfaceVariant }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Accesibilidad</Text>
          <SettingSwitch label="Texto grande" description="Aumenta el tamaño de lectura." value={settings.largeText} onPress={() => toggleSetting('largeText')} />
          <SettingSwitch label="Alto contraste" description="Mejora la visibilidad de textos y fondos." value={settings.highContrast} onPress={() => toggleSetting('highContrast')} />
          <SettingSwitch label="Modo oscuro" description="Reduce brillo en ambientes de poca luz." value={settings.darkMode} onPress={() => toggleSetting('darkMode')} />
        </View>

        <View style={[styles.settingsCard, { backgroundColor: theme.surface, borderColor: theme.surfaceVariant }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Sistema local</Text>
          <InfoRow label="Medicamentos" value={String(medications.length)} icon="💊" />
          <InfoRow label="Tomas en historial" value={String(history.length)} icon="🕒" />
          <InfoRow label="Persistencia" value="Local por usuario" icon="💾" />
          <InfoRow label="Notificaciones" value={settings.notificationsEnabled ? 'Activas' : 'Inactivas'} icon="🔔" />
        </View>

        <AppButton
          title={settings.notificationsEnabled ? 'Desactivar notificaciones' : 'Activar notificaciones'}
          onPress={toggleNotifications}
          variant={settings.notificationsEnabled ? 'danger' : 'secondary'}
          style={{ marginHorizontal: 22, marginTop: 16 }}
        />

        <Pressable style={[styles.linkCard, { backgroundColor: theme.surface, borderColor: theme.surfaceVariant }]} onPress={() => navigate('About')}>
          <Text style={[styles.linkTitle, { color: theme.primary }]}>Acerca de MediReminder</Text>
          <Text style={[styles.linkText, { color: theme.textSecondary }]}>Información del proyecto académico.</Text>
        </Pressable>

        <Pressable style={[styles.linkCard, { backgroundColor: theme.surface, borderColor: theme.surfaceVariant }]} onPress={() => navigate('Privacy')}>
          <Text style={[styles.linkTitle, { color: theme.primary }]}>Política de privacidad</Text>
          <Text style={[styles.linkText, { color: theme.textSecondary }]}>Consulta cómo se manejan los datos.</Text>
        </Pressable>

        <AppButton title="Restablecer medicamentos" onPress={clearMeds} variant="secondary" style={{ marginHorizontal: 22, marginTop: 16 }} />
        <AppButton title="Eliminar cuenta" onPress={deleteAccount} variant="danger" style={{ marginHorizontal: 22, marginTop: 16 }} />
        <AppButton title="Cerrar sesión" onPress={onLogout} variant="danger" style={{ marginHorizontal: 22, marginTop: 16 }} />
      </ScrollView>
    </Screen>
  );
}

function InfoRow({ icon, label, value }) {
  const { theme } = useSettings();

  return (
    <View style={[styles.infoRow, { borderBottomColor: theme.surfaceVariant }]}>
      <Text style={styles.infoIcon}>{icon}</Text>
      <Text style={[styles.infoLabel, { color: theme.text }]}>{label}</Text>
      <Text style={[styles.infoValue, { color: theme.primary }]}>{value}</Text>
    </View>
  );
}
