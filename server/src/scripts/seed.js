// Seeds the database with the app's initial data. Idempotent: truncates first.
const { pool } = require('../db');

const users = [
  { id: 'u1', name: 'Priya Sharma', phone: '+91 98765 43210', email: null, role: 'driver', avatar_url: null, vehicle_number: 'MH02AB1234', bank_or_upi: null },
];

const spots = [
  { id: 's1', name: 'Grand Plaza Parking', address: 'Bandra West, Mumbai', area: 'Bandra West', rating: 4.8, reviews_count: 124, price_per_hour: 40, price_per_day: 240, tags: ['Covered', 'CCTV', 'EV Charging', '24/7 Access'], has_ev_charger: true, available: true, owner_id: 'o1', distance_km: 0.5, active: true, bookings_today: 3, earned_today: 240 },
  { id: 's2', name: 'Skyline EV Hub', address: 'Andheri East, Mumbai', area: 'Andheri East', rating: 4.6, reviews_count: 88, price_per_hour: 50, price_per_day: 300, tags: ['Open', 'EV Charging'], has_ev_charger: true, available: true, owner_id: 'o1', distance_km: 1.2, active: true, bookings_today: 1, earned_today: 50 },
  { id: 's3', name: 'City Mall Basement', address: 'Lower Parel, Mumbai', area: 'Lower Parel', rating: 4.5, reviews_count: 67, price_per_hour: 35, price_per_day: 200, tags: ['Covered', 'CCTV'], has_ev_charger: false, available: false, owner_id: 'o1', distance_km: 2.1, active: false, bookings_today: 0, earned_today: 0 },
];

const chargers = [
  { id: 'e1', spot_id: 's1', connector_types: ['CCS2', 'Type 2', 'CHAdeMO'], power: '50kW', rate_per_kwh: 12, available: true },
];

const bookings = [
  { id: 'b1', ref_id: '#PKS20240615', spot_id: 's1', spot_name: 'Grand Plaza Parking', user_id: 'u1', date: 'Today, 15 June', start_time: '10:00 AM', end_time: '12:00 PM', duration_hrs: 2, vehicle_number: 'MH02AB1234', amount: 99.4, status: 'active' },
  { id: 'b2', ref_id: '#PKS20240616', spot_id: 's2', spot_name: 'Skyline EV Hub', user_id: 'u1', date: 'Tomorrow, 16 June', start_time: '02:30 PM', end_time: '04:30 PM', duration_hrs: 2, vehicle_number: 'MH02AB1234', amount: 120, status: 'upcoming' },
  { id: 'b3', ref_id: '#PKS20240614', spot_id: 's3', spot_name: 'City Mall Basement', user_id: 'u1', date: '14 June', start_time: '09:00 AM', end_time: '11:00 AM', duration_hrs: 2, vehicle_number: 'MH02AB1234', amount: 80, status: 'completed' },
  { id: 'b4', ref_id: '#PKS20240613', spot_id: 's3', spot_name: 'City Mall Basement', user_id: 'u1', date: '13 June', start_time: '09:00 AM', end_time: '11:00 AM', duration_hrs: 2, vehicle_number: 'MH02AB1234', amount: 80, status: 'cancelled' },
];

const reviews = [
  { id: 'r1', spot_id: 's1', user_name: 'Priya Mehta', rating: 5, text: 'Clean, secure, and easy entry.', created_at: '2 days ago' },
  { id: 'r2', spot_id: 's1', user_name: 'Karan Patel', rating: 4, text: 'Good location. EV charging available.', created_at: '1 week ago' },
];

const messages = [
  { id: 'm1', from_me: false, text: 'Hi! Your spot B-12 is ready.', time: '10:45 AM' },
  { id: 'm2', from_me: true, text: 'Great, thank you!', time: '10:46 AM' },
];

