import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const dates = [
  { day: 'today', num: '16' },
  { day: 'tue', num: '17' },
  { day: 'wed', num: '18' },
  { day: 'thu', num: '19' },
  { day: 'fri', num: '20' },
  { day: 'sat', num: '21' },
];

const durations = ['1 hr', '2 hrs', '3 hrs', '4 hrs', '6 hrs', 'Full Day'];

import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const BookingStep1Screen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/booking-step1.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} />
        <View style={styles.headerCenter}>
          <Text style={styles.title}>Date and time</Text>
          <Text style={styles.step}>Step 1 of 3</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.label}>Select date</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {dates.map((d, i) => (
            <View key={i} style={[styles.dateCard, i === 0 && styles.dateActive]}>
              <Text style={[styles.dateDay, i === 0 && styles.activeText]}>{d.day}</Text>
              <Text style={[styles.dateNum, i === 0 && styles.activeText]}>{d.num}</Text>
            </View>
          ))}
        </ScrollView>

        <Text style={styles.label}>Duration</Text>
        <View style={styles.grid}>
          {durations.map((d, i) => (
            <View key={i} style={[styles.durCard, i === 1 && styles.durActive]}>
              <Text style={[styles.durText, i === 1 && styles.activeText]}>{d}</Text>
            </View>
          ))}
        </View>

        <View style={styles.estimate}>
          <Text style={styles.estTitle}>Pricing estimate</Text>
          <Text style={styles.estValue}>2 hrs × ₹40 = ₹80</Text>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.continueBtn} onPress={() => navigation.navigate('BookingStep2')}>
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginTop: 12 },
  backBtn: { width: 24, height: 24 },
  headerCenter: { flex: 1, alignItems: 'center' },
  title: { fontSize: 18, fontWeight: '700', color: '#111' },
  step: { fontSize: 13, color: '#999', marginTop: 2 },
  body: { paddingHorizontal: 20, paddingTop: 30 },
  label: { fontSize: 16, fontWeight: '700', color: '#111', marginTop: 20, marginBottom: 12 },
  dateCard: { backgroundColor: '#fff', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 16, marginRight: 10, alignItems: 'center' },
  dateActive: { backgroundColor: '#111' },
  dateDay: { fontSize: 11, color: '#999' },
  dateNum: { fontSize: 18, fontWeight: '700', color: '#111', marginTop: 4 },
  activeText: { color: '#fff' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  durCard: { width: '48%', backgroundColor: '#fff', borderRadius: 12, paddingVertical: 18, alignItems: 'center', marginBottom: 14 },
  durActive: { backgroundColor: '#111' },
  durText: { fontSize: 15, color: '#111' },
  estimate: { borderWidth: 1, borderColor: '#1FA971', borderRadius: 12, padding: 16, marginTop: 8 },
  estTitle: { fontSize: 14, color: '#1FA971', fontWeight: '600' },
  estValue: { fontSize: 15, fontWeight: '700', color: '#111', marginTop: 4 },
  continueBtn: { backgroundColor: '#111', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginHorizontal: 20, marginBottom: 30 },
  continueText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default BookingStep1Screen;
