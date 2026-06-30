import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import AppButton from '../src/components/AppButton';
import AppHeader from '../src/components/AppHeader';
import EmptyState from '../src/components/EmptyState';
import ErrorView from '../src/components/ErrorView';
import LoadingView from '../src/components/LoadingView';
import ScreenContainer from '../src/components/ScreenContainer';
import StatusBadge from '../src/components/StatusBadge';
import { Text } from 'react-native';

describe('AppButton', () => {
  it('renders label and fires onPress', () => {
    const onPress = jest.fn();
    const { getByText } = render(<AppButton label="Tap" onPress={onPress} />);
    fireEvent.press(getByText('Tap'));
    expect(onPress).toHaveBeenCalled();
  });
  it('renders outline variant', () => {
    const { getByText } = render(<AppButton label="O" variant="outline" />);
    expect(getByText('O')).toBeTruthy();
  });
});

describe('AppHeader', () => {
  it('renders title and triggers back/right', () => {
    const onBack = jest.fn();
    const onRight = jest.fn();
    const { getByText } = render(
      <AppHeader title="Header" onBack={onBack} right="Edit" onRight={onRight} />,
    );
    expect(getByText('Header')).toBeTruthy();
    fireEvent.press(getByText('←'));
    fireEvent.press(getByText('Edit'));
    expect(onBack).toHaveBeenCalled();
    expect(onRight).toHaveBeenCalled();
  });
  it('renders without optional props', () => {
    const { getByText } = render(<AppHeader title="Bare" />);
    expect(getByText('Bare')).toBeTruthy();
  });
});

describe('EmptyState', () => {
  it('renders title and subtitle', () => {
    const { getByText } = render(<EmptyState title="Empty" subtitle="None" />);
    expect(getByText('Empty')).toBeTruthy();
    expect(getByText('None')).toBeTruthy();
  });
});

describe('ErrorView', () => {
  it('renders default and custom message', () => {
    expect(render(<ErrorView />).getByText('Something went wrong')).toBeTruthy();
    expect(render(<ErrorView message="Boom" />).getByText('Boom')).toBeTruthy();
  });
});

describe('LoadingView', () => {
  it('renders', () => {
    expect(render(<LoadingView />)).toBeTruthy();
  });
});

describe('ScreenContainer', () => {
  it('renders children', () => {
    const { getByText } = render(
      <ScreenContainer>
        <Text>Child</Text>
      </ScreenContainer>,
    );
    expect(getByText('Child')).toBeTruthy();
  });
});

describe('StatusBadge', () => {
  it('renders label', () => {
    expect(render(<StatusBadge label="Active" />).getByText('Active')).toBeTruthy();
  });
});
