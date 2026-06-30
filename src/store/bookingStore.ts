import { create } from 'zustand';
import { Booking } from '../types';
import { bookingService } from '../services/bookingService';

interface BookingState {
  bookings: Booking[];
  active: Booking | null;
  draft: Partial<Booking>;
  setDraft: (patch: Partial<Booking>) => void;
  load: () => Promise<void>;
  confirm: () => Promise<Booking>;
}

export const useBookingStore = create<BookingState>((set, get) => ({
  bookings: [],
  active: null,
  draft: {},
  setDraft: (patch) => set({ draft: { ...get().draft, ...patch } }),
  load: async () => set({ bookings: await bookingService.list() }),
  confirm: async () => {
    const booking = await bookingService.create(get().draft);
    set({ active: booking, draft: {} });
    return booking;
  },
}));
