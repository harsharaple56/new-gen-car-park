import { create } from 'zustand';
import { OwnerSpot, BookingRequest } from '../types';
import { ownerDashboardService } from '../services/ownerDashboardService';

interface OwnerState {
  spots: OwnerSpot[];
  requests: BookingRequest[];
  loadSpots: () => Promise<void>;
  loadRequests: () => Promise<void>;
  toggleSpotActive: (spotId: string, active: boolean) => Promise<void>;
  acceptRequest: (id: string) => Promise<void>;
  declineRequest: (id: string) => Promise<void>;
}

export const useOwnerStore = create<OwnerState>((set, get) => ({
  spots: [],
  requests: [],
  loadSpots: async () => set({ spots: await ownerDashboardService.getSpots() }),
  loadRequests: async () => set({ requests: await ownerDashboardService.getRequests() }),
  toggleSpotActive: async (spotId, active) => {
    const updated = await ownerDashboardService.setSpotActive(spotId, active);
    set({
      spots: get().spots.map((s) => (s.id === spotId ? { ...s, active: updated.active } : s)),
    });
  },
  acceptRequest: async (id) => {
    await ownerDashboardService.acceptRequest(id);
    set({ requests: get().requests.filter((r) => r.id !== id) });
  },
  declineRequest: async (id) => {
    await ownerDashboardService.declineRequest(id);
    set({ requests: get().requests.filter((r) => r.id !== id) });
  },
}));
