import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';
import { useParkingSpotStore } from '../../src/store/parkingSpotStore';
import { parkingSpotService } from '../../src/services/parkingSpotService';
import { mockSpots } from '../../src/data/mock';
import { Review } from '../../src/types';

const SpotDetailScreen: React.FC = () => {
  const navigation = useAppNavigation();
  const spot = useParkingSpotStore((s) => s.selected) ?? mockSpots[0];
  const tags = spot.tags;
  const [reviews, setReviews] = useState<Review[]>([]);
  useEffect(() => {
    parkingSpotService.getReviews(spot.id).then(setReviews);
  }, [spot.id]);
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/spot-detail.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.hero}>
          <View style={styles.topRow}>
            <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.goBack()}><Text style={styles.iconText}>←</Text></TouchableOpacity>
            <View style={styles.iconBtn}><Text style={styles.iconText}>♡</Text></View>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{spot.name}</Text>
            <View style={styles.badge}><Text style={styles.badgeText}>{spot.available ? 'Available' : 'Full'}</Text></View>
          </View>
          <Text style={styles.address}>{spot.address}</Text>
          <View style={styles.ratingRow}>
            <Text style={styles.rating}>★ {spot.rating} ({spot.reviewsCount} reviews)</Text>
            <Text style={styles.price}>₹{spot.pricePerHour}/hr · ₹{spot.pricePerDay}/day</Text>
          </View>

          <View style={styles.tags}>
            {tags.map((t, i) => (
              <View key={i} style={styles.tag}><Text style={styles.tagText}>{t}</Text></View>
            ))}
          </View>

          <View style={styles.hostCard}>
            <View style={styles.avatar} />
            <View style={styles.hostInfo}>
              <Text style={styles.hostName}>Rajesh Sharma</Text>
              <Text style={styles.hostSub}>98% Response Rate</Text>
            </View>
            <TouchableOpacity style={styles.msgBtn} onPress={() => navigation.navigate('InAppChat')}><Text style={styles.msgText}>Message</Text></TouchableOpacity>
          </View>

          <Text style={styles.section}>Location</Text>
          <View style={styles.map} />

          <View style={styles.reviewHeader}>
            <Text style={styles.section}>Reviews</Text>
            <Text style={styles.seeAll}>See all</Text>
          </View>
          {reviews.map((r, i) => (
            <View key={i} style={styles.reviewCard}>
              <View style={styles.reviewTop}>
                <View style={styles.avatarSm} />
                <View>
                  <Text style={styles.reviewName}>{r.userName}</Text>
                  <Text style={styles.reviewTime}>{r.createdAt}</Text>
                </View>
              </View>
              <Text style={styles.stars}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</Text>
              <Text style={styles.reviewText}>{r.text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <Text style={styles.bottomPrice}>₹{spot.pricePerHour}/hr</Text>
        <Text style={styles.bookNow} onPress={() => navigation.navigate(spot.available ? 'BookingStep1' : 'SpotUnavailable')}>Book Now</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F4F2' },
  body: { paddingBottom: 90 },
  hero: { height: 220, backgroundColor: '#999' },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 24 },
  iconBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  iconText: { fontSize: 16, color: '#111' },
  content: { paddingHorizontal: 20, paddingTop: 16 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '800', color: '#111', flex: 1 },
  badge: { borderWidth: 1, borderColor: '#1FA971', borderRadius: 12, paddingVertical: 4, paddingHorizontal: 10 },
  badgeText: { fontSize: 12, fontWeight: '600', color: '#1FA971' },
  address: { fontSize: 14, color: '#888', marginTop: 4 },
  ratingRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  rating: { fontSize: 15, color: '#111', fontWeight: '600' },
  price: { fontSize: 15, fontWeight: '700', color: '#1FA971' },
  tags: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 16 },
  tag: { backgroundColor: '#fff', borderRadius: 18, paddingVertical: 8, paddingHorizontal: 14, marginRight: 10, marginBottom: 10 },
  tagText: { fontSize: 13, color: '#444' },
  hostCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 14, marginTop: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#ccc' },
  hostInfo: { flex: 1, marginLeft: 12 },
  hostName: { fontSize: 16, fontWeight: '700', color: '#111' },
  hostSub: { fontSize: 13, color: '#888', marginTop: 2 },
  msgBtn: { borderWidth: 1, borderColor: '#111', borderRadius: 22, paddingVertical: 10, paddingHorizontal: 18 },
  msgText: { fontSize: 14, fontWeight: '600', color: '#111' },
  section: { fontSize: 20, fontWeight: '800', color: '#111', marginTop: 24, marginBottom: 12 },
  map: { height: 150, borderRadius: 14, backgroundColor: '#dcdcd4' },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  seeAll: { fontSize: 14, fontWeight: '600', color: '#1FA971' },
  reviewCard: { backgroundColor: '#fff', borderRadius: 14, padding: 16, marginBottom: 14 },
  reviewTop: { flexDirection: 'row', alignItems: 'center' },
  avatarSm: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#ccc', marginRight: 12 },
  reviewName: { fontSize: 15, fontWeight: '700', color: '#111' },
  reviewTime: { fontSize: 12, color: '#999', marginTop: 2 },
  stars: { fontSize: 14, color: '#1FA971', marginTop: 10 },
  reviewText: { fontSize: 14, color: '#444', marginTop: 8, lineHeight: 20 },
  bottomBar: { position: 'absolute', bottom: 16, left: 20, right: 20, backgroundColor: '#111', borderRadius: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 18, paddingHorizontal: 24 },
  bottomPrice: { color: '#fff', fontSize: 18, fontWeight: '700' },
  bookNow: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default SpotDetailScreen;
