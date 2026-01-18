import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs, useRouter } from 'expo-router';
import { TouchableOpacity } from 'react-native';

function SettingsHeaderButton() {
  const router = useRouter();
  const colorScheme = useColorScheme();

  return (
    <TouchableOpacity
      onPress={() => router.push('/(doctor)/settings')}
      style={{ marginRight: 16 }}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      <MaterialIcons name="settings" color={Colors[colorScheme ?? 'light'].tint} size={24} />
    </TouchableOpacity>
  );
}

export default function DoctorLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        tabBarButton: HapticTab,
        headerShown: true,
      }}
    >
      <Tabs.Screen
        name="patients"
        options={{
          title: 'Patients',
          tabBarIcon: ({ color }) => <IconSymbol name="person.2" color={color} />,
          headerRight: () => <SettingsHeaderButton />,
        }}
      />
      <Tabs.Screen
        name="sessions"
        options={{
          title: 'Sessions',
          tabBarIcon: ({ color }) => <IconSymbol name="calendar" color={color} />,
          headerRight: () => <SettingsHeaderButton />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          href: null,
          headerShown: true,
        }}
      />
      <Tabs.Screen
        name="patient-details/[id]"
        options={{
          href: null,
          headerShown: true,
        }}
      />
    </Tabs>
  );
}
