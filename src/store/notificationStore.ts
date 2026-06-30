import { create } from 'zustand';
import { AppNotification } from '../types';
import { notificationService } from '../services/notificationService';

interface NotificationState {
  items: AppNotification[];
  load: () => Promise<void>;
  markRead: (id: string) => Promise<void>;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  items: [],
  load: async () => set({ items: await notificationService.list() }),
  markRead: async (id) => {
    await notificationService.markRead(id);
    set({ items: get().items.map((n) => (n.id === id ? { ...n, read: true } : n)) });
  },
}));
