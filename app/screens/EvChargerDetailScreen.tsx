import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';
import { mockChargers } from '../../src/data/mock';

const charger = mockChargers[0];
const connectors = charger.connectorTypes;
const powers = ['22kW', '50kW', '150kW'];

const EvChargerDetailScreen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/ev-charger-detail.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.headerRow}>
        <Text style={styles.back} onPress={() => navigation.goBack()}>←</Text>
        <Text style={styles.headerTitle}>EV Charger</Text>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.hero} />

        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Connector Types</Text>
          <Text style={styles.badge}>3/4</Text>
        </View>
        <View style={styles.chips}>
          {connectors.map((c, i) => (
            <View key={i} style={[styles.chip, i === 0 && styles.chipActive]}>
              <Text style={[styles.chipText, i === 0 && styles.chipTextActive]}>{c}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Charging Power</Text>
        <View style={styles.chips}>
          {powers.map((p, i) => (
            <View key={i} style={styles.chip}>
              <Text style={styles.chipText}>{p}</Text>
            </View>
          ))}
        </View>

        <View style={styles.costCard}>
          <View style={styles.costHeader}>
            <Text style={styles.costTitle}>Est. Cost & Time</Text>
            <Text style={styles.rate}>₹{charger.ratePerKwh}/kWh</Text>
          </View>
          <Text style={styles.battLabel}>Current battery %</Text>
          <View style={styles.sliderRow}>
            <View style={styles.track}><View style={styles.knob} /></View>
            <Text style={styles.battValue}>40%</Text>
          </View>
          <View style={styles.costFooter}>
            <View>
              <Text style={styles.costLabel}>Est. Time</Text>
              <Text style={styles.costVal}>45 min</Text>
            </View>
            <View>
              <Text style={styles.costLabel}>Total Cost</Text>
              <Text style={styles.costGreen}>₹156.00</Text>
            </View>
            <Text style={styles.noQueue}>No queue</Text>
          </View>
        </View>

        <View style={styles.hostCard}>
          <View style={styles.hostAvatar} />
          <View>
            <Text style={styles.hostName}>Hosted by Grand Plaza</Text>
            <Text style={styles.hostSub}>Verified Business</Text>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.startBtn} onPress={() => navigation.navigate('BookingStep1')}>
        <Text style={styles.startText}>Start Charging</Text>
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
  back: { fontSize: 24, color: '#111' },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#111', marginLeft: 16 },
  body: { paddingHorizontal: 20, paddingTop: 16 },
  hero: { height: 180, borderRadius: 16, backgroundColor: '#ccc' },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#111', marginTop: 20 },
  badge: { fontSize: 13, color: '#1FA971', fontWeight: '600', marginTop: 20 },
  chips: { flexDirection: 'row', marginTop: 12 },
  chip: { borderWidth: 1, borderColor: '#ddd', borderRadius: 22, paddingVertical: 12, paddingHorizontal: 18, marginRight: 12, backgroundColor: '#fff' },
  chipActive: { backgroundColor: '#1FA971', borderColor: '#1FA971' },
  chipText: { fontSize: 14, color: '#444' },
  chipTextActive: { color: '#fff', fontWeight: '700' },
  costCard: { backgroundColor: '#fff', borderRadius: 16, padding: 20, marginTop: 24 },
  costHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  costTitle: { fontSize: 16, fontWeight: '700', color: '#111' },
  rate: { fontSize: 16, fontWeight: '700', color: '#1FA971' },
  battLabel: { fontSize: 14, color: '#888', marginTop: 16 },
  sliderRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  track: { flex: 1, height: 4, backgroundColor: '#eee', borderRadius: 2, justifyContent: 'center' },
  knob: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#1FA971', marginLeft: '40%' },
  battValue: { fontSize: 28, fontWeight: '800', color: '#111', marginLeft: 16 },
  costFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
  costLabel: { fontSize: 13, color: '#999' },
  costVal: { fontSize: 16, fontWeight: '700', color: '#111', marginTop: 2 },
  costGreen: { fontSize: 16, fontWeight: '700', color: '#1FA971', marginTop: 2 },
  noQueue: { fontSize: 13, fontWeight: '600', color: '#1FA971' },
  hostCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 14, marginTop: 16 },
  hostAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#ccc', marginRight: 12 },
  hostName: { fontSize: 15, fontWeight: '700', color: '#111' },
  hostSub: { fontSize: 13, color: '#999', marginTop: 2 },
  startBtn: { backgroundColor: '#1FA971', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginHorizontal: 20, marginBottom: 30 },
  startText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default EvChargerDetailScreen;
