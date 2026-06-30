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
import { useParkingSpotStore } from '../../src/store/parkingSpotStore';

const distances = ['0.5 km', '1 km', '2 km', '5 km'];
const types = ['Parking', 'EV Charger', 'Both'];
const amenities = [
  { label: 'Covered Parking', checked: true },
  { label: 'Security Cameras', checked: true },
  { label: 'EV Charger', checked: false },
  { label: '24×7 Access', checked: false },
];

const SearchFilterScreen: React.FC = () => {
  const navigation = useAppNavigation();
  const spots = useParkingSpotStore((s) => s.spots);
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/search-filter.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.headerRow}>
        <Text style={styles.close} onPress={() => navigation.goBack()}>✕</Text>
        <Text style={styles.headerTitle}>Filters</Text>
        <Text style={styles.reset}>Reset</Text>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.priceRow}>
          <Text style={styles.section}>Price Range</Text>
          <Text style={styles.priceVal}>₹0 - ₹200</Text>
        </View>
        <View style={styles.track}><View style={styles.fill} /><View style={styles.knob} /></View>

        <Text style={styles.section}>Distance</Text>
        <View style={styles.chips}>
          {distances.map((d, i) => (
            <View key={i} style={[styles.chip, i === 1 && styles.chipActive]}>
              <Text style={[styles.chipText, i === 1 && styles.chipTextActive]}>{d}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.section}>Spot Type</Text>
        <View style={styles.chips}>
          {types.map((t, i) => (
            <View key={i} style={[styles.chip, i === 2 && styles.chipActive]}>
              <Text style={[styles.chipText, i === 2 && styles.chipTextActive]}>{t}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.section}>Amenities</Text>
        {amenities.map((a, i) => (
          <View key={i} style={styles.amenityRow}>
            <Text style={styles.amenityLabel}>{a.label}</Text>
            <View style={[styles.checkbox, a.checked && styles.checkboxOn]}>
              {a.checked && <Text style={styles.tick}>✓</Text>}
            </View>
          </View>
        ))}

        <Text style={styles.section}>Minimum Rating</Text>
        <View style={styles.stars}>
          {[0, 1, 2, 3, 4].map(i => (
            <View key={i} style={styles.starBox}>
              <Text style={i < 4 ? styles.starOn : styles.starOff}>★</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.showBtn} onPress={() => navigation.navigate(spots.length ? 'HomeMap' : 'NoSpotsFound')}>
        <Text style={styles.showText}>Show 24 results</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  close: { fontSize: 18, color: '#111' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#111' },
  reset: { fontSize: 15, color: '#1FA971', fontWeight: '600' },
  body: { paddingHorizontal: 20, paddingTop: 24 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between' },
  section: { fontSize: 16, fontWeight: '700', color: '#111', marginTop: 24, marginBottom: 12 },
  priceVal: { fontSize: 15, color: '#1FA971', fontWeight: '600', marginTop: 24 },
  track: { height: 4, backgroundColor: '#ddd', borderRadius: 2, justifyContent: 'center' },
  fill: { width: '55%', height: 4, backgroundColor: '#1FA971', borderRadius: 2 },
  knob: { position: 'absolute', left: '52%', width: 22, height: 22, borderRadius: 11, backgroundColor: '#fff', borderWidth: 2, borderColor: '#1FA971' },
  chips: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { borderRadius: 22, paddingVertical: 12, paddingHorizontal: 20, marginRight: 12, marginBottom: 8, backgroundColor: '#fff' },
  chipActive: { backgroundColor: '#111' },
  chipText: { fontSize: 14, color: '#444' },
  chipTextActive: { color: '#fff', fontWeight: '700' },
  amenityRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14 },
  amenityLabel: { fontSize: 16, color: '#111' },
  checkbox: { width: 24, height: 24, borderRadius: 6, borderWidth: 1, borderColor: '#ccc', alignItems: 'center', justifyContent: 'center' },
  checkboxOn: { backgroundColor: '#1FA971', borderColor: '#1FA971' },
  tick: { color: '#fff', fontSize: 14, fontWeight: '700' },
  stars: { flexDirection: 'row' },
  starBox: { width: 50, height: 50, borderRadius: 10, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  starOn: { fontSize: 20, color: '#1FA971' },
  starOff: { fontSize: 20, color: '#ddd' },
  showBtn: { backgroundColor: '#111', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginHorizontal: 20, marginBottom: 30 },
  showText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default SearchFilterScreen;
