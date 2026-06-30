import React, { useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';
import { useOwnerStore } from '../../src/store/ownerStore';

const heights = [50, 70, 90, 55, 110, 80, 45];
const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const OwnerDashboardScreen: React.FC = () => {
  const navigation = useAppNavigation();
  const { spots, requests, loadSpots, loadRequests } = useOwnerStore();
  useEffect(() => {
    loadSpots();
    loadRequests();
  }, [loadSpots, loadRequests]);
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/owner-dashboard.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.header}>Good morning, Raj 👋</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}><Text style={styles.statIcon}>⚡</Text><Text style={styles.statLabel}>Today</Text><Text style={styles.statValue}>₹480</Text></View>
          <View style={styles.statCard}><Text style={styles.statIcon}>📅</Text><Text style={styles.statLabel}>Active</Text><Text style={styles.statValue}>2</Text></View>
          <View style={styles.statCard}><Text style={styles.statIcon}>📍</Text><Text style={styles.statLabel}>Spots</Text><Text style={styles.statValue}>{spots.length}</Text></View>
        </View>

        <View style={styles.earnCard}>
          <View style={styles.earnHeader}>
            <Text style={styles.earnTitle}>Weekly Earnings</Text>
            <Text style={styles.earnTotal}>₹2,450 total</Text>
          </View>
          <View style={styles.chart}>
            {heights.map((h, i) => (
              <View key={i} style={styles.barCol}>
                <View style={[styles.bar, { height: h }]} />
                <Text style={styles.barLabel}>{days[i]}</Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={styles.section}>Active Bookings</Text>
        {requests.map((b, i) => (
          <View key={i} style={styles.bookingCard}>
            <View style={styles.avatar} />
            <View style={styles.bInfo}>
              <Text style={styles.bName}>{b.name}</Text>
              <Text style={styles.bDetail}>{b.spotName} • {b.slot}</Text>
            </View>
            <View style={styles.bBadge}><Text style={styles.bBadgeText}>{b.car}</Text></View>
          </View>
        ))}

        <View style={styles.quick}>
          <TouchableOpacity style={styles.quickCard} onPress={() => navigation.navigate('ListSpotStep1')}><Text style={styles.quickIcon}>＋</Text><Text style={styles.quickLabel}>Add Spot</Text></TouchableOpacity>
          <TouchableOpacity style={styles.quickCard} onPress={() => navigation.navigate('EarningsPayouts')}><Text style={styles.quickIcon}>💳</Text><Text style={styles.quickLabel}>Payouts</Text></TouchableOpacity>
          <TouchableOpacity style={styles.quickCard} onPress={() => navigation.navigate('BookingRequests')}><Text style={styles.quickIcon}>🕐</Text><Text style={styles.quickLabel}>Availability</Text></TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.tabBar}>
        <View style={styles.tabActive}><Text style={styles.tabActiveText}>⌂ Dashboard</Text></View>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('BookingRequests')}>📅</Text>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('ManageSpots')}>⚡</Text>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('OwnerProfile')}>○</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  body: { paddingHorizontal: 20, paddingTop: 16 },
  header: { fontSize: 26, fontWeight: '800', color: '#111', marginBottom: 20 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statCard: { flex: 1, backgroundColor: '#fff', borderRadius: 14, padding: 16, marginHorizontal: 4 },
  statIcon: { fontSize: 16, color: '#1FA971' },
  statLabel: { fontSize: 13, color: '#888', marginTop: 8 },
  statValue: { fontSize: 22, fontWeight: '800', color: '#111', marginTop: 4 },
  earnCard: { backgroundColor: '#fff', borderRadius: 16, padding: 18, marginTop: 16 },
  earnHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  earnTitle: { fontSize: 17, fontWeight: '700', color: '#111' },
  earnTotal: { fontSize: 15, fontWeight: '700', color: '#1FA971' },
  chart: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 130, marginTop: 16 },
  barCol: { alignItems: 'center' },
  bar: { width: 22, backgroundColor: '#1FA971', borderRadius: 4 },
  barLabel: { fontSize: 12, color: '#888', marginTop: 8 },
  section: { fontSize: 20, fontWeight: '700', color: '#111', marginTop: 24, marginBottom: 12 },
  bookingCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#ccc' },
  bInfo: { flex: 1, marginLeft: 12 },
  bName: { fontSize: 16, fontWeight: '700', color: '#111' },
  bDetail: { fontSize: 13, color: '#888', marginTop: 2 },
  bBadge: { backgroundColor: '#D6EBDF', borderRadius: 8, paddingVertical: 4, paddingHorizontal: 10 },
  bBadgeText: { fontSize: 12, fontWeight: '600', color: '#1FA971' },
  quick: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  quickCard: { flex: 1, backgroundColor: '#fff', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginHorizontal: 4 },
  quickIcon: { fontSize: 18, color: '#1FA971' },
  quickLabel: { fontSize: 13, color: '#444', marginTop: 8 },
  tabBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', backgroundColor: '#fff', borderRadius: 30, marginHorizontal: 20, paddingVertical: 12, marginBottom: 24 },
  tabItem: { fontSize: 16, color: '#777' },
  tabActive: { backgroundColor: '#111', borderRadius: 18, paddingVertical: 8, paddingHorizontal: 18 },
  tabActiveText: { color: '#fff', fontWeight: '600' },
});

export default OwnerDashboardScreen;
