import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TripSummary } from '../types/Settings';

interface Props {
  visible: boolean;
  summary: TripSummary | null;
  onClose: () => void;
}

export default function ReceiptModal({ visible, summary, onClose }: Props) {
  if (!summary) return null;

  const mins = Math.floor(summary.durationSec / 60);
  const secs = String(summary.durationSec % 60).padStart(2, '0');

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.receiptCard}>
          <Text style={styles.header}>TRIP SUMMARY RECEIPT</Text>
          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.label}>Total Distance</Text>
            <Text style={styles.value}>{summary.distanceKm.toFixed(2)} km</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Trip Duration</Text>
            <Text style={styles.value}>{mins}:{secs}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Salik Gates ({summary.salikCount})</Text>
            <Text style={styles.value}>
              {summary.currency} {summary.salikTotal.toFixed(2)}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>TOTAL FARE</Text>
            <Text style={styles.totalValue}>
              {summary.currency} {summary.totalFare.toFixed(2)}
            </Text>
          </View>

          <TouchableOpacity style={styles.doneBtn} onPress={onClose}>
            <Text style={styles.doneText}>NEW TRIP (VACANT)</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center' },
  receiptCard: { width: 420, backgroundColor: '#161B22', borderRadius: 16, padding: 24, borderWidth: 1, borderColor: '#30363D' },
  header: { color: '#FFF', fontSize: 18, fontWeight: '900', textAlign: 'center', letterSpacing: 1 },
  divider: { height: 1, backgroundColor: '#30363D', marginVertical: 14 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 6 },
  label: { color: '#8B949E', fontSize: 15, fontWeight: '600' },
  value: { color: '#E6EDF3', fontSize: 15, fontWeight: '700' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  totalLabel: { color: '#FFF', fontSize: 18, fontWeight: '800' },
  totalValue: { color: '#00E676', fontSize: 30, fontWeight: '900' },
  doneBtn: { backgroundColor: '#00C853', paddingVertical: 14, borderRadius: 12, marginTop: 20, alignItems: 'center' },
  doneText: { color: '#FFF', fontSize: 16, fontWeight: '800', letterSpacing: 1 },
});
