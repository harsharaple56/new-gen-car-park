/* Global test setup */

// Silence noisy logs/timers in tests
jest.spyOn(global, 'setTimeout');

// Mock AsyncStorage used for session token persistence.
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

// In-memory backend stub so store/screen tests don't hit a real server.
// Mirrors the shapes the live API returns. Individual tests may override fetch.
const _user = { id: 'u1', name: 'Priya Sharma', phone: '+91 98765 43210', role: 'driver', vehicleNumber: 'MH02AB1234' };
const _spots = [
  { id: 's1', name: 'Grand Plaza Parking', address: 'Bandra West, Mumbai', area: 'Bandra West', rating: 4.8, reviewsCount: 124, pricePerHour: 40, pricePerDay: 240, tags: ['Covered', 'CCTV', 'EV Charging', '24/7 Access'], hasEvCharger: true, available: true, ownerId: 'o1', distanceKm: 0.5 },
  { id: 's2', name: 'Skyline EV Hub', address: 'Andheri East, Mumbai', area: 'Andheri East', rating: 4.6, reviewsCount: 88, pricePerHour: 50, pricePerDay: 300, tags: ['Open', 'EV Charging'], hasEvCharger: true, available: true, ownerId: 'o1', distanceKm: 1.2 },
  { id: 's3', name: 'City Mall Basement', address: 'Lower Parel, Mumbai', area: 'Lower Parel', rating: 4.5, reviewsCount: 67, pricePerHour: 35, pricePerDay: 200, tags: ['Covered', 'CCTV'], hasEvCharger: false, available: false, ownerId: 'o1', distanceKm: 2.1 },
];
const _bookings = [
  { id: 'b1', refId: '#PKS20240615', spotId: 's1', spotName: 'Grand Plaza Parking', userId: 'u1', date: 'Today, 15 June', startTime: '10:00 AM', endTime: '12:00 PM', durationHrs: 2, vehicleNumber: 'MH02AB1234', amount: 99.4, status: 'active' },
  { id: 'b2', refId: '#PKS20240616', spotId: 's2', spotName: 'Skyline EV Hub', userId: 'u1', date: 'Tomorrow, 16 June', startTime: '02:30 PM', endTime: '04:30 PM', durationHrs: 2, vehicleNumber: 'MH02AB1234', amount: 120, status: 'upcoming' },
  { id: 'b3', refId: '#PKS20240614', spotId: 's3', spotName: 'City Mall Basement', userId: 'u1', date: '14 June', startTime: '09:00 AM', endTime: '11:00 AM', durationHrs: 2, vehicleNumber: 'MH02AB1234', amount: 80, status: 'completed' },
];
const _reviews = [{ id: 'r1', spotId: 's1', userName: 'Priya Mehta', rating: 5, text: 'Clean, secure, and easy entry.', createdAt: '2 days ago' }];
const _charger = { id: 'e1', spotId: 's1', connectorTypes: ['CCS2', 'Type 2', 'CHAdeMO'], power: '50kW', ratePerKwh: 12, available: true };
const _messages = [{ id: 'm1', fromMe: false, text: 'Hi! Your spot B-12 is ready.', time: '10:45 AM' }];
const _notifications = [{ id: 'n1', title: 'Booking Confirmed', desc: 'Grand Plaza spot reserved.', time: '2m', accent: true }];
const _ownerSpots = [{ ..._spots[0], active: true, bookingsToday: 3, earnedToday: 240 }, { ..._spots[1], active: true, bookingsToday: 1, earnedToday: 50 }];
const _requests = [{ id: 'q1', name: 'Rahul S.', car: 'Tesla Model 3', time: '14:32', spotName: 'Grand Plaza', slot: '10:00 AM - 12:00 PM' }];

const _json = (body, status = 200) =>
  Promise.resolve({ ok: status >= 200 && status < 300, status, json: () => Promise.resolve(body) });

