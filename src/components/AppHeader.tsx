import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

interface Props {
  title: string;
  onBack?: () => void;
  right?: string;
  onRight?: () => void;
}

const AppHeader: React.FC<Props> = ({ title, onBack, right, onRight }) => (
  <View style={styles.row}>
    {onBack ? (
      <TouchableOpacity onPress={onBack}><Text style={styles.icon}>←</Text></TouchableOpacity>
    ) : <View style={styles.icon} />}
    <Text style={styles.title}>{title}</Text>
    {right ? (
      <TouchableOpacity onPress={onRight}><Text style={styles.right}>{right}</Text></TouchableOpacity>
    ) : <View style={styles.icon} />}
  </View>
);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  icon: { fontSize: 22, color: COLORS.dark, width: 40 },
  title: { fontSize: 18, fontWeight: '700', color: COLORS.dark },
  right: { fontSize: 15, color: COLORS.primary, fontWeight: '600' },
});

export default AppHeader;
