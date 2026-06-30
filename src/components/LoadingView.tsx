import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

const LoadingView: React.FC = () => (
  <View style={styles.root}><ActivityIndicator color={COLORS.primary} size="large" /></View>
);

const styles = StyleSheet.create({ root: { flex: 1, alignItems: 'center', justifyContent: 'center' } });

export default LoadingView;