const notifications = [
  { id: 'n1', title: 'Booking Confirmed', descr: 'Grand Plaza spot reserved for 10:00 AM.', time: '2m', accent: true },
  { id: 'n2', title: 'Expiring Soon', descr: 'Your booking ends in 30min.', time: '28m', accent: false },
  { id: 'n3', title: 'New spot near you', descr: 'A new EV charging spot just opened up.', time: '1h', accent: true },
  { id: 'n4', title: 'Payment Received', descr: '₹156 has been paid for charging session.', time: '2h', accent: false },
];

const bookingRequests = [
  { id: 'q1', name: 'Rahul S.', car: 'Tesla Model 3', time: '14:32', spot_name: 'Grand Plaza', slot: '10:00 AM - 12:00 PM' },
  { id: 'q2', name: 'Anita K.', car: 'Hyundai Ioniq', time: '14:32', spot_name: 'Grand Plaza', slot: '10:00 AM - 12:00 PM' },
  { id: 'q3', name: 'Vikram R.', car: 'Tata Nexon EV', time: '14:32', spot_name: 'Grand Plaza', slot: '10:00 AM - 12:00 PM' },
];

async function seed() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    await client.query(
      'TRUNCATE users, parking_spots, ev_chargers, bookings, payments, reviews, chat_messages, notifications, booking_requests CASCADE',
    );

    for (const u of users) {
      await client.query(
        `INSERT INTO users (id, name, phone, email, role, avatar_url, vehicle_number, bank_or_upi)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
        [u.id, u.name, u.phone, u.email, u.role, u.avatar_url, u.vehicle_number, u.bank_or_upi],
      );
    }

    for (const s of spots) {
      await client.query(
        `INSERT INTO parking_spots
           (id, name, address, area, rating, reviews_count, price_per_hour, price_per_day,
            tags, has_ev_charger, available, owner_id, distance_km, active, bookings_today, earned_today)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)`,
        [s.id, s.name, s.address, s.area, s.rating, s.reviews_count, s.price_per_hour, s.price_per_day,
          s.tags, s.has_ev_charger, s.available, s.owner_id, s.distance_km, s.active, s.bookings_today, s.earned_today],
      );
    }

    for (const c of chargers) {
      await client.query(
        `INSERT INTO ev_chargers (id, spot_id, connector_types, power, rate_per_kwh, available)
         VALUES ($1,$2,$3,$4,$5,$6)`,
        [c.id, c.spot_id, c.connector_types, c.power, c.rate_per_kwh, c.available],
      );
    }

    for (const b of bookings) {
      await client.query(
        `INSERT INTO bookings
           (id, ref_id, spot_id, spot_name, user_id, date, start_time, end_time, duration_hrs, vehicle_number, amount, status)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
        [b.id, b.ref_id, b.spot_id, b.spot_name, b.user_id, b.date, b.start_time, b.end_time, b.duration_hrs, b.vehicle_number, b.amount, b.status],
      );
    }

    for (const r of reviews) {
      await client.query(
        `INSERT INTO reviews (id, spot_id, user_name, rating, text, created_at)
         VALUES ($1,$2,$3,$4,$5,$6)`,
        [r.id, r.spot_id, r.user_name, r.rating, r.text, r.created_at],
      );
    }

    for (const m of messages) {
      await client.query(
        `INSERT INTO chat_messages (id, from_me, text, time) VALUES ($1,$2,$3,$4)`,
        [m.id, m.from_me, m.text, m.time],
      );
    }

    for (const n of notifications) {
      await client.query(
        `INSERT INTO notifications (id, title, descr, time, accent) VALUES ($1,$2,$3,$4,$5)`,
        [n.id, n.title, n.descr, n.time, n.accent],
      );
    }

    for (const q of bookingRequests) {
      await client.query(
        `INSERT INTO booking_requests (id, name, car, time, spot_name, slot) VALUES ($1,$2,$3,$4,$5,$6)`,
        [q.id, q.name, q.car, q.time, q.spot_name, q.slot],
      );
    }

    await client.query('COMMIT');
    console.log('Seed complete.');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
