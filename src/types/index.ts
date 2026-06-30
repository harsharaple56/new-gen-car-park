export type UserRole = 'driver' | 'owner';

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: UserRole;
  avatarUrl?: string;
  vehicleNumber?: string;
  bankOrUpi?: string;
}

export interface EVCharger {
  id: string;
  spotId: string;
  connectorTypes: string[];
  power: string;
  ratePerKwh: number;
  available: boolean;
}

export interface ParkingSpot {
  id: string;
  name: string;
  address: string;
  area: string;
  rating: number;
  reviewsCount: number;
  pricePerHour: number;
  pricePerDay: number;
  tags: string[];
  hasEvCharger: boolean;
  available: boolean;
  ownerId: string;
  distanceKm: number;
}

export type BookingStatus =
  | 'upcoming'
  | 'active'
  | 'completed'
  | 'cancelled'
  | 'pending';

export interface Booking {
  id: string;
  refId: string;
  spotId: string;
  spotName: string;
  userId: string;
  date: string;
  startTime: string;
  endTime: string;
  durationHrs: number;
  vehicleNumber: string;
  amount: number;
  status: BookingStatus;
}

export interface OwnerSpot extends ParkingSpot {
  active: boolean;
  bookingsToday: number;
  earnedToday: number;
}

export type PaymentStatus = 'success' | 'failed' | 'pending';

export interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  method: string;
  status: PaymentStatus;
}

export interface Review {
  id: string;
  spotId: string;
  userName: string;
  rating: number;
  text: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  fromMe: boolean;
  text: string;
  time: string;
}

export interface AppNotification {
  id: string;
  title: string;
  desc: string;
  time: string;
  accent: boolean;
  read?: boolean;
}

export interface BookingRequest {
  id: string;
  name: string;
  car: string;
  time: string;
  spotName: string;
  slot: string;
  status?: 'pending' | 'accepted' | 'declined';
}
