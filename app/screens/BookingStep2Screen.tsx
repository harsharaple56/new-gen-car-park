import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const methods = ['UPI (PhonePe/GPay)', 'Credit/Debit Card', 'ParkOS Wallet'];

import { useAppNavigation } from '../../src/hooks/useAppNavigation';
import { useBookingStore } from '../../src/store/bookingStore';

const BookingStep2Screen: React.FC = () => {
  const navigation = useAppNavigation();
  const confirm = useBookingStore((s) => s.confirm);
  const pay = async () => {
    try {
      await confirm();
      navigation.navigate('BookingConfirmed');
    } catch {
      navigation.navigate('PaymentFailed');
    }
  };
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/booking-step2.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} />
        <View style={styles.headerCenter}>
          <Text style={styles.title}>Vehicle &amp; Payment</Text>
          <Text style={styles.step}>Step 2 of 3</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.label}>Vehicle Number</Text>
        <View style={styles.input}>
          <Text style={styles.inputText}>MH02AB1234</Text>
        </View>

        <Text style={styles.label}>Payment Method</Text>
        {methods.map((m, i) => (
          <View key={i} style={styles.methodCard}>
            <Text style={styles.methodText}>{m}</Text>
            <View style={[styles.radio, i === 0 && styles.radioActive]} />
          </View>
        ))}

        <Text style={styles.summaryTitle}>Summary</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.sumLabel}>Parking Fee (2 hrs)</Text>
          <Text style={styles.sumVal}>₹80.00</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.sumLabel}>Taxes &amp; GST (18%)</Text>
          <Text style={styles.sumVal}>₹14.40</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.sumLabel}>Convenience Fee</Text>
          <Text style={styles.sumVal}>₹5.00</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalVal}>₹99.40</Text>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.payBtn} onPress={pay}>
        <Text style={styles.payText}>Pay ₹99.40</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginTop: 12 },
  backBtn: { width: 24, height: 24 },
  headerCenter: { flex: 1, alignItems: 'center' },
  title: { fontSize: 18, fontWeight: '700', color: '#111' },
  step: { fontSize: 13, color: '#999', marginTop: 2 },
  body: { paddingHorizontal: 20, paddingTop: 24 },
  label: { fontSize: 16, fontWeight: '700', color: '#111', marginTop: 20, marginBottom: 10 },
  input: { backgroundColor: '#fff', borderRadius: 12, paddingVertical: 16, paddingHorizontal: 16 },
  inputText: { fontSize: 15, color: '#111' },
  methodCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  methodText: { fontSize: 15, color: '#111' },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#ccc' },
  radioActive: { borderColor: '#1FA971', backgroundColor: '#1FA971' },
  summaryTitle: { fontSize: 16, fontWeight: '700', color: '#111', marginTop: 12, marginBottom: 8 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 },
  sumLabel: { fontSize: 14, color: '#999' },
  sumVal: { fontSize: 14, color: '#444' },
  totalLabel: { fontSize: 16, fontWeight: '700', color: '#111' },
  totalVal: { fontSize: 16, fontWeight: '700', color: '#1FA971' },
  payBtn: { backgroundColor: '#111', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginHorizontal: 20, marginBottom: 30 },
  payText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default BookingStep2Screen;
