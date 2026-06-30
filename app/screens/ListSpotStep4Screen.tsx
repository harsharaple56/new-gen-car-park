import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const ListSpotStep4Screen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/list-spot-step4.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.topBar}>
        <Text style={styles.back}>←</Text>
        <View style={styles.stepBadge}><Text style={styles.stepText}>4 of 5</Text></View>
        <View style={styles.spacer} />
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>Pricing & Availability</Text>

        <View style={styles.rateRow}>
          <View style={styles.rateCol}>
            <Text style={styles.label}>Rate (₹/hr)</Text>
            <View style={styles.input}><Text style={styles.inputText}>40</Text></View>
          </View>
          <View style={styles.rateCol}>
            <Text style={styles.label}>Rate (₹/day)</Text>
            <View style={styles.input}><Text style={styles.placeholder}>300</Text></View>
          </View>
        </View>

        <Text style={styles.label}>Available Days</Text>
        <View style={styles.daysRow}>
          {days.map((d, i) => (
            <View key={i} style={[styles.day, i < 5 && styles.dayActive]}>
              <Text style={[styles.dayText, i < 5 && styles.dayTextActive]}>{d}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.label}>Operating Hours</Text>
        <View style={styles.hoursRow}>
          <View style={styles.hourInput}><Text style={styles.inputText}>From 09:00 AM</Text></View>
          <Text style={styles.to}>to</Text>
          <View style={styles.hourInput}><Text style={styles.inputText}>To 09:00 PM</Text></View>
        </View>

        <View style={styles.toggleCard}>
          <Text style={styles.toggleLabel}>Instant Book</Text>
          <View style={styles.toggle}><View style={styles.knob} /></View>
        </View>

        <TouchableOpacity style={styles.nextBtn} onPress={() => navigation.navigate('ListSpotStep5')}>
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
  rateRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  rateCol: { width: '48%' },
  label: { fontSize: 14, fontWeight: '600', color: '#111', marginTop: 22, marginBottom: 10 },
  input: { backgroundColor: '#fff', borderRadius: 12, paddingVertical: 16, paddingHorizontal: 16 },
  inputText: { fontSize: 15, color: '#111' },
  placeholder: { fontSize: 15, color: '#aaa' },
  daysRow: { flexDirection: 'row', justifyContent: 'space-between' },
  day: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  dayActive: { backgroundColor: '#1FA971' },
  dayText: { fontSize: 14, color: '#111' },
  dayTextActive: { color: '#fff', fontWeight: '700' },
  hoursRow: { flexDirection: 'row', alignItems: 'center' },
  hourInput: { flex: 1, backgroundColor: '#fff', borderRadius: 12, paddingVertical: 16, paddingHorizontal: 14 },
  to: { fontSize: 14, color: '#888', marginHorizontal: 12 },
  toggleCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 18, marginTop: 24 },
  toggleLabel: { flex: 1, fontSize: 16, fontWeight: '700', color: '#111' },
  toggle: { width: 44, height: 26, borderRadius: 13, backgroundColor: '#1FA971', justifyContent: 'center', alignItems: 'flex-end', paddingHorizontal: 3 },
  knob: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#fff' },
  nextBtn: { backgroundColor: '#111', borderRadius: 26, paddingVertical: 18, alignItems: 'center', marginTop: 24 },
  nextText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default ListSpotStep4Screen;
