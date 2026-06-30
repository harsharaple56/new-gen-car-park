import React from 'react';
import { render, act } from '@testing-library/react-native';

import HomeMap from '../app/screens/HomeMapScreen';
import MyBookings from '../app/screens/MyBookingsScreen';
import Notifications from '../app/screens/NotificationsScreen';
import BookingRequests from '../app/screens/BookingRequestsScreen';
import ManageSpots from '../app/screens/ManageSpotsScreen';
import SpotDetail from '../app/screens/SpotDetailScreen';
import InAppChat from '../app/screens/InAppChatScreen';
import NoInternet from '../app/screens/NoInternetScreen';
import NoBookingsEmpty from '../app/screens/NoBookingsEmptyScreen';
import PaymentFailed from '../app/screens/PaymentFailedScreen';
import SessionExpired from '../app/screens/SessionExpiredScreen';
import SpotUnavailable from '../app/screens/SpotUnavailableScreen';

jest.useFakeTimers();

const renderAsync = (ui: React.ReactElement) => {
  const utils = render(ui);
  act(() => {
    jest.runAllTimers();
  });
  return utils;
};

describe('data binding', () => {
  it('HomeMap renders spots from mock store', async () => {
    const { findByText } = renderAsync(<HomeMap />);
    expect(await findByText('Grand Plaza Parking')).toBeTruthy();
    expect(await findByText(/spots near you/)).toBeTruthy();
  });

  it('MyBookings renders booking spot names', async () => {
    const { findByText } = renderAsync(<MyBookings />);
    expect(await findByText('Grand Plaza Parking')).toBeTruthy();
  });

  it('Notifications renders notification titles', async () => {
    const { findByText } = renderAsync(<Notifications />);
    expect(await findByText('Booking Confirmed')).toBeTruthy();
  });

  it('BookingRequests renders request names', async () => {
    const { findByText } = renderAsync(<BookingRequests />);
    expect(await findByText('Rahul S.')).toBeTruthy();
  });

  it('ManageSpots renders owner spot names', async () => {
    const { findByText } = renderAsync(<ManageSpots />);
    expect(await findByText('Grand Plaza Parking')).toBeTruthy();
  });

  it('SpotDetail renders spot detail with reviews', async () => {
    const { findByText } = renderAsync(<SpotDetail />);
    expect(await findByText('Grand Plaza Parking')).toBeTruthy();
    expect(await findByText('Priya Mehta')).toBeTruthy();
  });

  it('InAppChat renders messages', async () => {
    const { findByText } = renderAsync(<InAppChat />);
    expect(await findByText(/spot B-12 is ready/)).toBeTruthy();
  });
});

describe('error states render', () => {
  it('NoInternet', () => {
    expect(render(<NoInternet />).getByText('No Internet Connection')).toBeTruthy();
  });
  it('NoBookingsEmpty', () => {
    expect(render(<NoBookingsEmpty />)).toBeTruthy();
  });
  it('PaymentFailed', () => {
    expect(render(<PaymentFailed />)).toBeTruthy();
  });
  it('SessionExpired', () => {
    expect(render(<SessionExpired />)).toBeTruthy();
  });
  it('SpotUnavailable', () => {
    expect(render(<SpotUnavailable />)).toBeTruthy();
  });
});
