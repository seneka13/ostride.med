import { useThemeStore } from '@/src/data/stores/useThemeStore';

export function useColorScheme(): 'light' | 'dark' | null {
  const { themeMode } = useThemeStore();
  return themeMode;
}
