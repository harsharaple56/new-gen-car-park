import { create } from 'zustand';
import { User } from '../types';
import { userService } from '../services/userService';

interface UserState {
  profile: User | null;
  load: () => Promise<void>;
  update: (patch: Partial<User>) => Promise<void>;
}

export const useUserStore = create<UserState>((set) => ({
  profile: null,
  load: async () => set({ profile: await userService.getProfile() }),
  update: async (patch) => set({ profile: await userService.updateProfile(patch) }),
}));
