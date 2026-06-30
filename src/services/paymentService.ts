import { api } from './apiClient';
import { Payment } from '../types';

export const paymentService = {
  async pay(bookingId: string, amount: number, method: string): Promise<Payment> {
    return api.post<Payment>('/payments', { bookingId, amount, method });
  },
};
