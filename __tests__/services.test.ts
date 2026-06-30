import { authService } from '../src/services/authService';
import { bookingService } from '../src/services/bookingService';
import { chatService } from '../src/services/chatService';
import { evChargerService } from '../src/services/evChargerService';
import { notificationService } from '../src/services/notificationService';
import { ownerDashboardService } from '../src/services/ownerDashboardService';
import { parkingSpotService } from '../src/services/parkingSpotService';
import { paymentService } from '../src/services/paymentService';
import { userService } from '../src/services/userService';
import { session } from '../src/services/session';

// Minimal in-memory fixtures the mocked API returns.
const user = { id: 'u1', name: 'Priya Sharma', phone: '+91 98765 43210', role: 'driver', vehicleNumber: 'MH02AB1234' };
const bookings = [
  { id: 'b1', refId: '#PKS1', spotId: 's1', spotName: 'Grand Plaza Parking', userId: 'u1', date: 'Today', startTime: '10:00 AM', endTime: '12:00 PM', durationHrs: 2, vehicleNumber: 'MH02AB1234', amount: 99.4, status: 'active' },
  { id: 'b2', refId: '#PKS2', spotId: 's2', spotName: 'Skyline EV Hub', userId: 'u1', date: 'Tomorrow', startTime: '02:30 PM', endTime: '04:30 PM', durationHrs: 2, vehicleNumber: 'MH02AB1234', amount: 120, status: 'upcoming' },
];
const spots = [
  { id: 's1', name: 'Grand Plaza Parking', address: 'Bandra West', area: 'Bandra West', rating: 4.8, reviewsCount: 124, pricePerHour: 40, pricePerDay: 240, tags: [], hasEvCharger: true, available: true, ownerId: 'o1', distanceKm: 0.5 },
];
const reviews = [{ id: 'r1', spotId: 's1', userName: 'Priya Mehta', rating: 5, text: 'Clean', createdAt: '2 days ago' }];
const charger = { id: 'e1', spotId: 's1', connectorTypes: ['CCS2'], power: '50kW', ratePerKwh: 12, available: true };
const messages = [{ id: 'm1', fromMe: false, text: 'Hi', time: '10:45 AM' }];
const notifications = [{ id: 'n1', title: 'Booking Confirmed', desc: 'Reserved', time: '2m', accent: true }];
const ownerSpots = [{ ...spots[0], active: true, bookingsToday: 3, earnedToday: 240 }];
const requests = [{ id: 'q1', name: 'Rahul S.', car: 'Tesla Model 3', time: '14:32', spotName: 'Grand Plaza', slot: '10-12' }];

const json = (body: unknown, status = 200) =>
  Promise.resolve({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  } as Response);

// Route the mocked fetch by method + path.
function route(url: string, method: string, body: unknown): Promise<Response> {
  const path = url.replace(/^https?:\/\/[^/]+\/api/, '').split('?')[0];
  const query = url.includes('?') ? url.split('?')[1] : '';

  if (path === '/auth/me') return json(user);
  if (path === '/auth/otp/send') return json({ ok: (body as { phone: string }).phone.length > 0, devCode: '482600' });
  if (path === '/auth/otp/verify') return json({ token: 'test-jwt-token', user: { ...user, role: (body as { role: string }).role } });
  if (path === '/auth/logout') return json(undefined, 204);

  if (path === '/users/profile' && method === 'GET') return json(user);
  if (path === '/users/profile' && method === 'PATCH') return json({ ...user, ...(body as object) });

  if (path === '/spots') {
    const m = query.match(/q=([^&]*)/);
    if (m) {
      const q = decodeURIComponent(m[1]).toLowerCase();
      return json(spots.filter((s) => s.name.toLowerCase().includes(q)));
    }
    return json(spots);
  }
  if (path === '/spots/s1') return json(spots[0]);
  if (path === '/spots/s1/reviews') return json(reviews);
  if (path === '/spots/s1/charger') return json(charger);

  if (path === '/bookings/active') return json(bookings.find((b) => b.status === 'active'));
  if (path === '/bookings' && method === 'GET') {
    const m = query.match(/status=([^&]*)/);
    if (m) return json(bookings.filter((b) => b.status === m[1]));
    return json(bookings);
  }
  if (path === '/bookings' && method === 'POST') {
    return json({ ...bookings[0], ...(body as object), status: 'active' }, 201);
  }

  if (path === '/payments') {
    const b = body as { bookingId: string; amount: number; method: string };
    return json({ id: 'p1', bookingId: b.bookingId, amount: b.amount, method: b.method, status: 'success' }, 201);
  }

  if (path === '/chat/messages' && method === 'GET') return json(messages);
  if (path === '/chat/messages' && method === 'POST') {
    return json({ id: 'm2', fromMe: true, text: (body as { text: string }).text, time: 'now' }, 201);
  }

  if (path === '/notifications') return json(notifications);
  if (/^\/notifications\/[^/]+\/read$/.test(path)) return json({ ...notifications[0], read: true });

  if (path === '/owner/spots') return json(ownerSpots);
  if (path === '/owner/requests') return json(requests);
  if (path === '/owner/earnings/weekly') return json([50, 70, 90, 55, 110, 80, 45]);
  if (/^\/owner\/spots\/[^/]+\/active$/.test(path)) {
    const active = (body as { active?: boolean })?.active ?? !ownerSpots[0].active;
    return json({ ...ownerSpots[0], active });
  }
  if (/^\/owner\/requests\/[^/]+\/accept$/.test(path)) return json({ ...requests[0], status: 'accepted' }, 201);
  if (/^\/owner\/requests\/[^/]+\/decline$/.test(path)) return json({ ...requests[0], status: 'declined' }, 201);

  return json({ error: 'Not found' }, 404);
}

