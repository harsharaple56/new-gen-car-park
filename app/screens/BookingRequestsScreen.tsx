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

const BookingRequestsScreen: React.FC = () => {
  const navigation = useAppNavigation();
  const { requests, loadRequests, acceptRequest, declineRequest } = useOwnerStore();
  useEffect(() => {
    loadRequests();
  }, [loadRequests]);

  const onAccept = async (id: string) => {
    try {
      await acceptRequest(id);
    } finally {
      navigation.navigate('OwnerDashboard');
    }
  };

  const onDecline = async (id: string) => {
    try {
      await declineRequest(id);
    } finally {
      navigation.navigate('BookingRequestsEmpty');
    }
  };
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/booking-requests.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.headerRow}>
        <View style={styles.backBtn} />
        <Text style={styles.header}>Booking Requests</Text>
        <View style={styles.pendingBadge}>
          <Text style={styles.pendingText}>3 PENDING</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {requests.map((r, i) => (
          <View key={i} style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.avatar} />
              <View style={styles.cardInfo}>
                <Text style={styles.name}>{r.name}</Text>
                <Text style={styles.car}>{r.car}</Text>
              </View>
              <Text style={styles.time}>🕐 {r.time}</Text>
            </View>
            <View style={styles.detailBox}>
              <Text style={styles.detail}>📍 {r.spotName} · Jun 15</Text>
              <Text style={styles.detail}>📅 {r.slot} (2hrs)</Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity style={styles.accept} onPress={() => onAccept(r.id)}>
                <Text style={styles.acceptText}>Accept</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.decline} onPress={() => onDecline(r.id)}>
                <Text style={styles.declineText}>Decline</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.tabBar}>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('OwnerDashboard')}>⌂</Text>
        <View style={styles.tabActive}>
          <Text style={styles.tabActiveText}>Bookings</Text>
        </View>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('ManageSpots')}>⚡</Text>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('OwnerProfile')}>○</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: {
    height: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 12,
  },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginTop: 12 },
  backBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#fff' },
  header: { fontSize: 22, fontWeight: '800', color: '#111', marginLeft: 12, flex: 1 },
  pendingBadge: { backgroundColor: '#FFF3E0', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  pendingText: { fontSize: 11, fontWeight: '700', color: '#E8920A' },
  list: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 16 },
  cardTop: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#ccc' },
  cardInfo: { marginLeft: 12, flex: 1 },
  name: { fontSize: 16, fontWeight: '700', color: '#111' },
  car: { fontSize: 13, color: '#999', marginTop: 2 },
  time: { fontSize: 14, fontWeight: '700', color: '#E8920A' },
  detailBox: { backgroundColor: '#F2F2F0', borderRadius: 10, padding: 12, marginTop: 14 },
  detail: { fontSize: 14, color: '#444', marginVertical: 2 },
  actions: { flexDirection: 'row', marginTop: 14 },
  accept: { flex: 1, backgroundColor: '#1FA971', borderRadius: 22, paddingVertical: 12, alignItems: 'center' },
  acceptText: { color: '#fff', fontWeight: '700' },
  decline: { flex: 1, backgroundColor: '#EEE', borderRadius: 22, paddingVertical: 12, alignItems: 'center', marginLeft: 12 },
  declineText: { color: '#888', fontWeight: '700' },
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    borderRadius: 30,
    marginHorizontal: 20,
    paddingVertical: 12,
    marginBottom: 24,
  },
  tabItem: { fontSize: 16, color: '#777' },
  tabActive: { backgroundColor: '#111', borderRadius: 18, paddingVertical: 8, paddingHorizontal: 18 },
  tabActiveText: { color: '#fff', fontWeight: '600' },
});

export default BookingRequestsScreen;
