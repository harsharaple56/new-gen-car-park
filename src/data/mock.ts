import {
  ParkingSpot,
  EVCharger,
  Booking,
  OwnerSpot,
  Review,
  ChatMessage,
  AppNotification,
  BookingRequest,
  User,
} from '../types';

export const mockUser: User = {
  id: 'u1',
  name: 'Priya Sharma',
  phone: '+91 98765 43210',
  role: 'driver',
  vehicleNumber: 'MH02AB1234',
};

export const mockSpots: ParkingSpot[] = [
  {
    id: 's1',
    name: 'Grand Plaza Parking',
    address: 'Bandra West, Mumbai',
    area: 'Bandra West',
    rating: 4.8,
    reviewsCount: 124,
    pricePerHour: 40,
    pricePerDay: 240,
    tags: ['Covered', 'CCTV', 'EV Charging', '24/7 Access'],
    hasEvCharger: true,
    available: true,
    ownerId: 'o1',
    distanceKm: 0.5,
  },
  {
    id: 's2',
    name: 'Skyline EV Hub',
    address: 'Andheri East, Mumbai',
    area: 'Andheri East',
    rating: 4.6,
    reviewsCount: 88,
    pricePerHour: 50,
    pricePerDay: 300,
    tags: ['Open', 'EV Charging'],
    hasEvCharger: true,
    available: true,
    ownerId: 'o1',
    distanceKm: 1.2,
  },
  {
    id: 's3',
    name: 'City Mall Basement',
    address: 'Lower Parel, Mumbai',
    area: 'Lower Parel',
    rating: 4.5,
    reviewsCount: 67,
    pricePerHour: 35,
    pricePerDay: 200,
    tags: ['Covered', 'CCTV'],
    hasEvCharger: false,
    available: false,
    ownerId: 'o1',
    distanceKm: 2.1,
  },
];

export const mockChargers: EVCharger[] = [
  {
    id: 'e1',
    spotId: 's1',
    connectorTypes: ['CCS2', 'Type 2', 'CHAdeMO'],
    power: '50kW',
    ratePerKwh: 12,
    available: true,
  },
];

export const mockBookings: Booking[] = [
  {
    id: 'b1',
    refId: '#PKS20240615',
    spotId: 's1',
    spotName: 'Grand Plaza Parking',
    userId: 'u1',
    date: 'Today, 15 June',
    startTime: '10:00 AM',
    endTime: '12:00 PM',
    durationHrs: 2,
    vehicleNumber: 'MH02AB1234',
    amount: 99.4,
    status: 'active',
  },
  {
    id: 'b2',
    refId: '#PKS20240616',
    spotId: 's2',
    spotName: 'Skyline EV Hub',
    userId: 'u1',
    date: 'Tomorrow, 16 June',
    startTime: '02:30 PM',
    endTime: '04:30 PM',
    durationHrs: 2,
    vehicleNumber: 'MH02AB1234',
    amount: 120,
    status: 'upcoming',
  },
  {
    id: 'b3',
    refId: '#PKS20240614',
    spotId: 's3',
    spotName: 'City Mall Basement',
    userId: 'u1',
    date: '14 June',
    startTime: '09:00 AM',
    endTime: '11:00 AM',
    durationHrs: 2,
    vehicleNumber: 'MH02AB1234',
    amount: 80,
    status: 'completed',
  },
  {
    id: 'b4',
    refId: '#PKS20240613',
    spotId: 's3',
    spotName: 'City Mall Basement',
    userId: 'u1',
    date: '13 June',
    startTime: '09:00 AM',
    endTime: '11:00 AM',
    durationHrs: 2,
    vehicleNumber: 'MH02AB1234',
    amount: 80,
    status: 'cancelled',
  },
];

export const mockOwnerSpots: OwnerSpot[] = [
  {
    ...mockSpots[0],
    active: true,
    bookingsToday: 3,
    earnedToday: 240,
  },
  {
    ...mockSpots[1],
    active: true,
    bookingsToday: 1,
    earnedToday: 50,
  },
];

export const mockReviews: Review[] = [
  { id: 'r1', spotId: 's1', userName: 'Priya Mehta', rating: 5, text: 'Clean, secure, and easy entry.', createdAt: '2 days ago' },
  { id: 'r2', spotId: 's1', userName: 'Karan Patel', rating: 4, text: 'Good location. EV charging available.', createdAt: '1 week ago' },
];

export const mockMessages: ChatMessage[] = [
  { id: 'm1', fromMe: false, text: 'Hi! Your spot B-12 is ready.', time: '10:45 AM' },
  { id: 'm2', fromMe: true, text: 'Great, thank you!', time: '10:46 AM' },
];

export const mockNotifications: AppNotification[] = [
  { id: 'n1', title: 'Booking Confirmed', desc: 'Grand Plaza spot reserved for 10:00 AM.', time: '2m', accent: true },
  { id: 'n2', title: 'Expiring Soon', desc: 'Your booking ends in 30min.', time: '28m', accent: false },
  { id: 'n3', title: 'New spot near you', desc: 'A new EV charging spot just opened up.', time: '1h', accent: true },
  { id: 'n4', title: 'Payment Received', desc: '₹156 has been paid for charging session.', time: '2h', accent: false },
];

export const mockBookingRequests: BookingRequest[] = [
  { id: 'q1', name: 'Rahul S.', car: 'Tesla Model 3', time: '14:32', spotName: 'Grand Plaza', slot: '10:00 AM - 12:00 PM' },
  { id: 'q2', name: 'Anita K.', car: 'Hyundai Ioniq', time: '14:32', spotName: 'Grand Plaza', slot: '10:00 AM - 12:00 PM' },
  { id: 'q3', name: 'Vikram R.', car: 'Tata Nexon EV', time: '14:32', spotName: 'Grand Plaza', slot: '10:00 AM - 12:00 PM' },
];
