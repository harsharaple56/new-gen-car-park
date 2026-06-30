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

const ListSpotStep3Screen: React.FC = () => {
  const navigation = useAppNavigation();
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/list-spot-step3.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons} />
      </View>

      <View style={styles.topBar}>
        <Text style={styles.back}>←</Text>
        <View style={styles.stepBadge}><Text style={styles.stepText}>3 of 5</Text></View>
        <View style={styles.spacer} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.title}>Add photos</Text>
        <Text style={styles.subtitle}>First photo will be your cover. Add up to 6 photos.</Text>

        <View style={styles.rowTop}>
          <View style={styles.coverPhoto}>
            <Text style={styles.close}>✕</Text>
            <View style={styles.coverBadge}><Text style={styles.coverText}>COVER</Text></View>
          </View>
          <View style={styles.smallPhoto}>
            <Text style={styles.close}>✕</Text>
          </View>
          <View style={styles.addBox}><Text style={styles.plus}>＋</Text></View>
        </View>

        <View style={styles.rowBottom}>
          <View style={styles.addBox}><Text style={styles.plus}>＋</Text></View>
          <View style={styles.addBox}><Text style={styles.plus}>＋</Text></View>
          <View style={styles.addBox}><Text style={styles.plus}>＋</Text></View>
        </View>

        <Text style={styles.reorder}>⇕ Drag to reorder</Text>

        <TouchableOpacity style={styles.outlineBtn}>
          <Text style={styles.outlineText}>Upload from Gallery</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.outlineBtn}>
          <Text style={styles.outlineText}>Take Photo</Text>
        </TouchableOpacity>

        <View style={styles.tip}>
          <Text style={styles.tipText}>Spots with 4+ photos get 3× more bookings</Text>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.nextBtn} onPress={() => navigation.navigate('ListSpotStep4')}>
        <Text style={styles.nextText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  statusBar: { height: 24, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 },
  statusTime: { fontSize: 14, fontWeight: '600', color: '#111' },
  statusIcons: { width: 80, height: 16 },
  topBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginTop: 16 },
  back: { fontSize: 22, color: '#111', flex: 1 },
  stepBadge: { backgroundColor: '#D6EBDF', borderRadius: 12, paddingVertical: 4, paddingHorizontal: 12 },
  stepText: { fontSize: 13, color: '#1FA971', fontWeight: '600' },
  spacer: { flex: 1 },
  body: { paddingHorizontal: 20, paddingTop: 16 },
  title: { fontSize: 28, fontWeight: '800', color: '#111', marginTop: 16 },
  subtitle: { fontSize: 14, color: '#888', marginTop: 8 },
  rowTop: { flexDirection: 'row', marginTop: 20 },
  coverPhoto: { flex: 2, height: 130, borderRadius: 12, backgroundColor: '#ccc', marginRight: 10, justifyContent: 'flex-end', padding: 8 },
  smallPhoto: { flex: 1, height: 90, borderRadius: 12, backgroundColor: '#ccc', marginRight: 10 },
  addBox: { flex: 1, height: 90, borderRadius: 12, borderWidth: 1, borderColor: '#ccc', borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center' },
  rowBottom: { flexDirection: 'row', marginTop: 12 },
  close: { color: '#fff', fontSize: 14, alignSelf: 'flex-end' },
  coverBadge: { backgroundColor: '#fff', borderRadius: 6, paddingVertical: 2, paddingHorizontal: 8, alignSelf: 'flex-start' },
  coverText: { fontSize: 11, fontWeight: '700', color: '#1FA971' },
  plus: { fontSize: 24, color: '#999' },
  reorder: { fontSize: 13, color: '#999', textAlign: 'center', marginTop: 16 },
  outlineBtn: { backgroundColor: '#fff', borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginTop: 14 },
  outlineText: { fontSize: 15, fontWeight: '600', color: '#111' },
  tip: { backgroundColor: '#E0F0E8', borderRadius: 10, padding: 14, marginTop: 16 },
  tipText: { fontSize: 13, color: '#1FA971' },
  nextBtn: { backgroundColor: '#111', borderRadius: 26, paddingVertical: 18, alignItems: 'center', marginHorizontal: 20, marginBottom: 30 },
  nextText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default ListSpotStep3Screen;
