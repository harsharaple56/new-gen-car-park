import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

const StatusBadge: React.FC<{ label: string }> = ({ label }) => (
  <View style={styles.badge}><Text style={styles.text}>{label}</Text></View>
);

const styles = StyleSheet.create({
  badge: { backgroundColor: '#D6EBDF', borderRadius: 12, paddingVertical: 4, paddingHorizontal: 10 },
  text: { fontSize: 12, fontWeight: '600', color: COLORS.primary },
});

export default StatusBadge;
