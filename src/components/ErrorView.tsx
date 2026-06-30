import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

const ErrorView: React.FC<{ message?: string }> = ({ message = 'Something went wrong' }) => (
  <View style={styles.root}><Text style={styles.text}>{message}</Text></View>
);

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 15, color: COLORS.danger },
});

export default ErrorView;
