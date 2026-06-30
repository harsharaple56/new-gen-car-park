import { api } from './apiClient';
import { EVCharger } from '../types';

export const evChargerService = {
  async getBySpot(spotId: string): Promise<EVCharger | undefined> {
    return api.get<EVCharger | undefined>(`/spots/${encodeURIComponent(spotId)}/charger`);
  },
};
