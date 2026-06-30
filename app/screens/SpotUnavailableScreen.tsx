import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const SpotUnavailableScreen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/spot-unavailable.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.backdrop} />

      <View style={styles.sheet}>
        <View style={styles.iconCircle}>
          <Text style={styles.icon}>!</Text>
        </View>
        <Text style={styles.title}>Spot No Longer Available</Text>
        <Text style={styles.subtitle}>This spot was just booked by someone else.</Text>

        <TouchableOpacity style={styles.findBtn} onPress={() => navigation.navigate('HomeMap')}>
          <Text style={styles.findText}>Find Similar Spots</Text>
        </TouchableOpacity>
        <Text style={styles.goBack}>Go Back</Text>
        <View style={styles.bar} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#888' },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, alignItems: 'center' },
  iconCircle: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#FBEAEA', alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  icon: { fontSize: 30, fontWeight: '700', color: '#E23B3B' },
  title: { fontSize: 22, fontWeight: '800', color: '#111', marginTop: 20 },
  subtitle: { fontSize: 15, color: '#888', marginTop: 10 },
  findBtn: { backgroundColor: '#1FA971', borderRadius: 14, paddingVertical: 18, alignItems: 'center', alignSelf: 'stretch', marginTop: 24 },
  findText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  goBack: { fontSize: 16, fontWeight: '700', color: '#111', marginTop: 24 },
  bar: { width: 90, height: 4, borderRadius: 2, backgroundColor: '#111', marginTop: 24, marginBottom: 8 },
});

export default SpotUnavailableScreen;
