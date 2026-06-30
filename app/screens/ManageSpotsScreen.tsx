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

const ManageSpotsScreen: React.FC = () => {
  const navigation = useAppNavigation();
  const { spots, loadSpots, toggleSpotActive } = useOwnerStore();
  useEffect(() => {
    loadSpots();
  }, [loadSpots]);
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/manage-spots.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.header}>My Spots</Text>

        {spots.map((s, i) => (
          <TouchableOpacity key={i} style={styles.card} onPress={() => navigation.navigate('SpotEdit')}>
            <View style={styles.thumb} />
            <View style={styles.info}>
              <View style={styles.titleRow}>
                <Text style={styles.name}>{s.name}</Text>
                <Text style={styles.edit}>✎</Text>
              </View>
              <Text style={styles.rating}>★ {s.rating} · {s.bookingsToday} bookings today</Text>
              <View style={styles.bottomRow}>
                <Text style={styles.earned}>₹{s.earnedToday} earned today</Text>
                <TouchableOpacity
                  onPress={() => toggleSpotActive(s.id, !s.active)}
                  style={[styles.toggle, s.active ? styles.toggleOn : styles.toggleOff]}
                >
                  <View style={[styles.knob, s.active && styles.knobOn]} />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('ListSpotStep1')}>
        <Text style={styles.addText}>＋ Add New Spot</Text>
      </TouchableOpacity>

      <View style={styles.tabBar}>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('OwnerDashboard')}>⌂</Text>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('BookingRequests')}>📅</Text>
        <View style={styles.tabActive}>
          <Text style={styles.tabActiveText}>⚡ Spots</Text>
        </View>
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
  header: { fontSize: 30, fontWeight: '800', color: '#111', marginBottom: 20 },
  card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 16 },
  thumb: { width: 56, height: 56, borderRadius: 10, backgroundColor: '#ccc' },
  info: { flex: 1, marginLeft: 14 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between' },
  name: { fontSize: 17, fontWeight: '700', color: '#111' },
  edit: { fontSize: 16, color: '#888' },
  rating: { fontSize: 13, color: '#888', marginTop: 4 },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  earned: { fontSize: 14, fontWeight: '700', color: '#1FA971' },
  toggle: { width: 44, height: 26, borderRadius: 13, justifyContent: 'center', paddingHorizontal: 3 },
  toggleOn: { backgroundColor: '#1FA971', alignItems: 'flex-end' },
  toggleOff: { backgroundColor: '#ccc', alignItems: 'flex-start' },
  knob: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#fff' },
  knobOn: {},
  addBtn: { backgroundColor: '#1FA971', borderRadius: 26, paddingVertical: 16, paddingHorizontal: 24, alignSelf: 'flex-end', marginRight: 20, marginBottom: 16 },
  addText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  tabBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', backgroundColor: '#fff', borderRadius: 30, marginHorizontal: 20, paddingVertical: 12, marginBottom: 24 },
  tabItem: { fontSize: 16, color: '#777' },
  tabActive: { backgroundColor: '#111', borderRadius: 18, paddingVertical: 8, paddingHorizontal: 18 },
  tabActiveText: { color: '#fff', fontWeight: '600' },
});

export default ManageSpotsScreen;
