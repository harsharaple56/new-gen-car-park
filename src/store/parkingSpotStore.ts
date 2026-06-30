import { create } from 'zustand';
import { ParkingSpot } from '../types';
import { parkingSpotService } from '../services/parkingSpotService';

interface ParkingSpotState {
  spots: ParkingSpot[];
  selected: ParkingSpot | null;
  loadNearby: () => Promise<void>;
  select: (spot: ParkingSpot) => void;
}

export const useParkingSpotStore = create<ParkingSpotState>((set) => ({
  spots: [],
  selected: null,
  loadNearby: async () => set({ spots: await parkingSpotService.getNearby() }),
  select: (spot) => set({ selected: spot }),
}));
