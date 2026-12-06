import React, { useState, useEffect } from 'react';
import { StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useKeepAwake } from 'expo-keep-awake';
import { MeterSettings, DEFAULT_SETTINGS } from './src/types/Settings';
import MeterScreen from './src/screens/MeterScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const STORAGE_KEY = '@smart_meter_theo_v2';

export default function App() {
  useKeepAwake();
  const [settings, setSettings] = useState<MeterSettings>(DEFAULT_SETTINGS);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
    AsyncStorage.getItem(STORAGE_KEY).then((saved) => {
      if (saved) setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(saved) });
    });
  }, []);

  const handleSaveSettings = async (updated: MeterSettings) => {
    setSettings(updated);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <>
      <StatusBar hidden />
      {isSettingsOpen ? (
        <SettingsScreen
          settings={settings}
          onSave={handleSaveSettings}
          onClose={() => setIsSettingsOpen(false)}
        />
      ) : (
        <MeterScreen
          settings={settings}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />
      )}
    </>
  );
}
