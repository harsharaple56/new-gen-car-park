import React, { useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';
import { useUserStore } from '../../src/store/userStore';
import { mockUser } from '../../src/data/mock';

const menuItems = [
  { icon: '🚗', label: 'My Vehicles' },
  { icon: '💳', label: 'Payment Methods' },
  { icon: '♡', label: 'Saved Spots' },
  { icon: '?', label: 'Help & Support' },
];

const DriverProfileScreen: React.FC = () => {
  const navigation = useAppNavigation();
  const { profile, load } = useUserStore();
  useEffect(() => {
    load();
  }, [load]);
  const user = profile ?? mockUser;
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/driver-profile.png')}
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
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.phone}>{user.phone}</Text>
          </View>
          <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate('Settings')}>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.stats}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>24</Text>
            <Text style={styles.statLabel}>Bookings</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>48</Text>
            <Text style={styles.statLabel}>Hrs Saved</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>12kg</Text>
            <Text style={styles.statLabel}>CO₂ Saved</Text>
          </View>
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

        <Text style={styles.logout} onPress={() => navigation.reset({ index: 0, routes: [{ name: 'RoleSelection' }] })}>Log Out</Text>
      </ScrollView>

      <View style={styles.tabBar}>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('HomeMap')}>⌂</Text>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('MyBookings')}>📅</Text>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('Notifications')}>♡</Text>
        <View style={styles.tabActive}>
          <Text style={styles.tabActiveText}>Profile</Text>
        </View>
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
  editBtn: { backgroundColor: '#eee', borderRadius: 10, paddingVertical: 8, paddingHorizontal: 16 },
  editText: { fontSize: 14, fontWeight: '600', color: '#111' },
  stats: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 24 },
  statCard: { flex: 1, backgroundColor: '#fff', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginHorizontal: 4 },
  statValue: { fontSize: 20, fontWeight: '800', color: '#1FA971' },
  statLabel: { fontSize: 13, color: '#888', marginTop: 4 },
  menu: { marginTop: 24 },
  menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, paddingVertical: 18, paddingHorizontal: 16, marginBottom: 12 },
  menuIcon: { fontSize: 16, width: 28 },
  menuLabel: { flex: 1, fontSize: 16, color: '#111' },
  chevron: { fontSize: 20, color: '#bbb' },
  logout: { fontSize: 16, fontWeight: '700', color: '#E23B3B', textAlign: 'center', marginTop: 24 },
  tabBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', backgroundColor: '#fff', borderRadius: 30, marginHorizontal: 40, paddingVertical: 12, marginBottom: 24 },
  tabItem: { fontSize: 16, color: '#777' },
  tabActive: { backgroundColor: '#111', borderRadius: 18, paddingVertical: 8, paddingHorizontal: 18 },
  tabActiveText: { color: '#fff', fontWeight: '600' },
});

export default DriverProfileScreen;
