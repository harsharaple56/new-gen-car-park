import { api } from './apiClient';
import { ParkingSpot, Review } from '../types';

export const parkingSpotService = {
  async getNearby(): Promise<ParkingSpot[]> {
    return api.get<ParkingSpot[]>('/spots');
  },
  async search(query: string): Promise<ParkingSpot[]> {
    return api.get<ParkingSpot[]>('/spots', { q: query });
  },
  async getById(id: string): Promise<ParkingSpot | undefined> {
    return api.get<ParkingSpot | undefined>(`/spots/${encodeURIComponent(id)}`);
  },
  async getReviews(spotId: string): Promise<Review[]> {
    return api.get<Review[]>(`/spots/${encodeURIComponent(spotId)}/reviews`);
  },
};