beforeEach(() => {
  global.fetch = jest.fn((input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    const method = (init?.method || 'GET').toUpperCase();
    const body = init?.body ? JSON.parse(init.body as string) : undefined;
    return route(url, method, body);
  }) as jest.Mock;
});

afterEach(async () => {
  await session.setToken(null);
  jest.restoreAllMocks();
});

describe('authService', () => {
  it('getCurrentUser returns null without a token', async () => {
    await session.setToken(null);
    await expect(authService.getCurrentUser()).resolves.toBeNull();
  });
  it('getCurrentUser returns user when a token is present', async () => {
    await session.setToken('test-jwt-token');
    expect((await authService.getCurrentUser())?.id).toBe('u1');
  });
  it('sendOtp succeeds for valid phone and returns devCode', async () => {
    await expect(authService.sendOtp('999')).resolves.toEqual({ ok: true, devCode: '482600' });
  });
  it('sendOtp fails for empty phone', async () => {
    const res = await authService.sendOtp('');
    expect(res.ok).toBe(false);
  });
  it('verifyOtp returns user with chosen role and stores token', async () => {
    const u = await authService.verifyOtp('1234', 'owner');
    expect(u.role).toBe('owner');
    expect(session.getToken()).toBe('test-jwt-token');
  });
  it('restoreSession loads any persisted token', async () => {
    await session.setToken('persisted-token');
    await expect(authService.restoreSession()).resolves.toBe('persisted-token');
  });
  it('logout resolves and clears the token', async () => {
    await session.setToken('test-jwt-token');
    await expect(authService.logout()).resolves.toBeUndefined();
    expect(session.getToken()).toBeNull();
  });
});

describe('bookingService', () => {
  it('list returns bookings', async () => {
    const all = await bookingService.list();
    expect(all.length).toBeGreaterThan(0);
  });
  it('list filters by status', async () => {
    const active = await bookingService.list('active');
    expect(active.every((b) => b.status === 'active')).toBe(true);
  });
  it('create returns active booking', async () => {
    const b = await bookingService.create({ spotName: 'X' });
    expect(b.status).toBe('active');
    expect(b.spotName).toBe('X');
  });
  it('getActive returns active booking', async () => {
    const b = await bookingService.getActive();
    expect(b?.status).toBe('active');
  });
});

describe('parkingSpotService', () => {
  it('getNearby returns spots', async () => {
    expect((await parkingSpotService.getNearby()).length).toBeGreaterThan(0);
  });
  it('search filters by name', async () => {
    expect((await parkingSpotService.search('grand')).length).toBe(1);
  });
  it('getById finds spot', async () => {
    expect((await parkingSpotService.getById('s1'))?.id).toBe('s1');
  });
  it('getReviews filters by spot', async () => {
    expect((await parkingSpotService.getReviews('s1')).length).toBeGreaterThan(0);
  });
});

describe('evChargerService', () => {
  it('getBySpot finds charger', async () => {
    expect((await evChargerService.getBySpot('s1'))?.spotId).toBe('s1');
  });
});

describe('chatService', () => {
  it('getMessages returns messages', async () => {
    expect((await chatService.getMessages()).length).toBeGreaterThan(0);
  });
  it('send returns my message', async () => {
    const m = await chatService.send('hi');
    expect(m.fromMe).toBe(true);
    expect(m.text).toBe('hi');
  });
});

describe('notificationService', () => {
  it('list returns notifications', async () => {
    expect((await notificationService.list()).length).toBeGreaterThan(0);
  });
  it('markRead returns a read notification', async () => {
    expect((await notificationService.markRead('n1')).read).toBe(true);
  });
});

describe('ownerDashboardService', () => {
  it('getSpots returns spots', async () => {
    expect((await ownerDashboardService.getSpots()).length).toBeGreaterThan(0);
  });
  it('getRequests returns requests', async () => {
    expect((await ownerDashboardService.getRequests()).length).toBeGreaterThan(0);
  });
  it('getWeeklyEarnings returns 7 values', async () => {
    expect((await ownerDashboardService.getWeeklyEarnings()).length).toBe(7);
  });
  it('setSpotActive returns updated spot', async () => {
    expect((await ownerDashboardService.setSpotActive('s1', false)).active).toBe(false);
  });
  it('acceptRequest returns accepted request', async () => {
    expect((await ownerDashboardService.acceptRequest('q1')).status).toBe('accepted');
  });
  it('declineRequest returns declined request', async () => {
    expect((await ownerDashboardService.declineRequest('q1')).status).toBe('declined');
  });
});

describe('paymentService', () => {
  it('pay returns success payment', async () => {
    const p = await paymentService.pay('b1', 100, 'upi');
    expect(p.status).toBe('success');
    expect(p.amount).toBe(100);
  });
});

describe('userService', () => {
  it('getProfile returns user', async () => {
    expect((await userService.getProfile()).name).toBeTruthy();
  });
  it('updateProfile merges patch', async () => {
    expect((await userService.updateProfile({ name: 'New' })).name).toBe('New');
  });
});
