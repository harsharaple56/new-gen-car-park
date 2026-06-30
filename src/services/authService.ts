import { api } from './apiClient';
import { session } from './session';
import { User, UserRole } from '../types';

export const authService = {
  async getCurrentUser(): Promise<User | null> {
    if (!session.getToken()) return null;
    try {
      return await api.get<User | null>('/auth/me');
    } catch {
      // Token invalid/expired — clear it and report no user.
      await session.setToken(null);
      return null;
    }
  },
  async sendOtp(phone: string): Promise<{ ok: boolean; devCode?: string }> {
    return api.post<{ ok: boolean; devCode?: string }>('/auth/otp/send', { phone });
  },
  async verifyOtp(code: string, role: UserRole, phone?: string): Promise<User> {
    const res = await api.post<{ token: string; user: User }>('/auth/otp/verify', {
      code,
      role,
      phone,
    });
    await session.setToken(res.token);
    return res.user;
  },
  async logout(): Promise<void> {
    try {
      await api.post<void>('/auth/logout');
    } finally {
      await session.setToken(null);
    }
  },
  async restoreSession(): Promise<string | null> {
    return session.restore();
  },
};
