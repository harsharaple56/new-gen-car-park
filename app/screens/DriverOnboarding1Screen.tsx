import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const DriverOnboarding1Screen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/driver-onboarding-1.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <TouchableOpacity style={styles.skipWrap} onPress={() => navigation.navigate('DriverProfileSetup')}>
        <Text style={styles.skip}>Skip</Text>
      </TouchableOpacity>

      <View style={styles.illustration}>
        <View style={styles.circle}>
          <Text style={styles.pin}>📍</Text>
        </View>
      </View>

      <View style={styles.textBlock}>
        <Text style={styles.title}>Find Parking Instantly</Text>
        <Text style={styles.subtitle}>
          No more circling blocks. Discover secure spots in real-time wherever you go.
        </Text>
      </View>

      <View style={styles.dots}>
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>

      <TouchableOpacity style={styles.nextBtn} onPress={() => navigation.navigate('DriverOnboarding2')}>
        <Text style={styles.nextText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2', paddingHorizontal: 20 },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  skipWrap: { alignSelf: 'flex-end', marginTop: 16 },
  skip: { fontSize: 15, color: '#777' },
  illustration: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  circle: { width: 170, height: 170, borderRadius: 85, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  pin: { fontSize: 40 },
  textBlock: { marginBottom: 20 },
  title: { fontSize: 28, fontWeight: '800', color: '#111' },
  subtitle: { fontSize: 15, color: '#888', marginTop: 10, lineHeight: 22 },
  dots: { flexDirection: 'row', marginBottom: 24 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#ccc', marginRight: 6 },
  dotActive: { width: 24, backgroundColor: '#111' },
  nextBtn: { backgroundColor: '#111', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginBottom: 30 },
  nextText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default DriverOnboarding1Screen;
