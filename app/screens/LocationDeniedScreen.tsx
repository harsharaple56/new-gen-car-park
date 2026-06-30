import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const LocationDeniedScreen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/location-denied.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.banner}>
        <Text style={styles.bannerText}>⚠ Location access denied. Enable in Settings →</Text>
      </View>

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.center}>
        <View style={styles.iconCircle}>
          <Text style={styles.pin}>📍</Text>
        </View>
        <Text style={styles.title}>Enable location to find spots near you</Text>
        <TouchableOpacity style={styles.settingsBtn} onPress={() => navigation.navigate('HomeMap')}>
          <Text style={styles.settingsText}>Open Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#EAEAE6' },
  banner: { backgroundColor: '#FBE8C8', paddingVertical: 12, paddingHorizontal: 16 },
  bannerText: { fontSize: 13, color: '#B8860B', fontWeight: '600' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  iconCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  pin: { fontSize: 30 },
  title: { fontSize: 18, color: '#444', marginTop: 24 },
  settingsBtn: { backgroundColor: '#1FA971', borderRadius: 12, paddingVertical: 16, paddingHorizontal: 40, marginTop: 24 },
  settingsText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default LocationDeniedScreen;
