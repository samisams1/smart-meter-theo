import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Switch,
  ScrollView,
} from 'react-native';
import { MeterSettings, DEFAULT_SETTINGS } from '../types/Settings';

interface Props {
  settings: MeterSettings;
  onSave: (updated: MeterSettings) => void;
  onClose: () => void;
}

const ACCENT_COLORS = ['#00E676', '#00F0FF', '#FFAB00', '#FF3D00', '#D500F9'];

export default function SettingsScreen({ settings, onSave, onClose }: Props) {
  const [form, setForm] = useState<MeterSettings>(settings);

  const handleSave = () => {
    onSave(form);
    onClose();
  };

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.header}>
        <Text style={styles.title}>METER CONFIGURATION</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity
            style={styles.resetBtn}
            onPress={() => setForm(DEFAULT_SETTINGS)}
          >
            <Text style={styles.resetText}>RESET DEFAULT</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveText}>SAVE & BACK</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.grid}>
        {/* Left Column: Rates & Salik */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>TARIFF & SALIK RATES</Text>

          <View style={styles.row}>
            <Text style={styles.label}>Flag-Down ({form.currency})</Text>
            <TextInput
              style={styles.input}
              keyboardType="decimal-pad"
              value={String(form.flagDown)}
              onChangeText={(v) => setForm({ ...form, flagDown: parseFloat(v) || 0 })}
            />
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Rate per KM ({form.currency})</Text>
            <TextInput
              style={styles.input}
              keyboardType="decimal-pad"
              value={String(form.ratePerKm)}
              onChangeText={(v) => setForm({ ...form, ratePerKm: parseFloat(v) || 0 })}
            />
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Waiting / Min ({form.currency})</Text>
            <TextInput
              style={styles.input}
              keyboardType="decimal-pad"
              value={String(form.waitingPerMin)}
              onChangeText={(v) => setForm({ ...form, waitingPerMin: parseFloat(v) || 0 })}
            />
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Salik Toll ({form.currency})</Text>
            <TextInput
              style={styles.input}
              keyboardType="decimal-pad"
              value={String(form.salikFee)}
              onChangeText={(v) => setForm({ ...form, salikFee: parseFloat(v) || 0 })}
            />
          </View>
        </View>

        {/* Right Column: Display & Mode */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>DISPLAY & SYSTEM</Text>

          <View style={styles.row}>
            <Text style={styles.label}>Header Title</Text>
            <TextInput
              style={[styles.input, { width: 180 }]}
              value={form.headerTitle}
              onChangeText={(v) => setForm({ ...form, headerTitle: v })}
            />
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Accent Glow Color</Text>
            <View style={styles.colorRow}>
              {ACCENT_COLORS.map((color) => (
                <TouchableOpacity
                  key={color}
                  style={[
                    styles.colorCircle,
                    { backgroundColor: color },
                    form.accentColor === color && styles.selectedColor,
                  ]}
                  onPress={() => setForm({ ...form, accentColor: color })}
                />
              ))}
            </View>
          </View>

          <View style={styles.row}>
            <View>
              <Text style={styles.label}>Indoor Demo / Simulation Mode</Text>
              <Text style={styles.subLabel}>Simulates driving speed without GPS</Text>
            </View>
            <Switch
              value={form.simulationMode}
              onValueChange={(v) => setForm({ ...form, simulationMode: v })}
              trackColor={{ false: '#30363D', true: form.accentColor }}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1117', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  title: { color: '#FFF', fontSize: 20, fontWeight: '800', letterSpacing: 1 },
  headerButtons: { flexDirection: 'row', gap: 10 },
  resetBtn: { backgroundColor: '#21262D', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10 },
  resetText: { color: '#8B949E', fontWeight: '700' },
  saveBtn: { backgroundColor: '#00C853', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 10 },
  saveText: { color: '#FFF', fontWeight: '800' },
  grid: { flexDirection: 'row', gap: 16 },
  card: { flex: 1, backgroundColor: '#161B22', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#30363D', gap: 14 },
  cardTitle: { color: '#58A6FF', fontSize: 13, fontWeight: '800', letterSpacing: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { color: '#E6EDF3', fontSize: 15, fontWeight: '600' },
  subLabel: { color: '#8B949E', fontSize: 12 },
  input: { backgroundColor: '#0D1117', color: '#FFF', borderWidth: 1, borderColor: '#30363D', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, width: 90, textAlign: 'right', fontSize: 16, fontWeight: '700' },
  colorRow: { flexDirection: 'row', gap: 10 },
  colorCircle: { width: 28, height: 28, borderRadius: 14 },
  selectedColor: { borderWidth: 3, borderColor: '#FFF' },
});
