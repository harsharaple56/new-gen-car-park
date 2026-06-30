import React, { useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';
import { useAuthStore } from '../../src/store/authStore';

const digits = ['4', '8', '2', '6', '0', '0'];

const OtpVerificationScreen: React.FC = () => {
  const navigation = useAppNavigation();
  const role = useAuthStore((s) => s.role);
  const phone = useAuthStore((s) => s.phone);
  const sendOtp = useAuthStore((s) => s.sendOtp);
  const verifyOtp = useAuthStore((s) => s.verifyOtp);

  useEffect(() => {
    // Request a fresh code for the entered phone (falls back to a demo number).
    sendOtp(phone ?? '+91 98765 43210').catch(() => undefined);
  }, [sendOtp, phone]);

  const onVerify = async () => {
    try {
      await verifyOtp(digits.join(''));
    } catch {
      // Keep the user on the screen if verification fails.
      return;
    }
    navigation.navigate(role === 'owner' ? 'OwnerOnboarding1' : 'DriverOnboarding1');
  };

  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/otp-verification.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>Enter OTP</Text>
        <Text style={styles.subtitle}>6-digit code sent to +91 98XX-XX-X12</Text>

        <View style={styles.otpRow}>
          {digits.map((d, i) => (
            <View key={i} style={styles.otpBox}>
              <Text style={styles.otpText}>{d}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.error}>Invalid OTP code. Please try again.</Text>
        <Text style={styles.resend}>Resend 0:45</Text>
      </View>

      <TouchableOpacity style={styles.verifyBtn} onPress={onVerify}>
        <Text style={styles.verifyText}>Verify & Continue</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  body: { flex: 1, paddingHorizontal: 20 },
  title: { fontSize: 30, fontWeight: '700', color: '#111', marginTop: 30 },
  subtitle: { fontSize: 15, color: '#888', marginTop: 12 },
  otpRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30 },
  otpBox: { width: 50, height: 60, borderRadius: 12, borderWidth: 1, borderColor: '#E23B3B', backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  otpText: { fontSize: 24, fontWeight: '700', color: '#111' },
  error: { fontSize: 14, color: '#E23B3B', textAlign: 'center', marginTop: 16 },
  resend: { fontSize: 15, fontWeight: '600', color: '#1FA971', textAlign: 'center', marginTop: 16 },
  verifyBtn: { backgroundColor: '#111', borderRadius: 14, paddingVertical: 18, alignItems: 'center', marginHorizontal: 20, marginBottom: 30 },
  verifyText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default OtpVerificationScreen;
