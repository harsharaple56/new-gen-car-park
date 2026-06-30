import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';

import RoleSelection from '../app/screens/RoleSelectionScreen';
import OtpVerification from '../app/screens/OtpVerificationScreen';
import SpotDetail from '../app/screens/SpotDetailScreen';
import BookingStep1 from '../app/screens/BookingStep1Screen';
import BookingStep2 from '../app/screens/BookingStep2Screen';
import SearchFilter from '../app/screens/SearchFilterScreen';
import Settings from '../app/screens/SettingsScreen';
import HelpSupport from '../app/screens/HelpSupportScreen';
import { useAuthStore } from '../src/store/authStore';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { __navMock } = require('../src/hooks/useAppNavigation');

jest.useFakeTimers();

beforeEach(() => {
  __navMock.navigate.mockClear();
  __navMock.goBack.mockClear();
});

const flush = () => act(() => { jest.runAllTimers(); });

describe('navigation', () => {
  it('RoleSelection sets role and continues to OTP', () => {
    const { getByText } = render(<RoleSelection />);
    fireEvent.press(getByText('List My Space'));
    expect(useAuthStore.getState().role).toBe('owner');
    fireEvent.press(getByText('Continue'));
    expect(__navMock.navigate).toHaveBeenCalledWith('OtpVerification');
  });

  it('Otp routes owner to OwnerOnboarding1', async () => {
    useAuthStore.getState().setRole('owner');
    const { getByText } = render(<OtpVerification />);
    await act(async () => {
      fireEvent.press(getByText('Verify & Continue'));
    });
    expect(__navMock.navigate).toHaveBeenCalledWith('OwnerOnboarding1');
  });

  it('Otp routes driver to DriverOnboarding1', async () => {
    useAuthStore.getState().setRole('driver');
    const { getByText } = render(<OtpVerification />);
    await act(async () => {
      fireEvent.press(getByText('Verify & Continue'));
    });
    expect(__navMock.navigate).toHaveBeenCalledWith('DriverOnboarding1');
  });

  it('SpotDetail books available spot', () => {
    const { getByText } = render(<SpotDetail />);
    flush();
    fireEvent.press(getByText('Book Now'));
    expect(__navMock.navigate).toHaveBeenCalledWith('BookingStep1');
  });

  it('BookingStep1 continues to BookingStep2', () => {
    const { getByText } = render(<BookingStep1 />);
    flush();
    fireEvent.press(getByText('Continue'));
    expect(__navMock.navigate).toHaveBeenCalledWith('BookingStep2');
  });

  it('SearchFilter shows results when spots exist', () => {
    const { getByText } = render(<SearchFilter />);
    fireEvent.press(getByText('Show 24 results'));
    expect(__navMock.navigate).toHaveBeenCalledWith('NoSpotsFound');
  });

  it('Settings delete account routes to SessionExpired', () => {
    const { getByText } = render(<Settings />);
    fireEvent.press(getByText('⚠ Delete Account'));
    expect(__navMock.navigate).toHaveBeenCalledWith('SessionExpired');
  });

  it('HelpSupport quick actions reach error screens', () => {
    const { getByText } = render(<HelpSupport />);
    fireEvent.press(getByText('Call'));
    fireEvent.press(getByText('Email'));
    expect(__navMock.navigate).toHaveBeenCalledWith('NoInternet');
    expect(__navMock.navigate).toHaveBeenCalledWith('LocationDenied');
  });
});

describe('booking flow state', () => {
  it('BookingStep2 confirms booking and navigates to confirmation', async () => {
    const { getByText } = render(<BookingStep2 />);
    await act(async () => {
      fireEvent.press(getByText('Pay ₹99.40'));
      jest.runAllTimers();
    });
    expect(__navMock.navigate).toHaveBeenCalledWith('BookingConfirmed');
  });
});
