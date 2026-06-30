import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const BookingRequestsEmptyScreen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/booking-requests-empty.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.container}>
        <View style={styles.statusBar}>
          <Text style={styles.statusTime}>9:41</Text>
          <View style={styles.statusIcons} />
        </View>

        <Text style={styles.header}>Booking Requests</Text>

        <View style={styles.center}>
          <View style={styles.iconBox} />
          <Text style={styles.title}>No Pending Requests</Text>
          <Text style={styles.subtitle}>
            All booking requests will appear here once drivers book your spots.
          </Text>
          <TouchableOpacity style={styles.manageBtn} onPress={() => navigation.navigate('ManageSpots')}>
            <Text style={styles.manageText}>Manage Spots</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tabBar}>
          <Text style={styles.tabItem}>Home</Text>
          <View style={styles.tabActive}>
            <Text style={styles.tabActiveText}>Bookings</Text>
          </View>
          <Text style={styles.tabItem}>⚡</Text>
          <Text style={styles.tabItem}>○</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 12 },
  statusBar: {
    height: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  header: { fontSize: 24, fontWeight: '700', color: '#111', marginTop: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  iconBox: { width: 130, height: 130, borderRadius: 30, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: '700', color: '#111', marginTop: 28 },
  subtitle: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginTop: 10,
    paddingHorizontal: 10,
  },
  manageBtn: {
    backgroundColor: '#C9E5D6',
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 32,
    marginTop: 22,
  },
  manageText: { fontSize: 15, fontWeight: '600', color: '#1FA971' },
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingVertical: 12,
    marginBottom: 40,
  },
  tabItem: { fontSize: 14, color: '#777' },
  tabActive: { backgroundColor: '#111', borderRadius: 18, paddingVertical: 8, paddingHorizontal: 18 },
  tabActiveText: { color: '#fff', fontWeight: '600' },
});

export default BookingRequestsEmptyScreen;
