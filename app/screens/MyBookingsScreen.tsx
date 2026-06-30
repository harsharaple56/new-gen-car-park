import React, { useEffect, useState } from 'react';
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

const tabs = ['Upcoming', 'Active', 'Past', 'Cancelled'];

const MyBookingsScreen: React.FC = () => {
  const navigation = useAppNavigation();
  const { bookings, load } = useBookingStore();
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    load().then(() => setLoaded(true));
  }, [load]);
  useEffect(() => {
    if (loaded && bookings.length === 0) {
      navigation.navigate('NoBookingsEmpty');
    }
  }, [loaded, bookings.length, navigation]);
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/my-bookings.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <Text style={styles.header}>My Bookings</Text>

      <View style={styles.tabs}>
        {tabs.map((t, i) => (
          <Text key={i} style={[styles.tab, i === 0 && styles.tabActive]}>{t}</Text>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        {bookings.map((b, i) => (
          <TouchableOpacity key={i} style={styles.card} onPress={() => navigation.navigate('ActiveBooking')}>
            <View style={styles.thumb} />
            <View style={styles.info}>
              <Text style={styles.name}>{b.spotName}</Text>
              <Text style={styles.time}>{b.date}, {b.startTime}</Text>
              <View style={styles.actions}>
                <Text style={styles.view}>View Details</Text>
                {b.status === 'active' && <Text style={styles.manage}>Manage</Text>}
              </View>
            </View>
            <View style={styles.badge}><Text style={styles.badgeText}>{b.status[0].toUpperCase() + b.status.slice(1)}</Text></View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.tabBar}>
        <Text style={styles.tabIcon} onPress={() => navigation.navigate('HomeMap')}>⌂</Text>
        <View style={styles.navActive}><Text style={styles.navActiveText}>📅 Bookings</Text></View>
        <Text style={styles.tabIcon} onPress={() => navigation.navigate('Notifications')}>♡</Text>
        <Text style={styles.tabIcon} onPress={() => navigation.navigate('DriverProfile')}>○</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  header: { fontSize: 30, fontWeight: '800', color: '#111', paddingHorizontal: 20, marginTop: 16 },
  tabs: { flexDirection: 'row', paddingHorizontal: 20, marginTop: 16, borderBottomWidth: 1, borderBottomColor: '#e8e8e4' },
  tab: { fontSize: 15, color: '#999', marginRight: 24, paddingBottom: 12 },
  tabActive: { color: '#1FA971', fontWeight: '700', borderBottomWidth: 2, borderBottomColor: '#1FA971' },
  body: { paddingHorizontal: 20, paddingTop: 16 },
  card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 14, padding: 12, marginBottom: 16 },
  thumb: { width: 56, height: 56, borderRadius: 10, backgroundColor: '#ccc' },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: '700', color: '#111' },
  time: { fontSize: 13, color: '#888', marginTop: 4 },
  actions: { flexDirection: 'row', marginTop: 8 },
  view: { fontSize: 14, fontWeight: '600', color: '#1FA971' },
  manage: { fontSize: 14, color: '#888', marginLeft: 16 },
  badge: { backgroundColor: '#eee', borderRadius: 8, paddingVertical: 4, paddingHorizontal: 8, alignSelf: 'flex-start' },
  badgeText: { fontSize: 12, fontWeight: '600', color: '#444' },
  tabBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', backgroundColor: '#fff', borderRadius: 30, marginHorizontal: 20, paddingVertical: 12, marginBottom: 24 },
  tabIcon: { fontSize: 16, color: '#777' },
  navActive: { backgroundColor: '#111', borderRadius: 18, paddingVertical: 8, paddingHorizontal: 18 },
  navActiveText: { color: '#fff', fontWeight: '600' },
});

export default MyBookingsScreen;
