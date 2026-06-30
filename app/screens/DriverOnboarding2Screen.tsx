import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const DriverOnboarding2Screen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/driver-onboarding-2.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.mapCard}>
        <View style={styles.textBlock}>
          <Text style={styles.title}>Charge Your EV Anywhere</Text>
          <Text style={styles.subtitle}>
            Filter for lightning-fast chargers and plug in with confidence.
          </Text>
        </View>
      </View>

      <View style={styles.dots}>
        <View style={styles.dot} />
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
      </View>

      <TouchableOpacity style={styles.nextBtn} onPress={() => navigation.navigate('DriverOnboarding3')}>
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
  mapCard: { flex: 1, marginTop: 20, marginBottom: 20, borderRadius: 16, backgroundColor: '#fff', justifyContent: 'flex-end' },
  textBlock: { padding: 24 },
  title: { fontSize: 24, fontWeight: '800', color: '#111' },
  subtitle: { fontSize: 15, color: '#888', marginTop: 10, lineHeight: 22 },
  dots: { flexDirection: 'row', marginBottom: 24 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#ccc', marginRight: 6 },
  dotActive: { width: 24, backgroundColor: '#111' },
  nextBtn: { backgroundColor: '#111', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginBottom: 30 },
  nextText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default DriverOnboarding2Screen;
