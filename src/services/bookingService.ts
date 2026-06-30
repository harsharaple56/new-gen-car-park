import { api } from './apiClient';
import { Booking, BookingStatus } from '../types';

export const bookingService = {
  async list(status?: BookingStatus): Promise<Booking[]> {
    return api.get<Booking[]>('/bookings', { status });
  },
  async create(data: Partial<Booking>): Promise<Booking> {
    return api.post<Booking>('/bookings', data);
  },
  async getActive(): Promise<Booking | undefined> {
    const result = await api.get<Booking | null>('/bookings/active');
    return result ?? undefined;
  },
};
