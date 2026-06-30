import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { useAppNavigation } from '../../src/hooks/useAppNavigation';
import { useBookingStore } from '../../src/store/bookingStore';
import { mockBookings } from '../../src/data/mock';

const ActiveBookingScreen: React.FC = () => {
  const navigation = useAppNavigation();
  const booking = useBookingStore((s) => s.active) ?? mockBookings[0];
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/active-booking.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.statusBar}>
          <Text style={styles.statusTime}>9:41</Text>
          <View style={styles.statusIcons} />
        </View>

        <Text style={styles.header}>Active Booking</Text>

        <View style={styles.timerBlock}>
          <Text style={styles.timer}>01:24:36</Text>
          <Text style={styles.timerLabel}>Time remaining in your session</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.thumb} />
          <View style={styles.cardInfo}>
            <Text style={styles.cardTitle}>{booking.spotName}</Text>
            <Text style={styles.cardSub}>Spot B-12 · Bandra West</Text>
            <Text style={styles.navigate}>Navigate</Text>
          </View>
        </View>

        <View style={styles.qrCard}>
          <View style={styles.qrPlaceholder} />
          <Text style={styles.qrLabel}>Scan at entry/exit barrier</Text>
        </View>

        <TouchableOpacity style={styles.extendBtn} onPress={() => navigation.navigate('BookingStep1')}>
          <Text style={styles.extendText}>Extend Booking</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('RateReview')}>
          <Text style={styles.endEarly}>End Session Early</Text>
        </TouchableOpacity>

        <View style={styles.supportCard}>
          <Text style={styles.supportIcon}>📞</Text>
          <View>
            <Text style={styles.supportTitle}>Emergency Support</Text>
            <Text style={styles.supportSub}>Contact building security</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  container: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 40 },
  statusBar: {
    height: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  header: { fontSize: 24, fontWeight: '700', color: '#111', marginTop: 16 },
  timerBlock: { alignItems: 'center', marginTop: 24 },
  timer: { fontSize: 46, fontWeight: '800', color: '#1FA971' },
  timerLabel: { fontSize: 14, color: '#777', marginTop: 8 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginTop: 28,
  },
  thumb: { width: 56, height: 56, borderRadius: 10, backgroundColor: '#ccc' },
  cardInfo: { marginLeft: 16, flex: 1 },
  cardTitle: { fontSize: 17, fontWeight: '700', color: '#111' },
  cardSub: { fontSize: 14, color: '#777', marginTop: 4 },
  navigate: { fontSize: 14, fontWeight: '600', color: '#1FA971', marginTop: 4 },
  qrCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    alignItems: 'center',
    padding: 24,
    marginTop: 20,
  },
  qrPlaceholder: {
    width: 90,
    height: 90,
    backgroundColor: '#111',
    marginBottom: 16,
  },
  qrLabel: { fontSize: 13, color: '#999' },
  extendBtn: {
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 20,
  },
  extendText: { fontSize: 16, fontWeight: '700', color: '#111' },
  endEarly: {
    fontSize: 15,
    fontWeight: '700',
    color: '#E23B3B',
    textAlign: 'center',
    marginTop: 20,
  },
  supportCard: {
    backgroundColor: '#FBEAEA',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginTop: 28,
  },
  supportIcon: { fontSize: 18, marginRight: 12 },
  supportTitle: { fontSize: 15, fontWeight: '700', color: '#E23B3B' },
  supportSub: { fontSize: 13, color: '#777', marginTop: 2 },
});

export default ActiveBookingScreen;
