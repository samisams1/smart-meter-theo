import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import CircleButton from './ CircleButton';

interface Props {
  currency: string;
  vehicleId: string;
  status: 'VACANT' | 'HIRED' | 'PAUSED';
  fare: number;
  distanceKm: number;
  formattedTime: string;
  extras: number;
  tolls: number;
  onToggleMeter: () => void;
  onAddToll: () => void;
  onAddExtra: () => void;
  onEndTrip: () => void;
  onOpenSettings: () => void;
  onGoHome: () => void;
}

export default function ActiveMeterView(p: Props) {
  const rows = [
    ['DISTANCE', `${p.distanceKm.toFixed(2)} km`],
    ['TIME', p.formattedTime],
    ['EXTRAS', `${p.currency} ${p.extras.toFixed(2)}`],
    ['TOLLS', `${p.currency} ${p.tolls.toFixed(2)}`],
  ];

  return (
    <View style={styles.body}>
      <View style={styles.upper}>
        <View>
          <Text style={styles.bigFare}>{p.currency} {p.fare.toFixed(2)}</Text>
          <View style={styles.table}>
            {rows.map(([label, val]) => (
              <View key={label} style={styles.row}>
                <Text style={styles.label}>{label}</Text>
                <Text style={styles.val}>{val}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.right}>
          <View style={styles.pill}><Text style={styles.pillText}>{p.status}</Text></View>
          <View style={styles.idBox}><Text style={styles.idText}>ID: {p.vehicleId}</Text></View>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <CircleButton
          label={p.status === 'VACANT' ? 'START METER' : p.status === 'HIRED' ? 'PAUSE' : 'RESUME'}
          bg="#B8D478"
          icon={<Ionicons name={p.status === 'HIRED' ? 'pause' : 'play'} size={30} color="#3A4A28" />}
          onPress={p.onToggleMeter}
        />
        <CircleButton label="ADD TOLL" bg="#DCE5EC" icon={<MaterialCommunityIcons name="highway" size={28} color="#4A6075" />} onPress={p.onAddToll} />
        <CircleButton label="PAYMENT" bg="#DCE5EC" icon={<Ionicons name="cash-outline" size={28} color="#4A6075" />} onPress={p.onEndTrip} />
        <CircleButton label="+ EXTRA" bg="#DCE5EC" icon={<Ionicons name="add-circle-outline" size={28} color="#4A6075" />} onPress={p.onAddExtra} />
        <CircleButton label="SETTINGS" bg="#DCE5EC" icon={<Ionicons name="settings-sharp" size={26} color="#263238" />} onPress={p.onOpenSettings} />
        <CircleButton label="HOME" bg="#DCE5EC" icon={<Ionicons name="home" size={28} color="#263238" />} onPress={p.onGoHome} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1, justifyContent: 'space-between', paddingTop: 6 },
  upper: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  bigFare: { color: '#FFF', fontSize: 56, fontWeight: '700', letterSpacing: 1, marginBottom: 6 },
  table: { width: 290, gap: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { color: '#E2E8F0', fontSize: 17, fontWeight: '500' },
  val: { color: '#FFF', fontSize: 17, fontWeight: '600', fontVariant: ['tabular-nums'] },
  right: { alignItems: 'flex-end', justifyContent: 'space-between', height: 165 },
  pill: { backgroundColor: 'rgba(20, 35, 50, 0.55)', paddingHorizontal: 14, paddingVertical: 5, borderRadius: 6 },
  pillText: { color: '#B8D478', fontWeight: '800', fontSize: 13, letterSpacing: 1 },
  idBox: { backgroundColor: 'rgba(28, 46, 66, 0.75)', paddingVertical: 8, paddingHorizontal: 28, borderRadius: 4 },
  idText: { color: '#E2E8F0', fontSize: 15, fontWeight: '700' },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 6 },
});
