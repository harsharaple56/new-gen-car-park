import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const SplashScreenScreen: React.FC = () => {
  const navigation = useAppNavigation();
  React.useEffect(() => {
    const t = setTimeout(() => {
      navigation.reset({ index: 0, routes: [{ name: 'RoleSelection' }] });
    }, 1500);
    return () => clearTimeout(t);
  }, [navigation]);
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/splash-screen.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.center}>
        <View style={styles.logoCircle}>
          <Text style={styles.bolt}>⚡</Text>
        </View>
        <Text style={styles.title}>ParkOS</Text>
        <Text style={styles.tagline}>Smart Parking & EV Charging</Text>
      </View>

      <View style={styles.bar} />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logoCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#111', alignItems: 'center', justifyContent: 'center' },
  bolt: { fontSize: 32, color: '#fff' },
  title: { fontSize: 36, fontWeight: '800', color: '#111', marginTop: 20 },
  tagline: { fontSize: 15, color: '#888', marginTop: 12 },
  bar: { width: 90, height: 4, borderRadius: 2, backgroundColor: '#1FA971', alignSelf: 'center', marginBottom: 40 },
});

export default SplashScreenScreen;
