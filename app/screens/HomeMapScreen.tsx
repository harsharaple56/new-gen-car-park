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
import { useParkingSpotStore } from '../../src/store/parkingSpotStore';

const filters = ['All', 'Parking', 'EV Charger', 'Available Now'];

const HomeMapScreen: React.FC = () => {
  const navigation = useAppNavigation();
  const { spots, loadNearby, select } = useParkingSpotStore();
  useEffect(() => {
    loadNearby();
  }, [loadNearby]);
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/home-map.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <TouchableOpacity style={styles.search} onPress={() => navigation.navigate('SearchFilter')}>
        <Text style={styles.searchText}>Search location or area</Text>
        <Text style={styles.filterIcon}>⚙</Text>
      </TouchableOpacity>

      <View style={styles.filters}>
        {filters.map((f, i) => (
          <View key={i} style={[styles.chip, i === 0 && styles.chipActive]}>
            <Text style={[styles.chipText, i === 0 && styles.chipTextActive]}>{f}</Text>
          </View>
        ))}
      </View>

      <View style={styles.spacer} />

      <View style={styles.sheet}>
        <View style={styles.sheetHeader}>
          <Text style={styles.sheetTitle}>{spots.length} spots near you</Text>
          <Text style={styles.seeList} onPress={() => navigation.navigate('MyBookings')}>See List</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {spots.map((s) => (
            <TouchableOpacity
              key={s.id}
              style={styles.card}
              onPress={() => {
                select(s);
                navigation.navigate(s.hasEvCharger ? 'EvChargerDetail' : 'SpotDetail');
              }}
            >
              <View style={styles.thumb} />
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>{s.name}</Text>
                <Text style={styles.rating}>★ {s.rating} ({s.reviewsCount})</Text>
                <Text style={styles.price}>₹{s.pricePerHour}/hr</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.tabBar}>
        <View style={styles.tabActive}>
          <Text style={styles.tabActiveText}>Home</Text>
        </View>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('MyBookings')}>📅</Text>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('Notifications')}>♡</Text>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('DriverProfile')}>○</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#E9EBDF' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  search: { backgroundColor: '#fff', borderRadius: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16, paddingHorizontal: 16, marginHorizontal: 20, marginTop: 16 },
  searchText: { fontSize: 15, color: '#aaa' },
  filterIcon: { fontSize: 16, color: '#444' },
  filters: { flexDirection: 'row', paddingHorizontal: 20, marginTop: 14 },
  chip: { backgroundColor: '#fff', borderRadius: 20, paddingVertical: 10, paddingHorizontal: 16, marginRight: 10 },
  chipActive: { backgroundColor: '#111' },
  chipText: { fontSize: 14, color: '#444' },
  chipTextActive: { color: '#fff', fontWeight: '700' },
  spacer: { flex: 1 },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20 },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sheetTitle: { fontSize: 18, fontWeight: '800', color: '#111' },
  seeList: { fontSize: 14, fontWeight: '600', color: '#1FA971' },
  card: { width: 280, flexDirection: 'row', backgroundColor: '#fff', borderRadius: 14, marginTop: 16, marginRight: 14, padding: 8 },
  thumb: { width: 90, height: 80, borderRadius: 10, backgroundColor: '#ccc' },
  cardInfo: { marginLeft: 14, justifyContent: 'center' },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#111' },
  rating: { fontSize: 13, color: '#888', marginTop: 4 },
  price: { fontSize: 15, fontWeight: '700', color: '#1FA971', marginTop: 4 },
  tabBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', backgroundColor: '#fff', borderRadius: 30, marginHorizontal: 20, paddingVertical: 12, marginBottom: 24 },
  tabItem: { fontSize: 16, color: '#777' },
  tabActive: { backgroundColor: '#111', borderRadius: 18, paddingVertical: 8, paddingHorizontal: 18 },
  tabActiveText: { color: '#fff', fontWeight: '600' },
});

export default HomeMapScreen;
