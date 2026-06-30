import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const NoSpotsFoundScreen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/no-spots-found.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.center}>
        <View style={styles.iconCircle}>
          <Text style={styles.icon}>✕</Text>
        </View>
        <Text style={styles.title}>No spots found here</Text>
        <Text style={styles.subtitle}>Try a different area or adjust your filters.</Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.searchBtn} onPress={() => navigation.navigate('HomeMap')}>
          <Text style={styles.searchText}>Search Nearby</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterBtn} onPress={() => navigation.navigate('SearchFilter')}>
          <Text style={styles.filterText}>Adjust Filters</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#EAEAE6' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  iconCircle: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 24, color: '#888' },
  title: { fontSize: 24, fontWeight: '700', color: '#111', marginTop: 20 },
  subtitle: { fontSize: 14, color: '#888', marginTop: 10 },
  footer: { paddingHorizontal: 20, marginBottom: 30 },
  searchBtn: { backgroundColor: '#1FA971', borderRadius: 14, paddingVertical: 18, alignItems: 'center' },
  searchText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  filterBtn: { backgroundColor: '#fff', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginTop: 12 },
  filterText: { color: '#111', fontSize: 16, fontWeight: '700' },
});

export default NoSpotsFoundScreen;
