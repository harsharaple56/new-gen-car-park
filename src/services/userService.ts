import { api } from './apiClient';
import { User } from '../types';

export const userService = {
  async getProfile(): Promise<User> {
    return api.get<User>('/users/profile');
  },
  async updateProfile(patch: Partial<User>): Promise<User> {
    return api.patch<User>('/users/profile', patch);
  },
};
