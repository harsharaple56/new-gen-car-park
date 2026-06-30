import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const SessionExpiredScreen: React.FC = () => {
  const navigation = useAppNavigation();

  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/session-expired.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.center}>
        <View style={styles.iconCircle}>
          <Text style={styles.icon}>🔒</Text>
        </View>
        <Text style={styles.title}>Session Expired</Text>
        <Text style={styles.subtitle}>Your session timed out for security.</Text>
      </View>

      <TouchableOpacity
        style={styles.signInBtn}
        onPress={() => navigation.reset({ index: 0, routes: [{ name: 'RoleSelection' }] })}
      >
        <Text style={styles.signInText}>Sign In Again</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  iconCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 30 },
  title: { fontSize: 24, fontWeight: '700', color: '#111', marginTop: 24 },
  subtitle: { fontSize: 15, color: '#888', marginTop: 10 },
  signInBtn: { backgroundColor: '#111', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginHorizontal: 20, marginBottom: 30 },
  signInText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default SessionExpiredScreen;
