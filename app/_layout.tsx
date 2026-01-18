import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { initializeMockData } from '@/src/data/mock/mockData';
import { useAuthStore } from '@/src/data/stores/useAuthStore';
import { usePatientStore } from '@/src/data/stores/usePatientStore';
import { useSessionStore } from '@/src/data/stores/useSessionStore';

export const unstable_settings = {
  initialRouteName: '(auth)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const segments = useSegments();
  const { user, isLoading } = useAuthStore();
  const { setPatients, setDoctors } = usePatientStore();
  const { setSessions } = useSessionStore();

  // Initialize mock data on mount
  useEffect(() => {
    const mockData = initializeMockData();
    setPatients(mockData.patients);
    setDoctors(mockData.doctors);
    setSessions(mockData.sessions);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle auth-based navigation
  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inDoctorGroup = segments[0] === '(doctor)';
    const inPatientGroup = segments[0] === '(patient)';

    if (!user && !inAuthGroup) {
      // Not logged in and not on auth screen - redirect to login
      router.replace('/(auth)/login');
    } else if (user && inAuthGroup) {
      // Logged in but on auth screen - redirect based on role
      if (user.role === 'doctor') {
        router.replace('/(doctor)/patients');
      } else {
        router.replace('/(patient)/home');
      }
    } else if (user && user.role === 'doctor' && !inDoctorGroup) {
      // Doctor trying to access patient screens
      router.replace('/(doctor)/patients');
    } else if (user && user.role === 'patient' && !inPatientGroup) {
      // Patient trying to access doctor screens
      router.replace('/(patient)/home');
    }
  }, [user, segments, isLoading, router]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(doctor)" />
        <Stack.Screen name="(patient)" />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
