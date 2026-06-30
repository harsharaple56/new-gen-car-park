import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const SettingsScreen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/settings.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.header}>Settings</Text>

        <Text style={styles.section}>NOTIFICATIONS</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Push Notifications</Text>
            <View style={[styles.toggle, styles.toggleOn]}><View style={styles.knob} /></View>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Email Notifications</Text>
            <View style={[styles.toggle, styles.toggleOn]}><View style={styles.knob} /></View>
          </View>
          <View style={styles.rowLast}>
            <Text style={styles.rowLabel}>SMS Alerts</Text>
            <View style={[styles.toggle, styles.toggleOff]}><View style={styles.knob} /></View>
          </View>
        </View>

        <Text style={styles.section}>PREFERENCES</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>App Language</Text>
            <Text style={styles.value}>English ›</Text>
          </View>
          <View style={styles.rowLast}>
            <Text style={styles.rowLabel}>Dark Mode</Text>
            <View style={[styles.toggle, styles.toggleOff]}><View style={styles.knob} /></View>
          </View>
        </View>

        <Text style={styles.section}>ACCOUNT</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Privacy Policy</Text>
            <Text style={styles.chevron}>›</Text>
          </View>
          <View style={styles.rowLast}>
            <Text style={styles.rowLabel}>Terms of Service</Text>
            <Text style={styles.chevron}>›</Text>
          </View>
        </View>

        <View style={styles.deleteCard}>
          <Text style={styles.delete} onPress={() => navigation.navigate('SessionExpired')}>⚠ Delete Account</Text>
        </View>
      </ScrollView>

      <View style={styles.tabBar}>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('HomeMap')}>⌂</Text>
        <Text style={styles.tabItem} onPress={() => navigation.navigate('SearchFilter')}>🔍</Text>
        <View style={styles.tabActive}><Text style={styles.tabActiveText}>👤</Text></View>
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
  section: { fontSize: 12, fontWeight: '700', color: '#aaa', letterSpacing: 1, marginTop: 24, marginBottom: 10 },
  card: { backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  rowLast: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 18 },
  rowLabel: { fontSize: 16, color: '#111' },
  value: { fontSize: 15, color: '#999' },
  chevron: { fontSize: 20, color: '#bbb' },
  toggle: { width: 44, height: 26, borderRadius: 13, justifyContent: 'center', paddingHorizontal: 3 },
  toggleOn: { backgroundColor: '#1FA971', alignItems: 'flex-end' },
  toggleOff: { backgroundColor: '#ddd', alignItems: 'flex-start' },
  knob: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#fff' },
  deleteCard: { backgroundColor: '#fff', borderRadius: 14, paddingVertical: 18, paddingHorizontal: 16, marginTop: 24 },
  delete: { fontSize: 16, fontWeight: '700', color: '#E23B3B' },
  tabBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', borderRadius: 30, marginHorizontal: 100, paddingVertical: 12, marginBottom: 24 },
  tabItem: { fontSize: 16, color: '#777', marginHorizontal: 16 },
  tabActive: { backgroundColor: '#D6EBDF', borderRadius: 18, paddingVertical: 8, paddingHorizontal: 14, marginHorizontal: 16 },
  tabActiveText: { color: '#1FA971' },
});

export default SettingsScreen;
