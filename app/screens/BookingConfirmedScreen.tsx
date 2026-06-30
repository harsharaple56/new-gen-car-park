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

const BookingConfirmedScreen: React.FC = () => {
  const navigation = useAppNavigation();
  const booking = useBookingStore((s) => s.active) ?? mockBookings[0];
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/booking-confirmed.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.statusBar}>
          <Text style={styles.statusTime}>9:41</Text>
          <View style={styles.statusIcons} />
        </View>

        <View style={styles.checkCircle}>
          <Text style={styles.check}>✓</Text>
        </View>
        <Text style={styles.title}>Booking Confirmed!</Text>
        <Text style={styles.refId}>Ref ID: {booking.refId}</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{booking.spotName}</Text>
          <Text style={styles.cardSub}>{booking.date} · {booking.startTime} - {booking.endTime}</Text>

          <View style={styles.row}>
            <View>
              <Text style={styles.metaLabel}>SPOT</Text>
              <Text style={styles.metaValue}>B-12</Text>
            </View>
            <View style={styles.alignRight}>
              <Text style={styles.metaLabel}>VEHICLE</Text>
              <Text style={styles.metaValue}>{booking.vehicleNumber}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.qrPlaceholder} />
          <Text style={styles.qrLabel}>Scan at entry barrier</Text>
        </View>

        <TouchableOpacity style={styles.outlineBtn} onPress={() => navigation.navigate('MyBookings')}>
          <Text style={styles.outlineText}>Add to Calendar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.darkBtn} onPress={() => navigation.navigate('ActiveBooking')}>
          <Text style={styles.darkText}>Get Directions</Text>
        </TouchableOpacity>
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
  checkCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1FA971',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  },
  check: { color: '#fff', fontSize: 36, fontWeight: '700' },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1FA971',
    textAlign: 'center',
    marginTop: 24,
  },
  refId: { fontSize: 13, color: '#bbb', textAlign: 'center', marginTop: 6 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 20, marginTop: 24 },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#111' },
  cardSub: { fontSize: 14, color: '#777', marginTop: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  alignRight: { alignItems: 'flex-end' },
  metaLabel: { fontSize: 11, color: '#aaa', letterSpacing: 1 },
  metaValue: { fontSize: 18, fontWeight: '700', color: '#111', marginTop: 4 },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 20 },
  qrPlaceholder: { width: 110, height: 110, backgroundColor: '#111', alignSelf: 'center' },
  qrLabel: { fontSize: 13, color: '#777', textAlign: 'center', marginTop: 12 },
  outlineBtn: {
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 24,
  },
  outlineText: { fontSize: 16, fontWeight: '700', color: '#111' },
  darkBtn: {
    backgroundColor: '#111',
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 14,
  },
  darkText: { fontSize: 16, fontWeight: '700', color: '#fff' },
});

export default BookingConfirmedScreen;
