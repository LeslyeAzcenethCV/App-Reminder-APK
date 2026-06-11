import React, { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';
import { SettingsProvider } from './src/context/SettingsContext';
import SplashScreen from './src/screens/SplashScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import AddMedicationScreen from './src/screens/AddMedicationScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import StatsScreen from './src/screens/StatsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import AboutScreen from './src/screens/AboutScreen';
import PrivacyScreen from './src/screens/PrivacyScreen';
import ImageViewerScreen from './src/screens/ImageViewerScreen';
import BottomNav from './src/components/navigation/BottomNav';
import { keyForHistory, keyForMedications, readStorage, writeStorage } from './src/services/storage';
import { initialForUser } from './src/services/database';

function MainApp({ user, setUser }) {
  const [screen, setScreen] = useState('Dashboard');
  const [params, setParams] = useState(null);
  const [medications, setMedications] = useState([]);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedMeds = readStorage(keyForMedications(user.email), null);
    const savedHistory = readStorage(keyForHistory(user.email), []);

    setMedications(Array.isArray(savedMeds) ? savedMeds : initialForUser(user.email));
    setHistory(Array.isArray(savedHistory) ? savedHistory : []);
  }, [user.email]);

  useEffect(() => {
    writeStorage(keyForMedications(user.email), medications);
  }, [user.email, medications]);

  useEffect(() => {
    writeStorage(keyForHistory(user.email), history);
  }, [user.email, history]);

  const navigate = (nextScreen, nextParams = null) => {
    setParams(nextParams);
    setScreen(nextScreen);
  };

  const logout = () => {
    setParams(null);
    setUser(null);
  };

  return (
    <>
      {screen === 'Dashboard' && <DashboardScreen user={user} medications={medications} setMedications={setMedications} history={history} setHistory={setHistory} navigate={navigate} />}
      {screen === 'AddMedication' && <AddMedicationScreen params={params} medications={medications} setMedications={setMedications} onBack={() => { setParams(null); setScreen('Dashboard'); }} />}
      {screen === 'History' && <HistoryScreen history={history} setHistory={setHistory} userEmail={user.email} />}
      {screen === 'Stats' && <StatsScreen medications={medications} history={history} />}
      {screen === 'Profile' && <ProfileScreen user={user} setUser={setUser} medications={medications} setMedications={setMedications} history={history} setHistory={setHistory} onLogout={logout} navigate={navigate} />}
      {screen === 'About' && <AboutScreen onBack={() => setScreen('Profile')} />}
      {screen === 'Privacy' && <PrivacyScreen onBack={() => setScreen('Profile')} />}
      {screen === 'ImageViewer' && <ImageViewerScreen imageUri={readStorage(`MEDIREMINDER_FINAL_SETTINGS_${user.email}`, {}).profileImageUri} onBack={() => setScreen('Profile')} />}
      {['Dashboard', 'History', 'Stats', 'Profile'].includes(screen) && <BottomNav active={screen} setScreen={setScreen} />}
    </>
  );
}

export default function App() {
  const [bootScreen, setBootScreen] = useState('Splash');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setBootScreen('Onboarding'), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!user) {
    return (
      <SettingsProvider userEmail="guest">
        <StatusBar barStyle="dark-content" backgroundColor="#FFFBFE" />
        {bootScreen === 'Splash' && <SplashScreen />}
        {bootScreen === 'Onboarding' && <OnboardingScreen onFinish={() => setBootScreen('Login')} />}
        {bootScreen === 'Login' && <LoginScreen onLogin={setUser} onRegister={() => setBootScreen('Register')} />}
        {bootScreen === 'Register' && <RegisterScreen onBack={() => setBootScreen('Login')} onRegister={setUser} />}
      </SettingsProvider>
    );
  }

  return (
    <SettingsProvider userEmail={user.email}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFBFE" />
      <MainApp user={user} setUser={setUser} />
    </SettingsProvider>
  );
}
