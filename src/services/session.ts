import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'cp_auth_token';

let token: string | null = null;

/** In-memory + persisted JWT session token used to authenticate API requests. */
export const session = {
  getToken(): string | null {
    return token;
  },
  async setToken(value: string | null): Promise<void> {
    token = value;
    try {
      if (value) {
        await AsyncStorage.setItem(TOKEN_KEY, value);
      } else {
        await AsyncStorage.removeItem(TOKEN_KEY);
      }
    } catch {
      // Persistence is best-effort; the in-memory token still works for this session.
    }
  },
  async restore(): Promise<string | null> {
    try {
      token = await AsyncStorage.getItem(TOKEN_KEY);
    } catch {
      token = null;
    }
    return token;
  },
};
