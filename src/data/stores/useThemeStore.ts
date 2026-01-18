import { create } from 'zustand';

export type ThemeMode = 'light' | 'dark';

interface ThemeState {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  themeMode: 'light',
  setThemeMode: (mode: ThemeMode) => {
    set({ themeMode: mode });
  },
}));
