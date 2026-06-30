export const ROUTES = {
  Splash: 'Splash',
  RoleSelection: 'RoleSelection',
  OtpVerification: 'OtpVerification',
  // Driver onboarding
  DriverOnboarding1: 'DriverOnboarding1',
  DriverOnboarding2: 'DriverOnboarding2',
  DriverOnboarding3: 'DriverOnboarding3',
  DriverProfileSetup: 'DriverProfileSetup',
  // Owner onboarding
  OwnerOnboarding1: 'OwnerOnboarding1',
  OwnerOnboarding2: 'OwnerOnboarding2',
  OwnerOnboarding3: 'OwnerOnboarding3',
  OwnerProfileSetup: 'OwnerProfileSetup',
  // Driver app
  HomeMap: 'HomeMap',
  SearchFilter: 'SearchFilter',
  SpotDetail: 'SpotDetail',
  EvChargerDetail: 'EvChargerDetail',
  BookingStep1: 'BookingStep1',
  BookingStep2: 'BookingStep2',
  BookingConfirmed: 'BookingConfirmed',
  ActiveBooking: 'ActiveBooking',
  MyBookings: 'MyBookings',
  DriverProfile: 'DriverProfile',
  RateReview: 'RateReview',
  // Owner app
  OwnerDashboard: 'OwnerDashboard',
  ManageSpots: 'ManageSpots',
  ListSpotStep1: 'ListSpotStep1',
  ListSpotStep2: 'ListSpotStep2',
  ListSpotStep3: 'ListSpotStep3',
  ListSpotStep4: 'ListSpotStep4',
  ListSpotStep5: 'ListSpotStep5',
  OwnerProfile: 'OwnerProfile',
  EarningsPayouts: 'EarningsPayouts',
  BookingRequests: 'BookingRequests',
  BookingRequestsEmpty: 'BookingRequestsEmpty',
  // Shared
  Settings: 'Settings',
  Notifications: 'Notifications',
  HelpSupport: 'HelpSupport',
  InAppChat: 'InAppChat',
  // Empty/error
  NoInternet: 'NoInternet',
  NoBookingsEmpty: 'NoBookingsEmpty',
  NoSpotsFound: 'NoSpotsFound',
  LocationDenied: 'LocationDenied',
  SessionExpired: 'SessionExpired',
  PaymentFailed: 'PaymentFailed',
  SpotUnavailable: 'SpotUnavailable',
} as const;

export type RouteName = (typeof ROUTES)[keyof typeof ROUTES];
