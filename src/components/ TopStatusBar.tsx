import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  zoneName: string;
  tariffLabel: string;
}

export default function TopStatusBar({ zoneName, tariffLabel }: Props) {
  const [clock, setClock] = useState('12:50');

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setClock(`${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`);
    };
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);

  return (
    <View style={styles.bar}>
      <Text style={styles.text}>{zoneName}</Text>
      <Text style={styles.text}>{tariffLabel}</Text>
      <View style={styles.icons}>
        <Ionicons name="call" size={14} color="#FFF" />
        <Ionicons name="cellular" size={14} color="#FFF" />
        <Text style={styles.small}>GPS</Text>
        <Ionicons name="wifi" size={14} color="#FFF" />
        <Text style={styles.small}>GSM</Text>
        <Text style={styles.small}>WIFI</Text>
        <Text style={styles.clock}>{clock}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.2)', paddingBottom: 4 },
  text: { color: '#F0F4F8', fontSize: 13, fontWeight: '700' },
  icons: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  small: { color: '#E2E8F0', fontSize: 11, fontWeight: '700' },
  clock: { color: '#FFF', fontSize: 13, fontWeight: '800', marginLeft: 4 },
});
