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

const OwnerProfileSetupScreen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/owner-profile-setup.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.stepBadge}><Text style={styles.stepText}>1 of 2</Text></View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.title}>Set up your profile</Text>

        <View style={styles.avatarWrap}>
          <View style={styles.avatar} />
          <View style={styles.camera}><Text style={styles.cameraIcon}>📷</Text></View>
        </View>

        <Text style={styles.label}>Full Name</Text>
        <View style={styles.input}><Text style={styles.inputText}>Raj Kumar</Text></View>

        <Text style={styles.label}>Bank Account / UPI</Text>
        <View style={styles.input}><Text style={styles.placeholder}>rajkumar@upi</Text></View>
        <Text style={styles.hint}>Earnings transferred here daily</Text>

        <TouchableOpacity style={styles.continueBtn} onPress={() => navigation.reset({ index: 0, routes: [{ name: 'OwnerDashboard' }] })}>
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
        <Text style={styles.skip} onPress={() => navigation.reset({ index: 0, routes: [{ name: 'OwnerDashboard' }] })}>Skip for now</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  stepBadge: { backgroundColor: '#D6EBDF', borderRadius: 12, paddingVertical: 4, paddingHorizontal: 12, alignSelf: 'center', marginTop: 16 },
  stepText: { fontSize: 13, color: '#1FA971', fontWeight: '600' },
  body: { paddingHorizontal: 20, paddingTop: 16 },
  title: { fontSize: 26, fontWeight: '800', color: '#111' },
  avatarWrap: { alignSelf: 'center', marginTop: 30, marginBottom: 16 },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#ccc' },
  camera: { position: 'absolute', right: 0, bottom: 0, width: 30, height: 30, borderRadius: 15, backgroundColor: '#111', alignItems: 'center', justifyContent: 'center' },
  cameraIcon: { fontSize: 14 },
  label: { fontSize: 14, color: '#111', marginTop: 20, marginBottom: 8 },
  input: { backgroundColor: '#fff', borderRadius: 12, paddingVertical: 16, paddingHorizontal: 16 },
  inputText: { fontSize: 15, color: '#111' },
  placeholder: { fontSize: 15, color: '#aaa' },
  hint: { fontSize: 13, color: '#aaa', marginTop: 8 },
  continueBtn: { backgroundColor: '#111', borderRadius: 26, paddingVertical: 18, alignItems: 'center', marginTop: 30 },
  continueText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  skip: { fontSize: 15, color: '#777', textAlign: 'center', marginTop: 20 },
});

export default OwnerProfileSetupScreen;
