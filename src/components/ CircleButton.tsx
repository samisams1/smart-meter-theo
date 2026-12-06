import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';

interface Props {
  label: string;
  bg: string;
  icon: React.ReactNode;
  onPress: () => void;
  size?: number;
}

export default function CircleButton({ label, bg, icon, onPress, size = 62 }: Props) {
  return (
    <TouchableOpacity style={styles.wrap} onPress={onPress} activeOpacity={0.75}>
      <View style={[styles.circle, { backgroundColor: bg, width: size, height: size, borderRadius: size / 2 }]}>
        {icon}
      </View>
      <Text style={styles.label} numberOfLines={1}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', width: 84 },
  circle: { justifyContent: 'center', alignItems: 'center', elevation: 3, shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  label: { color: '#F8FAFC', fontSize: 10, fontWeight: '800', marginTop: 5, letterSpacing: 0.4, textAlign: 'center' },
});
