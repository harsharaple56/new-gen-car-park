import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';

import SplashScreenScreen from '../screens/SplashScreenScreen';
import RoleSelectionScreen from '../screens/RoleSelectionScreen';
import OtpVerificationScreen from '../screens/OtpVerificationScreen';
import DriverOnboarding1Screen from '../screens/DriverOnboarding1Screen';
import DriverOnboarding2Screen from '../screens/DriverOnboarding2Screen';
import DriverOnboarding3Screen from '../screens/DriverOnboarding3Screen';
import DriverProfileSetupScreen from '../screens/DriverProfileSetupScreen';
import OwnerOnboarding1Screen from '../screens/OwnerOnboarding1Screen';
import OwnerOnboarding2Screen from '../screens/OwnerOnboarding2Screen';
import OwnerOnboarding3Screen from '../screens/OwnerOnboarding3Screen';
import OwnerProfileSetupScreen from '../screens/OwnerProfileSetupScreen';
import HomeMapScreen from '../screens/HomeMapScreen';
import SearchFilterScreen from '../screens/SearchFilterScreen';
import SpotDetailScreen from '../screens/SpotDetailScreen';
import EvChargerDetailScreen from '../screens/EvChargerDetailScreen';
import BookingStep1Screen from '../screens/BookingStep1Screen';
import BookingStep2Screen from '../screens/BookingStep2Screen';
import BookingConfirmedScreen from '../screens/BookingConfirmedScreen';
import ActiveBookingScreen from '../screens/ActiveBookingScreen';
import MyBookingsScreen from '../screens/MyBookingsScreen';
import DriverProfileScreen from '../screens/DriverProfileScreen';
import RateReviewScreen from '../screens/RateReviewScreen';
import OwnerDashboardScreen from '../screens/OwnerDashboardScreen';
import ManageSpotsScreen from '../screens/ManageSpotsScreen';
import ListSpotStep1Screen from '../screens/ListSpotStep1Screen';
import ListSpotStep2Screen from '../screens/ListSpotStep2Screen';
import ListSpotStep3Screen from '../screens/ListSpotStep3Screen';
import ListSpotStep4Screen from '../screens/ListSpotStep4Screen';
import ListSpotStep5Screen from '../screens/ListSpotStep5Screen';
import OwnerProfileScreen from '../screens/OwnerProfileScreen';
import EarningsPayoutsScreen from '../screens/EarningsPayoutsScreen';
import BookingRequestsScreen from '../screens/BookingRequestsScreen';
import BookingRequestsEmptyScreen from '../screens/BookingRequestsEmptyScreen';
import SettingsScreen from '../screens/SettingsScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import HelpSupportScreen from '../screens/HelpSupportScreen';
import InAppChatScreen from '../screens/InAppChatScreen';
import NoInternetScreen from '../screens/NoInternetScreen';
import NoBookingsEmptyScreen from '../screens/NoBookingsEmptyScreen';
import NoSpotsFoundScreen from '../screens/NoSpotsFoundScreen';
import LocationDeniedScreen from '../screens/LocationDeniedScreen';
import SessionExpiredScreen from '../screens/SessionExpiredScreen';
import PaymentFailedScreen from '../screens/PaymentFailedScreen';
import SpotUnavailableScreen from '../screens/SpotUnavailableScreen';
import SpotEditScreen from '../screens/SpotEditScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Splash" component={SplashScreenScreen} />
      <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
      <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
      <Stack.Screen name="DriverOnboarding1" component={DriverOnboarding1Screen} />
      <Stack.Screen name="DriverOnboarding2" component={DriverOnboarding2Screen} />
      <Stack.Screen name="DriverOnboarding3" component={DriverOnboarding3Screen} />
      <Stack.Screen name="DriverProfileSetup" component={DriverProfileSetupScreen} />
      <Stack.Screen name="OwnerOnboarding1" component={OwnerOnboarding1Screen} />
      <Stack.Screen name="OwnerOnboarding2" component={OwnerOnboarding2Screen} />
      <Stack.Screen name="OwnerOnboarding3" component={OwnerOnboarding3Screen} />
      <Stack.Screen name="OwnerProfileSetup" component={OwnerProfileSetupScreen} />
      <Stack.Screen name="HomeMap" component={HomeMapScreen} />
      <Stack.Screen name="SearchFilter" component={SearchFilterScreen} />
      <Stack.Screen name="SpotDetail" component={SpotDetailScreen} />
      <Stack.Screen name="EvChargerDetail" component={EvChargerDetailScreen} />
      <Stack.Screen name="BookingStep1" component={BookingStep1Screen} />
      <Stack.Screen name="BookingStep2" component={BookingStep2Screen} />
      <Stack.Screen name="BookingConfirmed" component={BookingConfirmedScreen} />
      <Stack.Screen name="ActiveBooking" component={ActiveBookingScreen} />
      <Stack.Screen name="MyBookings" component={MyBookingsScreen} />
      <Stack.Screen name="DriverProfile" component={DriverProfileScreen} />
      <Stack.Screen name="RateReview" component={RateReviewScreen} />
      <Stack.Screen name="OwnerDashboard" component={OwnerDashboardScreen} />
      <Stack.Screen name="ManageSpots" component={ManageSpotsScreen} />
      <Stack.Screen name="ListSpotStep1" component={ListSpotStep1Screen} />
      <Stack.Screen name="ListSpotStep2" component={ListSpotStep2Screen} />
      <Stack.Screen name="ListSpotStep3" component={ListSpotStep3Screen} />
      <Stack.Screen name="ListSpotStep4" component={ListSpotStep4Screen} />
      <Stack.Screen name="ListSpotStep5" component={ListSpotStep5Screen} />
      <Stack.Screen name="OwnerProfile" component={OwnerProfileScreen} />
      <Stack.Screen name="EarningsPayouts" component={EarningsPayoutsScreen} />
      <Stack.Screen name="BookingRequests" component={BookingRequestsScreen} />
      <Stack.Screen name="BookingRequestsEmpty" component={BookingRequestsEmptyScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
      <Stack.Screen name="InAppChat" component={InAppChatScreen} />
      <Stack.Screen name="NoInternet" component={NoInternetScreen} />
      <Stack.Screen name="NoBookingsEmpty" component={NoBookingsEmptyScreen} />
      <Stack.Screen name="NoSpotsFound" component={NoSpotsFoundScreen} />
      <Stack.Screen name="LocationDenied" component={LocationDeniedScreen} />
      <Stack.Screen name="SessionExpired" component={SessionExpiredScreen} />
      <Stack.Screen name="PaymentFailed" component={PaymentFailedScreen} />
      <Stack.Screen name="SpotUnavailable" component={SpotUnavailableScreen} />
      <Stack.Screen name="SpotEdit" component={SpotEditScreen} />
    </Stack.Navigator>
  );
};

export default RootNavigator;