const _route = (url, method, body) => {
  const path = String(url).replace(/^https?:\/\/[^/]+\/api/, '').split('?')[0];
  const query = String(url).includes('?') ? String(url).split('?')[1] : '';

  if (path === '/auth/me') return _json(_user);
  if (path === '/auth/otp/send') return _json({ ok: ((body && body.phone) || '').length > 0, devCode: '482600' });
  if (path === '/auth/otp/verify') return _json({ token: 'test-jwt-token', user: { ..._user, role: (body && body.role) || 'driver' } });
  if (path === '/auth/logout') return _json(undefined, 204);

  if (path === '/users/profile' && method === 'GET') return _json(_user);
  if (path === '/users/profile' && method === 'PATCH') return _json({ ..._user, ...(body || {}) });

  if (path === '/spots') {
    const m = query.match(/q=([^&]*)/);
    if (m) {
      const q = decodeURIComponent(m[1]).toLowerCase();
      return _json(_spots.filter((s) => s.name.toLowerCase().includes(q)));
    }
    return _json(_spots);
  }
  if (/^\/spots\/[^/]+\/reviews$/.test(path)) return _json(_reviews);
  if (/^\/spots\/[^/]+\/charger$/.test(path)) return _json(_charger);
  if (/^\/spots\/[^/]+$/.test(path)) {
    const id = path.split('/')[2];
    return _json(_spots.find((s) => s.id === id) || null);
  }

  if (path === '/bookings/active') return _json(_bookings.find((b) => b.status === 'active') || null);
  if (path === '/bookings' && method === 'GET') {
    const m = query.match(/status=([^&]*)/);
    if (m) return _json(_bookings.filter((b) => b.status === m[1]));
    return _json(_bookings);
  }
  if (path === '/bookings' && method === 'POST') return _json({ ..._bookings[0], ...(body || {}), status: 'active' }, 201);

  if (path === '/payments') {
    const b = body || {};
    return _json({ id: 'p1', bookingId: b.bookingId, amount: b.amount, method: b.method, status: 'success' }, 201);
  }

  if (path === '/chat/messages' && method === 'GET') return _json(_messages);
  if (path === '/chat/messages' && method === 'POST') return _json({ id: 'm2', fromMe: true, text: (body && body.text) || '', time: 'now' }, 201);

  if (path === '/notifications') return _json(_notifications);
  if (/^\/notifications\/[^/]+\/read$/.test(path)) {
    const id = path.split('/')[2];
    return _json({ ...(_notifications.find((n) => n.id === id) || _notifications[0]), read: true });
  }

  if (path === '/owner/spots') return _json(_ownerSpots);
  if (path === '/owner/requests') return _json(_requests);
  if (path === '/owner/earnings/weekly') return _json([50, 70, 90, 55, 110, 80, 45]);
  if (/^\/owner\/spots\/[^/]+\/active$/.test(path)) {
    const id = path.split('/')[3];
    const found = _ownerSpots.find((s) => s.id === id) || _ownerSpots[0];
    const active = body && typeof body.active === 'boolean' ? body.active : !found.active;
    return _json({ ...found, active });
  }
  if (/^\/owner\/requests\/[^/]+\/(accept|decline)$/.test(path)) {
    const parts = path.split('/');
    const id = parts[3];
    const action = parts[4];
    const found = _requests.find((r) => r.id === id) || _requests[0];
    return _json({ ...found, status: action === 'accept' ? 'accepted' : 'declined' }, 201);
  }

  return _json({ error: 'Not found' }, 404);
};

global.fetch = jest.fn((input, init) => {
  const method = ((init && init.method) || 'GET').toUpperCase();
  const body = init && init.body ? JSON.parse(init.body) : undefined;
  return _route(input, method, body);
});

// Mock react-native-safe-area-context to provide stable insets
jest.mock('react-native-safe-area-context', () => {
  const inset = { top: 0, right: 0, bottom: 0, left: 0 };
  return {
    SafeAreaProvider: ({ children }) => children,
    SafeAreaConsumer: ({ children }) => children(inset),
    SafeAreaView: ({ children }) => children,
    useSafeAreaInsets: () => inset,
    useSafeAreaFrame: () => ({ x: 0, y: 0, width: 390, height: 844 }),
  };
});

// Mock the navigation hook so screens can be rendered in isolation
jest.mock('./src/hooks/useAppNavigation', () => {
  const navigate = jest.fn();
  const goBack = jest.fn();
  const reset = jest.fn();
  return {
    __navMock: { navigate, goBack, reset },
    useAppNavigation: () => ({ navigate, goBack, reset }),
  };
});
