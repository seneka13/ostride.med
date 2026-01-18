import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAuthStore } from '@/src/data/stores/useAuthStore';
import { useThemeStore } from '@/src/data/stores/useThemeStore';
import type { Doctor } from '@/src/domain/models';
import { logoutUseCase } from '@/src/domain/usecases';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function DoctorSettingsScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const { user } = useAuthStore();
  const { themeMode, setThemeMode } = useThemeStore();
  const [doctor, setDoctor] = useState<Doctor | undefined>();

  useEffect(() => {
    if (user && user.role === 'doctor') {
      setDoctor(user.profile as Doctor);
    }
  }, [user]);

  const handleLogout = async () => {
    await logoutUseCase();
    router.replace('/(auth)/login');
  };

  const toggleTheme = (value: boolean) => {
    setThemeMode(value ? 'dark' : 'light');
  };

  if (!doctor) {
    return null;
  }

  return (
    <ScrollView style={[styles.container, isDark && styles.containerDark]}>
      <View style={[styles.section, isDark && styles.sectionDark]}>
        <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>
          User Information
        </Text>

        <View style={[styles.infoCard, isDark && styles.infoCardDark]}>
          <View style={[styles.avatar, isDark && styles.avatarDark]}>
            <Text style={styles.avatarText}>{doctor.name.charAt(0)}</Text>
          </View>
          <View style={styles.infoContent}>
            <Text style={[styles.name, isDark && styles.nameDark]}>{doctor.name}</Text>
            <Text style={[styles.email, isDark && styles.emailDark]}>{doctor.email}</Text>
            {doctor.phone && (
              <Text style={[styles.phone, isDark && styles.phoneDark]}>{doctor.phone}</Text>
            )}
            <Text style={[styles.role, isDark && styles.roleDark]}>{doctor.specialty}</Text>
          </View>
        </View>
      </View>

      <View style={[styles.section, isDark && styles.sectionDark]}>
        <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>Appearance</Text>

        <View style={[styles.settingRow, isDark && styles.settingRowDark]}>
          <View style={styles.settingContent}>
            <Text style={[styles.settingLabel, isDark && styles.settingLabelDark]}>
              Dark Mode
            </Text>
            <Text style={[styles.settingDescription, isDark && styles.settingDescriptionDark]}>
              Toggle dark theme
            </Text>
          </View>
          <Switch
            value={themeMode === 'dark'}
            onValueChange={toggleTheme}
            trackColor={{ false: '#767577', true: '#007AFF' }}
            thumbColor={themeMode === 'dark' ? '#fff' : '#f4f3f4'}
          />
        </View>
      </View>

      <View style={[styles.section, isDark && styles.sectionDark]}>
        <TouchableOpacity
          style={[styles.logoutButton, isDark && styles.logoutButtonDark]}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  containerDark: {
    backgroundColor: '#000',
  },
  section: {
    backgroundColor: '#fff',
    padding: 16,
    marginTop: 12,
  },
  sectionDark: {
    backgroundColor: '#1a1a1a',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 16,
  },
  sectionTitleDark: {
    color: '#fff',
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 16,
  },
  infoCardDark: {
    backgroundColor: '#2a2a2a',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarDark: {
    backgroundColor: '#0A84FF',
  },
  avatarText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  infoContent: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  nameDark: {
    color: '#fff',
  },
  email: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  emailDark: {
    color: '#999',
  },
  phone: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  phoneDark: {
    color: '#999',
  },
  role: {
    fontSize: 14,
    color: '#007AFF',
    marginTop: 4,
    fontWeight: '500',
  },
  roleDark: {
    color: '#0A84FF',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  settingRowDark: {
    borderBottomColor: '#333',
  },
  settingContent: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
    marginBottom: 4,
  },
  settingLabelDark: {
    color: '#fff',
  },
  settingDescription: {
    fontSize: 14,
    color: '#666',
  },
  settingDescriptionDark: {
    color: '#999',
  },
  logoutButton: {
    backgroundColor: '#ff3b30',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  logoutButtonDark: {
    backgroundColor: '#ff453a',
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
