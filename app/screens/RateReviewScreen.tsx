import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';

const RateReviewScreen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/rate-review.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.center}>
        <Text style={styles.title}>Rate Your Experience</Text>
        <Text style={styles.subtitle}>Grand Plaza · Jun 15</Text>

        <View style={styles.stars}>
          <Text style={styles.starOn}>★</Text>
          <Text style={styles.starOn}>★</Text>
          <Text style={styles.starOn}>★</Text>
          <Text style={styles.starOn}>★</Text>
          <Text style={styles.starOff}>★</Text>
        </View>

        <View style={styles.textArea}>
          <Text style={styles.placeholder}>
            What did you like? Mention the spot condition, host behavior, or ease of access...
          </Text>
        </View>

        <Text style={styles.addPhoto}>📷 Add Photo (Optional)</Text>

        <TouchableOpacity style={styles.submitBtn} onPress={() => navigation.reset({ index: 0, routes: [{ name: 'HomeMap' }] })}>
          <Text style={styles.submitText}>Submit Review</Text>
        </TouchableOpacity>
        <Text style={styles.later} onPress={() => navigation.reset({ index: 0, routes: [{ name: 'HomeMap' }] })}>Maybe Later</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  center: { flex: 1, justifyContent: 'center', paddingHorizontal: 20 },
  title: { fontSize: 28, fontWeight: '800', color: '#111', textAlign: 'center' },
  subtitle: { fontSize: 15, color: '#888', textAlign: 'center', marginTop: 10 },
  stars: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  starOn: { fontSize: 40, color: '#F5B301', marginHorizontal: 6 },
  starOff: { fontSize: 40, color: '#ddd', marginHorizontal: 6 },
  textArea: { backgroundColor: '#fff', borderRadius: 14, padding: 16, height: 130, marginTop: 24 },
  placeholder: { fontSize: 15, color: '#aaa', lineHeight: 22 },
  addPhoto: { fontSize: 15, fontWeight: '700', color: '#1FA971', marginTop: 16 },
  submitBtn: { backgroundColor: '#111', borderRadius: 26, paddingVertical: 18, alignItems: 'center', marginTop: 40 },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  later: { fontSize: 15, color: '#777', textAlign: 'center', marginTop: 20 },
});

export default RateReviewScreen;
