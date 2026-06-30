import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const OwnerOnboarding1Screen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/owner-onboarding-1.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.center}>
        <View style={styles.iconCircle}>
          <Text style={styles.icon}>⌂</Text>
        </View>
        <Text style={styles.title}>List your space, earn{'\n'}every hour</Text>
        <Text style={styles.subtitle}>
          Join thousands of hosts making passive income by sharing their empty parking spots or EV chargers.
        </Text>
        <View style={styles.dots}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>

      <TouchableOpacity style={styles.nextBtn} onPress={() => navigation.navigate('OwnerOnboarding2')}>
        <Text style={styles.nextText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30 },
  iconCircle: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 40, color: '#1FA971' },
  title: { fontSize: 28, fontWeight: '800', color: '#111', textAlign: 'center', marginTop: 40 },
  subtitle: { fontSize: 15, color: '#888', textAlign: 'center', marginTop: 14, lineHeight: 22 },
  dots: { flexDirection: 'row', marginTop: 30 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#ccc', marginHorizontal: 4 },
  dotActive: { width: 24, backgroundColor: '#111' },
  nextBtn: { backgroundColor: '#111', borderRadius: 26, paddingVertical: 18, alignItems: 'center', marginHorizontal: 20, marginBottom: 30 },
  nextText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default OwnerOnboarding1Screen;
