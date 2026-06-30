import { api } from './apiClient';
import { OwnerSpot, BookingRequest } from '../types';

export const ownerDashboardService = {
  async getSpots(): Promise<OwnerSpot[]> {
    return api.get<OwnerSpot[]>('/owner/spots');
  },
  async getRequests(): Promise<BookingRequest[]> {
    return api.get<BookingRequest[]>('/owner/requests');
  },
  async getWeeklyEarnings(): Promise<number[]> {
    return api.get<number[]>('/owner/earnings/weekly');
  },
  async setSpotActive(spotId: string, active: boolean): Promise<OwnerSpot> {
    return api.patch<OwnerSpot>(`/owner/spots/${encodeURIComponent(spotId)}/active`, { active });
  },
  async acceptRequest(id: string): Promise<BookingRequest> {
    return api.post<BookingRequest>(`/owner/requests/${encodeURIComponent(id)}/accept`);
  },
  async declineRequest(id: string): Promise<BookingRequest> {
    return api.post<BookingRequest>(`/owner/requests/${encodeURIComponent(id)}/decline`);
  },
};
