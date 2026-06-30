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

const ListSpotStep5Screen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/list-spot-step5.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.topBar}>
        <View style={styles.backBtn} />
        <Text style={styles.headerTitle}>Review & Publish</Text>
        <Text style={styles.step}>5/5</Text>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.sectionLabel}>HOW DRIVERS SEE IT</Text>
        <View style={styles.previewCard}>
          <View style={styles.previewImg} />
          <View style={styles.previewInfo}>
            <View style={styles.previewRow}>
              <Text style={styles.spotName}>Grand Plaza Parking</Text>
              <Text style={styles.rate}>₹40/hr</Text>
            </View>
            <View style={styles.previewRow}>
              <View style={styles.evBadge}><Text style={styles.evText}>EV CHARGING</Text></View>
              <Text style={styles.address}>123 Mall Road, Sector 4</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionLabel}>LOCATION DETAILS</Text>
        <View style={styles.detailCard}>
          <View style={styles.detailRow}><Text style={styles.dLabel}>Address</Text><Text style={styles.dVal}>Grand Plaza, Sector 4</Text></View>
          <View style={styles.detailRow}><Text style={styles.dLabel}>Floor/Spot</Text><Text style={styles.dVal}>Basement 2, B-104</Text></View>
          <View style={styles.detailRow}><Text style={styles.dLabel}>Type</Text><Text style={styles.dVal}>Covered</Text></View>
        </View>

        <Text style={styles.sectionLabel}>PRICING & AMENITIES</Text>
        <View style={styles.detailCard}>
          <View style={styles.detailRow}><Text style={styles.dLabel}>Hourly Rate</Text><Text style={styles.dVal}>₹40</Text></View>
          <View style={styles.detailRow}><Text style={styles.dLabel}>Daily Rate</Text><Text style={styles.dVal}>₹240</Text></View>
          <View style={styles.detailRow}><Text style={styles.dLabel}>EV Charger</Text><Text style={styles.dVal}>Supported</Text></View>
        </View>

        <TouchableOpacity style={styles.publishBtn} onPress={() => navigation.reset({ index: 0, routes: [{ name: 'ManageSpots' }] })}>
          <Text style={styles.publishText}>Publish Spot</Text>
        </TouchableOpacity>
        <Text style={styles.draft}>Save as Draft</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  topBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginTop: 12 },
  backBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#fff' },
  headerTitle: { flex: 1, fontSize: 24, fontWeight: '800', color: '#111', marginLeft: 12 },
  step: { fontSize: 14, color: '#999' },
  body: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 30 },
  sectionLabel: { fontSize: 12, fontWeight: '700', color: '#aaa', letterSpacing: 1, marginTop: 24, marginBottom: 10 },
  previewCard: { backgroundColor: '#fff', borderRadius: 16, padding: 12 },
  previewImg: { height: 150, borderRadius: 12, backgroundColor: '#ccc' },
  previewInfo: { padding: 8 },
  previewRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  spotName: { fontSize: 18, fontWeight: '700', color: '#111' },
  rate: { fontSize: 18, fontWeight: '700', color: '#1FA971' },
  evBadge: { backgroundColor: '#D6EBDF', borderRadius: 6, paddingVertical: 2, paddingHorizontal: 8 },
  evText: { fontSize: 11, fontWeight: '700', color: '#1FA971' },
  address: { fontSize: 13, color: '#888' },
  detailCard: { backgroundColor: '#fff', borderRadius: 16, paddingHorizontal: 16 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  dLabel: { fontSize: 15, color: '#888' },
  dVal: { fontSize: 15, fontWeight: '700', color: '#111' },
  publishBtn: { backgroundColor: '#111', borderRadius: 26, paddingVertical: 18, alignItems: 'center', marginTop: 28 },
  publishText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  draft: { fontSize: 15, color: '#777', textAlign: 'center', marginTop: 20 },
});

export default ListSpotStep5Screen;
