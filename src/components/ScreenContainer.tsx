import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { COLORS } from '../constants/theme';

const ScreenContainer: React.FC<{ children: React.ReactNode; style?: ViewStyle }> = ({ children, style }) => (
  <View style={[styles.root, style]}>{children}</View>
);

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: COLORS.bg } });

export default ScreenContainer;
