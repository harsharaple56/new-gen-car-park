import { useAuthStore } from '../src/store/authStore';
import { useBookingStore } from '../src/store/bookingStore';
import { useParkingSpotStore } from '../src/store/parkingSpotStore';
import { useOwnerStore } from '../src/store/ownerStore';
import { useNotificationStore } from '../src/store/notificationStore';
import { useUserStore } from '../src/store/userStore';
import { mockSpots } from '../src/data/mock';

jest.useFakeTimers();

const flush = async () => {
  jest.runAllTimers();
  await Promise.resolve();
  jest.runAllTimers();
};

describe('authStore', () => {
  it('sets role', () => {
    useAuthStore.getState().setRole('owner');
    expect(useAuthStore.getState().role).toBe('owner');
  });
  it('verifyOtp sets user with role', async () => {
    useAuthStore.getState().setRole('driver');
    const p = useAuthStore.getState().verifyOtp('1234');
    await flush();
    const user = await p;
    expect(user.role).toBe('driver');
    expect(useAuthStore.getState().user).not.toBeNull();
  });
  it('sets phone and sends OTP', async () => {
    useAuthStore.getState().setPhone('+91 99999 00000');
    expect(useAuthStore.getState().phone).toBe('+91 99999 00000');
    const p = useAuthStore.getState().sendOtp('+91 12345 67890');
    await flush();
    const res = await p;
    expect(res.ok).toBe(true);
    expect(useAuthStore.getState().phone).toBe('+91 12345 67890');
  });
  it('bootstrap toggles loading and clears user', async () => {
    const p = useAuthStore.getState().bootstrap();
    await flush();
    await p;
    expect(useAuthStore.getState().loading).toBe(false);
  });
  it('logout clears state', async () => {
    const p = useAuthStore.getState().logout();
    await flush();
    await p;
    expect(useAuthStore.getState().user).toBeNull();
    expect(useAuthStore.getState().role).toBeNull();
  });
});

describe('bookingStore', () => {
  it('loads bookings', async () => {
    const p = useBookingStore.getState().load();
    await flush();
    await p;
    expect(useBookingStore.getState().bookings.length).toBeGreaterThan(0);
  });
  it('sets draft and confirms active booking', async () => {
    useBookingStore.getState().setDraft({ spotName: 'Draft Spot' });
    expect(useBookingStore.getState().draft.spotName).toBe('Draft Spot');
    const p = useBookingStore.getState().confirm();
    await flush();
    const b = await p;
    expect(b.status).toBe('active');
    expect(useBookingStore.getState().active).not.toBeNull();
  });
});

describe('parkingSpotStore', () => {
  it('loads nearby and selects', async () => {
    const p = useParkingSpotStore.getState().loadNearby();
    await flush();
    await p;
    expect(useParkingSpotStore.getState().spots.length).toBeGreaterThan(0);
    useParkingSpotStore.getState().select(mockSpots[0]);
    expect(useParkingSpotStore.getState().selected?.id).toBe('s1');
  });
});

describe('ownerStore', () => {
  it('loads spots and requests', async () => {
    const a = useOwnerStore.getState().loadSpots();
    const b = useOwnerStore.getState().loadRequests();
    await flush();
    await Promise.all([a, b]);
    expect(useOwnerStore.getState().spots.length).toBeGreaterThan(0);
    expect(useOwnerStore.getState().requests.length).toBeGreaterThan(0);
  });
  it('toggles a spot active state', async () => {
    const load = useOwnerStore.getState().loadSpots();
    await flush();
    await load;
    const spot = useOwnerStore.getState().spots[0];
    const p = useOwnerStore.getState().toggleSpotActive(spot.id, false);
    await flush();
    await p;
    expect(useOwnerStore.getState().spots.find((s) => s.id === spot.id)?.active).toBe(false);
  });
  it('accepts and declines requests', async () => {
    const load = useOwnerStore.getState().loadRequests();
    await flush();
    await load;
    const ids = useOwnerStore.getState().requests.map((r) => r.id);
    const accept = useOwnerStore.getState().acceptRequest(ids[0]);
    await flush();
    await accept;
    expect(useOwnerStore.getState().requests.some((r) => r.id === ids[0])).toBe(false);

    const reload = useOwnerStore.getState().loadRequests();
    await flush();
    await reload;
    const declineId = useOwnerStore.getState().requests[0].id;
    const decline = useOwnerStore.getState().declineRequest(declineId);
    await flush();
    await decline;
    expect(useOwnerStore.getState().requests.some((r) => r.id === declineId)).toBe(false);
  });
});

describe('notificationStore', () => {
  it('loads items', async () => {
    const p = useNotificationStore.getState().load();
    await flush();
    await p;
    expect(useNotificationStore.getState().items.length).toBeGreaterThan(0);
  });
  it('marks a notification as read', async () => {
    const load = useNotificationStore.getState().load();
    await flush();
    await load;
    const id = useNotificationStore.getState().items[0].id;
    const p = useNotificationStore.getState().markRead(id);
    await flush();
    await p;
    expect(useNotificationStore.getState().items.find((n) => n.id === id)?.read).toBe(true);
  });
});

describe('userStore', () => {
  it('loads and updates profile', async () => {
    const p = useUserStore.getState().load();
    await flush();
    await p;
    expect(useUserStore.getState().profile).not.toBeNull();
    const u = useUserStore.getState().update({ name: 'Changed' });
    await flush();
    await u;
    expect(useUserStore.getState().profile?.name).toBe('Changed');
  });
});
