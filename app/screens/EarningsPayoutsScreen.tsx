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

const bars = ['J', 'F', 'M', 'A', 'M', 'J'];
const heights = [40, 60, 30, 80, 45, 70];

const transactions = [
  { ref: '#PK-9821 · Rahul S.', date: 'Today', amount: '₹120' },
  { ref: '#PK-9814 · Anita K.', date: 'Yesterday', amount: '₹180' },
  { ref: '#PK-9782 · Vikram R.', date: '12 Jun', amount: '₹80' },
  { ref: '#PK-9755 · Suman L.', date: '11 Jun', amount: '₹150' },
];

const EarningsPayoutsScreen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/earnings-payouts.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.header}>Earnings</Text>

        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <Text style={styles.balanceValue}>₹1,240</Text>
          <TouchableOpacity style={styles.withdrawBtn}>
            <Text style={styles.withdrawText}>Withdraw</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.section}>Monthly Activity</Text>
        <View style={styles.chart}>
          {bars.map((b, i) => (
            <View key={i} style={styles.barCol}>
              <View style={[styles.bar, { height: heights[i] }]} />
              <Text style={styles.barLabel}>{b}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.section}>Recent Transactions</Text>
        <View style={styles.txCard}>
          {transactions.map((t, i) => (
            <View key={i} style={styles.txRow}>
              <View>
                <Text style={styles.txRef}>{t.ref}</Text>
                <Text style={styles.txDate}>{t.date}</Text>
              </View>
              <View style={styles.txRight}>
                <Text style={styles.txAmount}>{t.amount}</Text>
                <Text style={styles.txPaid}>PAID</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.tabBar}>
        <View style={styles.tabActive}>
          <Text style={styles.tabActiveText}>Dashboard</Text>
        </View>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('OwnerDashboard')}>⌂</Text>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('BookingRequests')}>📅</Text>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('ManageSpots')}>⚡</Text>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('OwnerProfile')}>○</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  body: { paddingHorizontal: 20, paddingTop: 16 },
  header: { fontSize: 30, fontWeight: '800', color: '#111' },
  balanceCard: { backgroundColor: '#fff', borderRadius: 18, padding: 24, marginTop: 24 },
  balanceLabel: { fontSize: 14, color: '#888' },
  balanceValue: { fontSize: 36, fontWeight: '800', color: '#111', marginTop: 6 },
  withdrawBtn: { backgroundColor: '#1FA971', borderRadius: 26, paddingVertical: 16, alignItems: 'center', marginTop: 16 },
  withdrawText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  section: { fontSize: 18, fontWeight: '700', color: '#111', marginTop: 28 },
  chart: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 110, marginTop: 16, paddingHorizontal: 10 },
  barCol: { alignItems: 'center' },
  bar: { width: 18, backgroundColor: '#1FA971', borderRadius: 4 },
  barLabel: { fontSize: 12, color: '#888', marginTop: 8 },
  txCard: { backgroundColor: '#fff', borderRadius: 16, marginTop: 16, paddingHorizontal: 16 },
  txRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  txRef: { fontSize: 15, fontWeight: '700', color: '#111' },
  txDate: { fontSize: 13, color: '#999', marginTop: 2 },
  txRight: { alignItems: 'flex-end' },
  txAmount: { fontSize: 15, fontWeight: '700', color: '#111' },
  txPaid: { fontSize: 11, fontWeight: '700', color: '#1FA971', marginTop: 2 },
  tabBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', backgroundColor: '#fff', borderRadius: 30, marginHorizontal: 20, paddingVertical: 12, marginBottom: 24 },
  tabItem: { fontSize: 16, color: '#777' },
  tabActive: { backgroundColor: '#111', borderRadius: 18, paddingVertical: 8, paddingHorizontal: 18 },
  tabActiveText: { color: '#fff', fontWeight: '600' },
});

export default EarningsPayoutsScreen;
