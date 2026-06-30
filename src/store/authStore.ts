import { create } from 'zustand';
import { User, UserRole } from '../types';
import { authService } from '../services/authService';

interface AuthState {
  user: User | null;
  role: UserRole | null;
  phone: string | null;
  loading: boolean;
  setRole: (role: UserRole) => void;
  setPhone: (phone: string) => void;
  sendOtp: (phone: string) => Promise<{ ok: boolean; devCode?: string }>;
  bootstrap: () => Promise<void>;
  verifyOtp: (code: string) => Promise<User>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  role: null,
  phone: null,
  loading: false,
  setRole: (role) => set({ role }),
  setPhone: (phone) => set({ phone }),
  sendOtp: async (phone) => {
    set({ phone });
    return authService.sendOtp(phone);
  },
  bootstrap: async () => {
    set({ loading: true });
    await authService.restoreSession();
    const user = await authService.getCurrentUser();
    set({ user, role: user?.role ?? null, loading: false });
  },
  verifyOtp: async (code) => {
    const role = get().role ?? 'driver';
    const phone = get().phone ?? undefined;
    const user = await authService.verifyOtp(code, role, phone);
    set({ user, role: user.role });
    return user;
  },
  logout: async () => {
    await authService.logout();
    set({ user: null, role: null, phone: null });
  },
}));
