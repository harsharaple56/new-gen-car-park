import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from 'react-native';

const menuItems = [
  { icon: '▭', label: 'Bank/UPI Details' },
  { icon: '📄', label: 'Tax Documents' },
  { icon: '⚡', label: 'Spot Performance' },
  { icon: '?', label: 'Help & Support' },
];

import { TouchableOpacity } from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const OwnerProfileScreen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/owner-profile.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.header}>Profile</Text>

        <View style={styles.profileRow}>
          <View style={styles.avatar} />
          <View style={styles.profileInfo}>
            <Text style={styles.name}>Raj Sharma</Text>
            <Text style={styles.phone}>+91 98765 43210</Text>
          </View>
          <View style={styles.editBtn}><Text style={styles.edit}>✎</Text></View>
        </View>

        <View style={styles.stats}>
          <View style={styles.statCard}><Text style={styles.statValue}>4.8</Text><Text style={styles.statGreen}>Rating</Text></View>
          <View style={styles.statCard}><Text style={styles.statValue}>3</Text><Text style={styles.statLabel}>Spots</Text></View>
          <View style={styles.statCard}><Text style={styles.statValue}>154</Text><Text style={styles.statLabel}>Bookings</Text></View>
        </View>

        <View style={styles.menu}>
          {menuItems.map((m, i) => (
            <TouchableOpacity key={i} style={styles.menuItem} onPress={() => navigation.navigate('HelpSupport')}>
              <Text style={styles.menuIcon}>{m.icon}</Text>
              <Text style={styles.menuLabel}>{m.label}</Text>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.logoutCard}>
          <Text style={styles.logout} onPress={() => navigation.reset({ index: 0, routes: [{ name: 'RoleSelection' }] })}>⤴ Logout</Text>
        </View>
      </ScrollView>

      <View style={styles.tabBar}>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('OwnerDashboard')}>⌂</Text>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('BookingRequests')}>📅</Text>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('ManageSpots')}>⚡</Text>
        <View style={styles.tabActive}><Text style={styles.tabActiveText}>Profile</Text></View>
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
  profileRow: { flexDirection: 'row', alignItems: 'center', marginTop: 24 },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#ccc' },
  profileInfo: { flex: 1, marginLeft: 14 },
  name: { fontSize: 20, fontWeight: '700', color: '#111' },
  phone: { fontSize: 14, color: '#888', marginTop: 4 },
  editBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  edit: { fontSize: 16, color: '#888' },
  stats: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 24 },
  statCard: { flex: 1, backgroundColor: '#fff', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginHorizontal: 4 },
  statValue: { fontSize: 22, fontWeight: '800', color: '#111' },
  statGreen: { fontSize: 13, color: '#1FA971', fontWeight: '600', marginTop: 4 },
  statLabel: { fontSize: 13, color: '#888', marginTop: 4 },
  menu: { backgroundColor: '#fff', borderRadius: 14, marginTop: 24, paddingHorizontal: 16 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  menuIcon: { fontSize: 16, width: 28 },
  menuLabel: { flex: 1, fontSize: 16, color: '#111' },
  chevron: { fontSize: 20, color: '#bbb' },
  logoutCard: { backgroundColor: '#fff', borderRadius: 14, paddingVertical: 18, paddingHorizontal: 16, marginTop: 20 },
  logout: { fontSize: 16, fontWeight: '700', color: '#E23B3B' },
  tabBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', backgroundColor: '#fff', borderRadius: 30, marginHorizontal: 40, paddingVertical: 12, marginBottom: 24 },
  tabItem: { fontSize: 16, color: '#777' },
  tabActive: { backgroundColor: '#111', borderRadius: 18, paddingVertical: 8, paddingHorizontal: 18 },
  tabActiveText: { color: '#fff', fontWeight: '600' },
});

export default OwnerProfileScreen;
