import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { COLORS } from '../constants/theme';

interface Props {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'dark' | 'outline';
  style?: ViewStyle;
}

const AppButton: React.FC<Props> = ({ label, onPress, variant = 'dark', style }) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.base, styles[variant], style]}
    activeOpacity={0.85}
  >
    <Text style={[styles.text, variant === 'outline' && styles.outlineText]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  base: { borderRadius: 14, paddingVertical: 18, alignItems: 'center' },
  primary: { backgroundColor: COLORS.primary },
  dark: { backgroundColor: COLORS.dark },
  outline: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: '#ddd' },
  text: { color: '#fff', fontSize: 16, fontWeight: '700' },
  outlineText: { color: COLORS.dark },
});

export default AppButton;
