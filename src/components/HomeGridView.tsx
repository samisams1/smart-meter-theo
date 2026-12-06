import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import CircleButton from './ CircleButton';

interface Props {
  currency: string;
  fare: number;
  distanceKm: number;
  formattedTime: string;
  extras: number;
  tolls: number;
  onOpenMeter: () => void;
  onOpenSettings: () => void;
}

const GRID_ITEMS = [
  [
    { label: 'MESSAGES', bg: '#F4B942', icon: <Ionicons name="mail" size={30} color="#5C4008" /> },
    { label: 'SEND QUERY', bg: '#D9825B', icon: <Ionicons name="chatbox-ellipses" size={30} color="#4F2614" /> },
    { label: 'OUT OF SERVICE', bg: '#7A8B68', icon: <Ionicons name="car-outline" size={30} color="#262E1E" /> },
    { label: 'ALERTS', bg: '#8E8D8A', icon: <Ionicons name="flame" size={30} color="#2E2E2C" /> },
  ],
  [
    { label: 'JOBS', bg: '#2D9CDB', icon: <MaterialCommunityIcons name="taxi" size={30} color="#0E3852" /> },
    { label: 'SHIFT INFO', bg: '#D96B43', icon: <Ionicons name="list" size={30} color="#4D1E0D" /> },
    { label: 'NAVIGATE', bg: '#C96480', icon: <Ionicons name="earth" size={30} color="#4A1927" /> },
    { label: 'VOICE', bg: '#E09F3E', icon: <Ionicons name="mic" size={30} color="#4D3208" /> },
  ],
];

export default function HomeGridView(p: Props) {
  const rows = [
    ['DISTANCE', `${p.distanceKm.toFixed(2)} km`],
    ['TIME', p.formattedTime],
    ['EXTRAS', `${p.currency} ${p.extras.toFixed(2)}`],
    ['TOLLS', `${p.currency} ${p.tolls.toFixed(2)}`],
    ['HALA JR.', `${p.currency} 0.00`],
  ];

  return (
    <View style={styles.body}>
      <View style={styles.left}>
        <Text style={styles.fare}>{p.currency} {p.fare.toFixed(2)}</Text>
        <View style={styles.table}>
          {rows.map(([label, val]) => (
            <View key={label} style={styles.row}>
              <Text style={styles.label}>{label}</Text>
              <Text style={styles.val}>{val}</Text>
            </View>
          ))}
        </View>
        <View style={styles.leftBtns}>
          <CircleButton label="METER" bg="#B8D478" icon={<Ionicons name="car" size={30} color="#2E3B1F" />} onPress={p.onOpenMeter} />
          <CircleButton label="SETTINGS" bg="#D8D2E1" icon={<Ionicons name="settings-sharp" size={28} color="#2C2538" />} onPress={p.onOpenSettings} />
        </View>
      </View>

      <View style={styles.rightGrid}>
        {GRID_ITEMS.map((row, idx) => (
          <View key={idx} style={styles.gridRow}>
            {row.map((item) => (
              <CircleButton key={item.label} label={item.label} bg={item.bg} size={68} icon={item.icon} onPress={() => {}} />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1, flexDirection: 'row', paddingTop: 8, gap: 16 },
  left: { flex: 1.05, justifyContent: 'space-between' },
  fare: { color: '#FFF', fontSize: 34, fontWeight: '700' },
  table: { gap: 3 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { color: '#E2E8F0', fontSize: 14, fontWeight: '600' },
  val: { color: '#FFF', fontSize: 14, fontWeight: '700', fontVariant: ['tabular-nums'] },
  leftBtns: { flexDirection: 'row', gap: 22, marginTop: 4 },
  rightGrid: { flex: 1.6, justifyContent: 'space-around' },
  gridRow: { flexDirection: 'row', justifyContent: 'space-around' },
});
