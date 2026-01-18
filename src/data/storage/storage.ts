import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV({
  id: 'ostride-storage',
});

export const AUTH_STORAGE_KEY = 'auth_user';
export const SESSIONS_STORAGE_KEY = 'sessions';
