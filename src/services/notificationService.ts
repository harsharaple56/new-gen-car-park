import { api } from './apiClient';
import { AppNotification } from '../types';

export const notificationService = {
  async list(): Promise<AppNotification[]> {
    return api.get<AppNotification[]>('/notifications');
  },
  async markRead(id: string): Promise<AppNotification> {
    return api.post<AppNotification>(`/notifications/${encodeURIComponent(id)}/read`);
  },
};
