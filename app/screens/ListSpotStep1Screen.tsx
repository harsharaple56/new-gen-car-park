import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const suggestions = [
  '123 Park Lane, Mumbai, MH',
  'Grand Plaza Apartments, Mumbai',
  'Skyline Towers, Office Area',
];

import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const ListSpotStep1Screen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/list-spot-step1.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.topBar}>
        <Text style={styles.back}>←</Text>
        <View style={styles.stepBadge}><Text style={styles.stepText}>1 of 5</Text></View>
        <View style={styles.spacer} />
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>Where is your spot?</Text>

        <View style={styles.map} />

        <View style={styles.search}>
          <Text style={styles.searchText}>Enter your address</Text>
        </View>

        {suggestions.map((s, i) => (
          <View key={i} style={styles.suggestion}>
            <Text style={styles.suggIcon}>🕐</Text>
            <Text style={styles.suggText}>{s}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.confirmBtn} onPress={() => navigation.navigate('ListSpotStep2')}>
        <Text style={styles.confirmText}>Confirm Location</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  topBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginTop: 16 },
  back: { fontSize: 22, color: '#111', flex: 1 },
  stepBadge: { backgroundColor: '#D6EBDF', borderRadius: 12, paddingVertical: 4, paddingHorizontal: 12 },
  stepText: { fontSize: 13, color: '#1FA971', fontWeight: '600' },
  spacer: { flex: 1 },
  body: { flex: 1, paddingHorizontal: 20 },
  title: { fontSize: 28, fontWeight: '800', color: '#111', marginTop: 30 },
  map: { height: 200, borderRadius: 16, backgroundColor: '#dcdcd4', marginTop: 24 },
  search: { backgroundColor: '#fff', borderRadius: 14, paddingVertical: 16, paddingHorizontal: 16, marginTop: 20 },
  searchText: { fontSize: 15, color: '#aaa' },
  suggestion: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#e8e8e4' },
  suggIcon: { fontSize: 14, marginRight: 12, color: '#888' },
  suggText: { fontSize: 15, color: '#444' },
  confirmBtn: { backgroundColor: '#111', borderRadius: 26, paddingVertical: 18, alignItems: 'center', marginHorizontal: 20, marginBottom: 30 },
  confirmText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default ListSpotStep1Screen;
