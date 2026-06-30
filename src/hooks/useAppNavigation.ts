import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../app/navigation/types';

export type AppNav = NativeStackNavigationProp<RootStackParamList>;

export const useAppNavigation = () => useNavigation<AppNav>();
