import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const groups = [
  { title: 'BOOKING ISSUES', items: ['How do I cancel a booking?', 'What if the spot is occupied?', 'Can I extend my booking?'] },
  { title: 'PAYMENT & INVOICES', items: ['How are payments processed?', 'Where can I find my invoices?'] },
  { title: 'ACCOUNT & VEHICLES', items: ['How do I add a vehicle?', 'What if I need to report an issue?'] },
];

import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const HelpSupportScreen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/help-support.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.header}>Help & Support</Text>

        <View style={styles.search}>
          <Text style={styles.searchText}>Search for topics...</Text>
        </View>

        <View style={styles.quick}>
          <View style={styles.quickCard}><Text style={styles.quickLabel} onPress={() => navigation.navigate('InAppChat')}>Chat</Text></View>
          <View style={styles.quickCard}><Text style={styles.quickLabel} onPress={() => navigation.navigate('NoInternet')}>Call</Text></View>
          <View style={styles.quickCard}><Text style={styles.quickLabel} onPress={() => navigation.navigate('LocationDenied')}>Email</Text></View>
        </View>

        {groups.map((g, i) => (
          <View key={i}>
            <Text style={styles.groupTitle}>{g.title}</Text>
            <View style={styles.groupCard}>
              {g.items.map((item, j) => (
                <View key={j} style={styles.row}>
                  <Text style={styles.rowText}>{item}</Text>
                  <Text style={styles.chevron}>›</Text>
                </View>
              ))}
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.chatBtn} onPress={() => navigation.navigate('InAppChat')}>
          <Text style={styles.chatText}>Chat with Support</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.reportBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.reportText}>Report Issue</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  body: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 40 },
  header: { fontSize: 28, fontWeight: '800', color: '#111', marginTop: 16 },
  search: { backgroundColor: '#fff', borderRadius: 14, paddingVertical: 16, paddingHorizontal: 16, marginTop: 20 },
  searchText: { fontSize: 15, color: '#aaa' },
  quick: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  quickCard: { flex: 1, backgroundColor: '#fff', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginHorizontal: 4 },
  quickLabel: { fontSize: 14, fontWeight: '600', color: '#111' },
  groupTitle: { fontSize: 12, fontWeight: '700', color: '#aaa', letterSpacing: 1, marginTop: 24, marginBottom: 10 },
  groupCard: { backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  rowText: { fontSize: 15, color: '#111' },
  chevron: { fontSize: 20, color: '#bbb' },
  chatBtn: { backgroundColor: '#1FA971', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginTop: 28 },
  chatText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  reportBtn: { borderWidth: 1, borderColor: '#ddd', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginTop: 14 },
  reportText: { color: '#111', fontSize: 16, fontWeight: '700' },
});

export default HelpSupportScreen;
