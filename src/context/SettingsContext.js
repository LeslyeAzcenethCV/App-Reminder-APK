import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { darkTheme, lightTheme } from '../styles/colors';
import { keyForSettings, readStorage, writeStorage } from '../services/storage';

const SettingsContext = createContext(null);

const defaultSettings = {
  largeText: false,
  highContrast: false,
  darkMode: false,
  notificationsEnabled: false,
  profileImageUri: null
};

export function SettingsProvider({ userEmail, children }) {
  const [settings, setSettings] = useState(defaultSettings);

  useEffect(() => {
    setSettings(readStorage(keyForSettings(userEmail || 'guest'), defaultSettings));
  }, [userEmail]);

  useEffect(() => {
    writeStorage(keyForSettings(userEmail || 'guest'), settings);
  }, [userEmail, settings]);

  const theme = settings.darkMode || settings.highContrast ? darkTheme : lightTheme;
  const fontScale = settings.largeText ? 1.12 : 1;

  const toggleSetting = (name) => {
    setSettings((current) => ({
      ...current,
      [name]: !current[name]
    }));
  };

  const setSettingValue = (name, value) => {
    setSettings((current) => ({
      ...current,
      [name]: value
    }));
  };

  const value = useMemo(
    () => ({ settings, theme, fontScale, toggleSetting, setSettingValue }),
    [settings, theme, fontScale]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const context = useContext(SettingsContext);

  if (!context) {
    throw new Error('useSettings debe usarse dentro de SettingsProvider');
  }

  return context;
}
