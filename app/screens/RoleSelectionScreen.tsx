import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';
import { useAuthStore } from '../../src/store/authStore';

const RoleSelectionScreen: React.FC = () => {
  const navigation = useAppNavigation();
  const setRole = useAuthStore((s) => s.setRole);
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/role-selection.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>How will you use ParkOS?</Text>

        <TouchableOpacity style={[styles.card, styles.cardActive]} onPress={() => setRole('driver')}>
          <View style={styles.cardHeader}>
            <Text style={styles.icon}>📍</Text>
            <View style={styles.check}><Text style={styles.checkText}>✓</Text></View>
          </View>
          <Text style={styles.cardTitle}>Find Parking & EV</Text>
          <Text style={styles.cardSub}>Book spots and chargers near you</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => setRole('owner')}>
          <Text style={styles.icon}>🏢</Text>
          <Text style={styles.cardTitle}>List My Space</Text>
          <Text style={styles.cardSub}>Earn from your driveway or garage</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.continueBtn} onPress={() => navigation.navigate('OtpVerification')}>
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
  body: { flex: 1, paddingHorizontal: 20 },
  title: { fontSize: 26, fontWeight: '800', color: '#111', marginTop: 24, marginBottom: 24 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 20, marginBottom: 16 },
  cardActive: { borderWidth: 2, borderColor: '#1FA971' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  icon: { fontSize: 28 },
  check: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#1FA971', alignItems: 'center', justifyContent: 'center' },
  checkText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  cardTitle: { fontSize: 20, fontWeight: '700', color: '#111', marginTop: 16 },
  cardSub: { fontSize: 14, color: '#888', marginTop: 6 },
  continueBtn: { backgroundColor: '#111', borderRadius: 26, paddingVertical: 18, alignItems: 'center', marginHorizontal: 20, marginBottom: 30 },
  continueText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default RoleSelectionScreen;
