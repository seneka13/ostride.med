import { create } from 'zustand';
import type { AuthUser } from '../../domain/models';
import { AUTH_STORAGE_KEY, storage } from '../storage/storage';

interface AuthState {
  user: AuthUser | null;
  isLoading: boolean;
  error: string | null;
  login: (user: AuthUser) => void;
  logout: () => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  initializeAuth: () => void;
}

const loadAuthFromStorage = (): AuthUser | null => {
  try {
    const stored = storage.getString(AUTH_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        ...parsed,
        profile: parsed.profile,
      };
    }
  } catch (error) {
    console.error('Failed to load auth from storage:', error);
  }
  return null;
};

const saveAuthToStorage = (user: AuthUser | null) => {
  try {
    if (user) {
      storage.set(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      storage.remove(AUTH_STORAGE_KEY);
    }
  } catch (error) {
    console.error('Failed to save auth to storage:', error);
  }
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  error: null,

  initializeAuth: () => {
    const storedUser = loadAuthFromStorage();
    set({ user: storedUser, isLoading: false });
  },

  login: (user: AuthUser) => {
    saveAuthToStorage(user);
    set({ user, error: null });
  },

  logout: () => {
    saveAuthToStorage(null);
    set({ user: null, error: null });
  },

  setLoading: (isLoading: boolean) => {
    set({ isLoading });
  },

  setError: (error: string | null) => {
    set({ error });
  },
}));
