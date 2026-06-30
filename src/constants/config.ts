import { Platform } from 'react-native';

/**
 * Base URL for the backend API.
 *
 * - Web / iOS simulator can reach the host machine via `localhost`.
 * - Android emulator reaches the host machine via the special `10.0.2.2` alias.
 * - On a physical device, set EXPO_PUBLIC_API_URL to your machine's LAN IP,
 *   e.g. http://192.168.1.20:3000/api
 */
const fromEnv = process.env.EXPO_PUBLIC_API_URL;

const defaultHost = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';

export const API_BASE_URL = fromEnv && fromEnv.length > 0
  ? fromEnv
  : `http://${defaultHost}:3000/api`;
