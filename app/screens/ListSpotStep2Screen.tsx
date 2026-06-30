import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const types = ['Open', 'Covered', 'Garage'];
const sizes = ['Bike', 'Small', 'Medium', 'Large'];

const ListSpotStep2Screen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/list-spot-step2.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.topBar}>
        <Text style={styles.back}>←</Text>
        <View style={styles.stepBadge}><Text style={styles.stepText}>2 of 5</Text></View>
        <View style={styles.spacer} />
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>Spot details</Text>

        <Text style={styles.label}>Type of Spot</Text>
        <View style={styles.chips}>
          {types.map((t, i) => (
            <View key={i} style={[styles.chip, i === 0 && styles.chipActive]}>
              <Text style={[styles.chipText, i === 0 && styles.chipTextActive]}>{t}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.label}>Size Allowed</Text>
        <View style={styles.chips}>
          {sizes.map((s, i) => (
            <View key={i} style={[styles.chip, i === 2 && styles.chipActive]}>
              <Text style={[styles.chipText, i === 2 && styles.chipTextActive]}>{s}</Text>
            </View>
          ))}
        </View>

        <View style={styles.toggleCard}>
          <Text style={styles.toggleIcon}>⚡</Text>
          <Text style={styles.toggleLabel}>EV Charger Available</Text>
          <View style={styles.toggle}><View style={styles.knob} /></View>
        </View>

        <TouchableOpacity style={styles.nextBtn} onPress={() => navigation.navigate('ListSpotStep3')}>
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </View>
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
  label: { fontSize: 16, fontWeight: '700', color: '#111', marginTop: 26, marginBottom: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { borderWidth: 1, borderColor: '#ddd', borderRadius: 22, paddingVertical: 12, paddingHorizontal: 20, marginRight: 12, marginBottom: 12, backgroundColor: '#fff' },
  chipActive: { backgroundColor: '#111', borderColor: '#111' },
  chipText: { fontSize: 14, color: '#444' },
  chipTextActive: { color: '#fff', fontWeight: '700' },
  toggleCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 18, marginTop: 14 },
  toggleIcon: { fontSize: 16, color: '#1FA971', marginRight: 12 },
  toggleLabel: { flex: 1, fontSize: 16, fontWeight: '700', color: '#111' },
  toggle: { width: 44, height: 26, borderRadius: 13, backgroundColor: '#ddd', justifyContent: 'center', paddingHorizontal: 3 },
  knob: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#fff' },
  nextBtn: { backgroundColor: '#111', borderRadius: 26, paddingVertical: 18, alignItems: 'center', marginTop: 24 },
  nextText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default ListSpotStep2Screen;
