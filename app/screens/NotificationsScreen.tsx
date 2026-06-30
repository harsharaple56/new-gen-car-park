import React, { useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNotificationStore } from '../../src/store/notificationStore';

const NotificationsScreen: React.FC = () => {
  const { items, load, markRead } = useNotificationStore();
  useEffect(() => {
    load();
  }, [load]);
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/notifications.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.header}>Notifications</Text>

        {items.map((n, i) => (
          <TouchableOpacity
            key={i}
            onPress={() => markRead(n.id)}
            style={[styles.card, n.accent && styles.accentCard, n.read && styles.readCard]}
          >
            <View style={styles.iconCircle}><Text style={styles.icon}>{n.accent ? '✓' : '🕐'}</Text></View>
            <View style={styles.info}>
              <Text style={styles.title}>{n.title}</Text>
              <Text style={styles.desc}>{n.desc}</Text>
            </View>
            <Text style={styles.time}>{n.time}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  body: { paddingHorizontal: 20, paddingTop: 16 },
  header: { fontSize: 30, fontWeight: '800', color: '#111', marginBottom: 20 },
  card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 14, padding: 16, marginBottom: 14, alignItems: 'center' },
  accentCard: { borderLeftWidth: 4, borderLeftColor: '#1FA971' },
  readCard: { opacity: 0.6 },
  iconCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#eee', alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 16 },
  info: { flex: 1, marginLeft: 14 },
  title: { fontSize: 16, fontWeight: '700', color: '#111' },
  desc: { fontSize: 14, color: '#888', marginTop: 4 },
  time: { fontSize: 12, color: '#aaa', alignSelf: 'flex-start' },
});

export default NotificationsScreen;
