import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAuthStore } from '@/src/data/stores/useAuthStore';
import type { Doctor, Patient } from '@/src/domain/models';
import { getDoctorPatientsUseCase, logoutUseCase } from '@/src/domain/usecases';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function PatientsScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const { user } = useAuthStore();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user && user.role === 'doctor') {
      const doctorPatients = getDoctorPatientsUseCase(user.id);
      setPatients(doctorPatients);
    }
    setIsLoading(false);
  }, [user]);

  const handleLogout = async () => {
    await logoutUseCase();
    router.replace('/(auth)/login');
  };

  const renderPatientItem = ({ item }: { item: Patient }) => {
    const age = item.dateOfBirth
      ? new Date().getFullYear() - new Date(item.dateOfBirth).getFullYear()
      : null;

    return (
      <TouchableOpacity
        style={[styles.patientCard, isDark && styles.patientCardDark]}
        onPress={() => router.push(`/(doctor)/patient-details/${item.id}`)}
      >
        <View style={styles.patientHeader}>
          <View style={[styles.avatar, isDark && styles.avatarDark]}>
            <Text style={[styles.avatarText, isDark && styles.avatarTextDark]}>
              {item.name.charAt(0)}
            </Text>
          </View>
          <View style={styles.patientInfo}>
            <Text style={[styles.patientName, isDark && styles.patientNameDark]}>
              {item.name}
            </Text>
            {age && (
              <Text style={[styles.patientDetail, isDark && styles.patientDetailDark]}>
                {age} years old
              </Text>
            )}
            <Text style={[styles.patientDetail, isDark && styles.patientDetailDark]}>
              {item.email}
            </Text>
          </View>
        </View>
        {item.medicalHistory?.conditions && item.medicalHistory.conditions.length > 0 && (
          <View style={styles.conditions}>
            {item.medicalHistory.conditions.slice(0, 2).map((condition, index) => (
              <View key={index} style={[styles.conditionTag, isDark && styles.conditionTagDark]}>
                <Text style={[styles.conditionText, isDark && styles.conditionTextDark]}>
                  {condition}
                </Text>
              </View>
            ))}
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={[styles.emptyStateText, isDark && styles.emptyStateTextDark]}>
        No patients assigned
      </Text>
    </View>
  );

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centered, isDark && styles.containerDark]}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.welcomeText, isDark && styles.welcomeTextDark]}>
            Welcome, Dr. {(user?.profile as Doctor)?.name.split(' ')[1] || 'Doctor'}
          </Text>
          <Text style={[styles.subtitle, isDark && styles.subtitleDark]}>
            {patients.length} {patients.length === 1 ? 'patient' : 'patients'} assigned
          </Text>
        </View>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={patients}
        renderItem={renderPatientItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmptyState}
      />
    </View>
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
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  welcomeTextDark: {
    color: '#000',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  subtitleDark: {
    color: '#999',
  },
  logoutButton: {
    padding: 8,
  },
  logoutText: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
  },
  patientCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  patientCardDark: {
    backgroundColor: '#1a1a1a',
  },
  patientHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarDark: {
    backgroundColor: '#0A84FF',
  },
  avatarText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  avatarTextDark: {
    color: '#fff',
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  patientNameDark: {
    color: '#fff',
  },
  patientDetail: {
    fontSize: 13,
    color: '#666',
    marginBottom: 2,
  },
  patientDetailDark: {
    color: '#999',
  },
  conditions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
    gap: 8,
  },
  conditionTag: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  conditionTagDark: {
    backgroundColor: '#2a2a2a',
  },
  conditionText: {
    fontSize: 12,
    color: '#666',
  },
  conditionTextDark: {
    color: '#ccc',
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    color: '#999',
  },
  emptyStateTextDark: {
    color: '#666',
  },
});
