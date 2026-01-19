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

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const segments = useSegments();
  const { user, isLoading, initializeAuth } = useAuthStore();
  const { initializePatients, initializeDoctors } = usePatientStore();
  const { initializeSessions } = useSessionStore();

  useEffect(() => {
    initializeAuth();
    const mockData = initializeMockData();
    initializePatients(mockData.patients);
    initializeDoctors(mockData.doctors);
    initializeSessions(mockData.sessions);
  }, [initializeAuth, initializePatients, initializeDoctors, initializeSessions]);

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
