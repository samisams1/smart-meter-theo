import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MeterSettings } from '../types/Settings';
import { useMeterEngine } from '../hooks/userMeterEngine';
import TopStatusBar from '../components/ TopStatusBar';
import ActiveMeterView from '../components/ActiveMeterView';
import HomeGridView from '../components/HomeGridView';
import ReceiptModal from '../components/ReceiptModal';

interface Props {
  settings: MeterSettings;
  onOpenSettings: () => void;
}

export default function MeterScreen({ settings, onOpenSettings }: Props) {
  const [viewMode, setViewMode] = useState<'HOME' | 'METER'>('METER');
  const m = useMeterEngine(settings);

  const formattedTime = [
    Math.floor(m.seconds / 3600),
    Math.floor((m.seconds % 3600) / 60),
    m.seconds % 60,
  ].map((n) => String(n).padStart(2, '0')).join(':');

  return (
    <LinearGradient colors={['#5B768E', '#8EA5B8', '#4E677E']} style={styles.screen}>
      <TopStatusBar zoneName={settings.zoneName} tariffLabel={settings.tariffLabel} />

      {viewMode === 'METER' ? (
        <ActiveMeterView
          currency={settings.currency}
          vehicleId={settings.vehicleId}
          status={m.status}
          fare={m.fare}
          distanceKm={m.distanceKm}
          formattedTime={formattedTime}
          extras={m.extras}
          tolls={m.tolls}
          onToggleMeter={m.toggleMeter}
          onAddToll={m.addToll}
          onAddExtra={m.addExtra}
          onEndTrip={m.endTrip}
          onOpenSettings={onOpenSettings}
          onGoHome={() => setViewMode('HOME')}
        />
      ) : (
        <HomeGridView
          currency={settings.currency}
          fare={m.fare}
          distanceKm={m.distanceKm}
          formattedTime={formattedTime}
          extras={m.extras}
          tolls={m.tolls}
          onOpenMeter={() => setViewMode('METER')}
          onOpenSettings={onOpenSettings}
        />
      )}

      <ReceiptModal visible={m.receipt !== null} summary={m.receipt} onClose={() => m.setReceipt(null)} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 18, paddingTop: 8, paddingBottom: 12, justifyContent: 'space-between' },
});
