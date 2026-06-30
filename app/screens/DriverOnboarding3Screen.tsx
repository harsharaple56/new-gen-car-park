import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const DriverOnboarding3Screen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/driver-onboarding-3.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.stepper}>
        <View style={[styles.stepCircle, styles.stepDone]}>
          <Text style={styles.stepText}>1</Text>
        </View>
        <View style={styles.line} />
        <View style={[styles.stepCircle, styles.stepActive]}>
          <Text style={styles.stepText}>2</Text>
        </View>
        <View style={styles.lineLight} />
        <View style={styles.stepOutline}>
          <Text style={styles.stepCheck}>✓</Text>
        </View>
      </View>
      <View style={styles.stepLabels}>
        <Text style={styles.labelMuted}>Select</Text>
        <Text style={styles.labelActive}>Confirm</Text>
        <Text style={styles.labelMuted}>Done</Text>
      </View>

      <View style={styles.textBlock}>
        <Text style={styles.title}>Book in 3 Taps</Text>
        <Text style={styles.subtitle}>
          Save time with one-touch booking and automatic billing for seamless entry.
        </Text>
      </View>

      <View style={styles.dots}>
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={[styles.dot, styles.dotActive]} />
      </View>

      <TouchableOpacity style={styles.nextBtn} onPress={() => navigation.navigate('DriverProfileSetup')}>
        <Text style={styles.nextText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2', paddingHorizontal: 20 },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  stepper: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 60, paddingHorizontal: 40 },
  stepCircle: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  stepDone: { backgroundColor: '#111' },
  stepActive: { backgroundColor: '#1FA971' },
  stepOutline: { width: 38, height: 38, borderRadius: 19, borderWidth: 1, borderColor: '#1FA971', alignItems: 'center', justifyContent: 'center' },
  stepText: { color: '#fff', fontWeight: '700' },
  stepCheck: { color: '#1FA971', fontWeight: '700' },
  line: { flex: 1, height: 2, backgroundColor: '#111' },
  lineLight: { flex: 1, height: 2, backgroundColor: '#ddd' },
  stepLabels: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 40, marginTop: 10 },
  labelMuted: { fontSize: 14, color: '#999' },
  labelActive: { fontSize: 14, color: '#1FA971', fontWeight: '600' },
  textBlock: { marginTop: 80 },
  title: { fontSize: 28, fontWeight: '800', color: '#111' },
  subtitle: { fontSize: 15, color: '#888', marginTop: 10, lineHeight: 22 },
  dots: { flexDirection: 'row', marginTop: 'auto', marginBottom: 24 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#ccc', marginRight: 6 },
  dotActive: { width: 24, backgroundColor: '#111' },
  nextBtn: { backgroundColor: '#111', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginBottom: 30 },
  nextText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default DriverOnboarding3Screen;
