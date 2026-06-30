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

const SpotEditScreen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/spot-edit.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}><Text style={styles.back}>‹</Text></TouchableOpacity>
        <Text style={styles.header}>Edit Spot</Text>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.section}>BASIC INFO</Text>
        <View style={styles.card}>
          <Text style={styles.label}>LOCATION</Text>
          <Text style={styles.value}>Grand Plaza, basement 2, B-104</Text>
          <Text style={styles.label}>SPOT TYPE</Text>
          <View style={styles.typeRow}>
            <View style={[styles.typeBtn, styles.typeActive]}><Text style={styles.typeActiveText}>Covered</Text></View>
            <View style={styles.typeBtn}><Text style={styles.typeText}>Open</Text></View>
          </View>
        </View>

        <Text style={styles.section}>PHOTOS (4/6)</Text>
        <View style={styles.photoRow}>
          <View style={styles.photo} />
          <View style={styles.photo} />
          <View style={styles.photo} />
        </View>
        <View style={styles.photoRow}>
          <View style={styles.photo} />
          <View style={styles.addBox}><Text style={styles.plus}>＋</Text></View>
          <View style={styles.addBox}><Text style={styles.plus}>＋</Text></View>
        </View>

        <Text style={styles.section}>PRICING</Text>
        <View style={styles.priceRow}>
          <View style={styles.priceCard}><Text style={styles.priceLabel}>HOURLY</Text><Text style={styles.priceVal}>₹40</Text></View>
          <View style={styles.priceCard}><Text style={styles.priceLabel}>DAILY</Text><Text style={styles.priceVal}>₹240</Text></View>
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={() => navigation.goBack()}><Text style={styles.saveText}>Save Changes</Text></TouchableOpacity>
        <Text style={styles.delete} onPress={() => navigation.navigate('ManageSpots')}>Delete Spot</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginTop: 12 },
  backBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  back: { fontSize: 22, color: '#111' },
  header: { fontSize: 26, fontWeight: '800', color: '#111', marginLeft: 16 },
  body: { paddingHorizontal: 20, paddingTop: 16 },
  section: { fontSize: 12, fontWeight: '700', color: '#aaa', letterSpacing: 1, marginTop: 24, marginBottom: 10 },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 16 },
  label: { fontSize: 11, color: '#aaa', letterSpacing: 1, marginTop: 8 },
  value: { fontSize: 17, color: '#111', marginTop: 6 },
  typeRow: { flexDirection: 'row', marginTop: 10 },
  typeBtn: { borderRadius: 10, paddingVertical: 12, paddingHorizontal: 24, marginRight: 12 },
  typeActive: { backgroundColor: '#1FA971' },
  typeActiveText: { color: '#fff', fontWeight: '700' },
  typeText: { color: '#111', fontWeight: '700' },
  photoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  photo: { width: '31%', height: 80, borderRadius: 10, backgroundColor: '#ccc' },
  addBox: { width: '31%', height: 80, borderRadius: 10, borderWidth: 1, borderColor: '#ccc', borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center' },
  plus: { fontSize: 24, color: '#999' },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between' },
  priceCard: { width: '48%', backgroundColor: '#fff', borderRadius: 12, padding: 16 },
  priceLabel: { fontSize: 11, color: '#aaa', letterSpacing: 1 },
  priceVal: { fontSize: 18, fontWeight: '700', color: '#111', marginTop: 6 },
  saveBtn: { backgroundColor: '#111', borderRadius: 26, paddingVertical: 18, alignItems: 'center', marginTop: 30 },
  saveText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  delete: { fontSize: 16, fontWeight: '700', color: '#E23B3B', textAlign: 'center', marginTop: 20 },
});

export default SpotEditScreen;
