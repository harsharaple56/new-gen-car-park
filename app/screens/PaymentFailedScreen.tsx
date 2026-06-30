import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const PaymentFailedScreen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/payment-failed.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.center}>
        <View style={styles.iconCircle}>
          <Text style={styles.icon}>✕</Text>
        </View>
        <Text style={styles.title}>Payment Failed</Text>
        <Text style={styles.subtitle}>Your payment of ₹99.40 could not be processed.</Text>

        <View style={styles.card}>
          <View style={styles.cardBrand} />
          <Text style={styles.cardNum}>•••• 4242</Text>
          <Text style={styles.error}>Insufficient funds</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.tryBtn} onPress={() => navigation.navigate('BookingStep2')}>
          <Text style={styles.tryText}>Try Again</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.altBtn} onPress={() => navigation.navigate('BookingStep2')}>
          <Text style={styles.altText}>Use Different Payment</Text>
        </TouchableOpacity>
        <Text style={styles.support}>Contact Support</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  iconCircle: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#E23B3B' },
  icon: { fontSize: 24, color: '#E23B3B' },
  title: { fontSize: 28, fontWeight: '800', color: '#E23B3B', marginTop: 24 },
  subtitle: { fontSize: 15, color: '#888', textAlign: 'center', marginTop: 12 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 16, marginTop: 30 },
  cardBrand: { width: 40, height: 24, borderRadius: 4, backgroundColor: '#eee' },
  cardNum: { flex: 1, fontSize: 16, color: '#111', marginLeft: 12 },
  error: { fontSize: 14, fontWeight: '600', color: '#E23B3B' },
  footer: { paddingHorizontal: 20, marginBottom: 30 },
  tryBtn: { backgroundColor: '#111', borderRadius: 14, paddingVertical: 18, alignItems: 'center' },
  tryText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  altBtn: { backgroundColor: '#fff', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginTop: 12 },
  altText: { color: '#111', fontSize: 16, fontWeight: '700' },
  support: { fontSize: 15, fontWeight: '700', color: '#1FA971', textAlign: 'center', marginTop: 20 },
});

export default PaymentFailedScreen;
