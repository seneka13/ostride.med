import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { initializeMockData } from '@/src/data/mock/mockData';
import { dataInitializationService } from '@/src/domain/services/DataInitializationService';
import { useAuthStore } from '@/src/data/stores/useAuthStore';
import { usePatientStore } from '@/src/data/stores/usePatientStore';
import { useSessionStore } from '@/src/data/stores/useSessionStore';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const segments = useSegments();
  const { user, isLoading, initialize: initializeAuth } = useAuthStore();
  const { initialize: initializePatients } = usePatientStore();
  const { initialize: initializeSessions } = useSessionStore();

  useEffect(() => {
    const initializeApp = async () => {
      const mockData = initializeMockData();
      await dataInitializationService.initialize(mockData);
      await Promise.all([initializeAuth(), initializePatients(), initializeSessions()]);
    };
    initializeApp();
  }, [initializeAuth, initializePatients, initializeSessions]);

  useEffect(() => {
    if (isLoading || !segments[0]) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inDoctorGroup = segments[0] === '(doctor)';
    const inPatientGroup = segments[0] === '(patient)';

    if (user && inAuthGroup) {
      if (user.role === 'doctor') {
        router.replace('/(doctor)/patients');
      } else {
        router.replace('/(patient)/home');
      }
    } else if (user && user.role === 'doctor' && !inDoctorGroup) {
      router.replace('/(doctor)/patients');
    } else if (user && user.role === 'patient' && !inPatientGroup) {
      router.replace('/(patient)/home');
    }
  }, [user, segments, isLoading, router]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(doctor)" />
        <Stack.Screen name="(patient)" />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
