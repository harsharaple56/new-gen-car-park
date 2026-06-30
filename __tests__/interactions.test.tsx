import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import { TouchableOpacity, Text } from 'react-native';

import BookingConfirmed from '../app/screens/BookingConfirmedScreen';
import ActiveBooking from '../app/screens/ActiveBookingScreen';
import BookingRequests from '../app/screens/BookingRequestsScreen';
import BookingRequestsEmpty from '../app/screens/BookingRequestsEmptyScreen';
import DriverOnboarding1 from '../app/screens/DriverOnboarding1Screen';
import DriverOnboarding2 from '../app/screens/DriverOnboarding2Screen';
import DriverOnboarding3 from '../app/screens/DriverOnboarding3Screen';
import DriverProfile from '../app/screens/DriverProfileScreen';
import DriverProfileSetup from '../app/screens/DriverProfileSetupScreen';
import EarningsPayouts from '../app/screens/EarningsPayoutsScreen';
import EvChargerDetail from '../app/screens/EvChargerDetailScreen';
import HelpSupport from '../app/screens/HelpSupportScreen';
import HomeMap from '../app/screens/HomeMapScreen';
import InAppChat from '../app/screens/InAppChatScreen';
import ListSpotStep1 from '../app/screens/ListSpotStep1Screen';
import ListSpotStep2 from '../app/screens/ListSpotStep2Screen';
import ListSpotStep3 from '../app/screens/ListSpotStep3Screen';
import ListSpotStep4 from '../app/screens/ListSpotStep4Screen';
import ListSpotStep5 from '../app/screens/ListSpotStep5Screen';
import LocationDenied from '../app/screens/LocationDeniedScreen';
import ManageSpots from '../app/screens/ManageSpotsScreen';
import MyBookings from '../app/screens/MyBookingsScreen';
import NoBookingsEmpty from '../app/screens/NoBookingsEmptyScreen';
import NoInternet from '../app/screens/NoInternetScreen';
import NoSpotsFound from '../app/screens/NoSpotsFoundScreen';
import OwnerDashboard from '../app/screens/OwnerDashboardScreen';
import OwnerOnboarding1 from '../app/screens/OwnerOnboarding1Screen';
import OwnerOnboarding2 from '../app/screens/OwnerOnboarding2Screen';
import OwnerOnboarding3 from '../app/screens/OwnerOnboarding3Screen';
import OwnerProfile from '../app/screens/OwnerProfileScreen';
import OwnerProfileSetup from '../app/screens/OwnerProfileSetupScreen';
import PaymentFailed from '../app/screens/PaymentFailedScreen';
import RateReview from '../app/screens/RateReviewScreen';
import SessionExpired from '../app/screens/SessionExpiredScreen';
import Settings from '../app/screens/SettingsScreen';
import SpotEdit from '../app/screens/SpotEditScreen';
import SpotUnavailable from '../app/screens/SpotUnavailableScreen';

jest.useFakeTimers();

const screens: Array<[string, React.ComponentType]> = [
  ['BookingConfirmed', BookingConfirmed],
  ['ActiveBooking', ActiveBooking],
  ['BookingRequests', BookingRequests],
  ['BookingRequestsEmpty', BookingRequestsEmpty],
  ['DriverOnboarding1', DriverOnboarding1],
  ['DriverOnboarding2', DriverOnboarding2],
  ['DriverOnboarding3', DriverOnboarding3],
  ['DriverProfile', DriverProfile],
  ['DriverProfileSetup', DriverProfileSetup],
  ['EarningsPayouts', EarningsPayouts],
  ['EvChargerDetail', EvChargerDetail],
  ['HelpSupport', HelpSupport],
  ['HomeMap', HomeMap],
  ['InAppChat', InAppChat],
  ['ListSpotStep1', ListSpotStep1],
  ['ListSpotStep2', ListSpotStep2],
  ['ListSpotStep3', ListSpotStep3],
  ['ListSpotStep4', ListSpotStep4],
  ['ListSpotStep5', ListSpotStep5],
  ['LocationDenied', LocationDenied],
  ['ManageSpots', ManageSpots],
  ['MyBookings', MyBookings],
  ['NoBookingsEmpty', NoBookingsEmpty],
  ['NoInternet', NoInternet],
  ['NoSpotsFound', NoSpotsFound],
  ['OwnerDashboard', OwnerDashboard],
  ['OwnerOnboarding1', OwnerOnboarding1],
  ['OwnerOnboarding2', OwnerOnboarding2],
  ['OwnerOnboarding3', OwnerOnboarding3],
  ['OwnerProfile', OwnerProfile],
  ['OwnerProfileSetup', OwnerProfileSetup],
  ['PaymentFailed', PaymentFailed],
  ['RateReview', RateReview],
  ['SessionExpired', SessionExpired],
  ['Settings', Settings],
  ['SpotEdit', SpotEdit],
  ['SpotUnavailable', SpotUnavailable],
];

describe('press every interactive element', () => {
  it.each(screens)('%s touchables fire without crashing', (_n, Component) => {
    const tree = render(<Component />);
    act(() => {
      jest.runAllTimers();
    });
    const touchables = tree.UNSAFE_queryAllByType(TouchableOpacity);
    touchables.forEach((t) =>
      act(() => {
        fireEvent.press(t);
        jest.runAllTimers();
      }),
    );
    const texts = tree.UNSAFE_queryAllByType(Text).filter((t) => t.props.onPress);
    texts.forEach((t) =>
      act(() => {
        fireEvent.press(t);
        jest.runAllTimers();
      }),
    );
    expect(tree.toJSON()).toBeTruthy();
  });
});
