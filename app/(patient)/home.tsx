import { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { format } from 'date-fns';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/src/data/stores/useAuthStore';
import {
  getDoctorByIdUseCase,
  getPatientSessionsUseCase,
  logoutUseCase,
} from '@/src/domain/usecases';
import type { Doctor, Session, Patient } from '@/src/domain/models';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function PatientHomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const { user } = useAuthStore();
  const [doctor, setDoctor] = useState<Doctor | undefined>();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user && user.role === 'patient') {
      const patientProfile = user.profile as Patient;
      const assignedDoctor = getDoctorByIdUseCase(patientProfile.doctorId);
      setDoctor(assignedDoctor);

      const patientSessions = getPatientSessionsUseCase(user.id);
      setSessions(patientSessions);
    }
    setIsLoading(false);
  }, [user]);

  const handleLogout = async () => {
    await logoutUseCase();
    router.replace('/(auth)/login');
  };

  const renderSessionItem = (session: Session) => {
    const sessionDate = new Date(session.dateTime);

    return (
      <View key={session.id} style={[styles.sessionCard, isDark && styles.sessionCardDark]}>
        <View style={styles.sessionHeader}>
          <View style={[styles.timeContainer, isDark && styles.timeContainerDark]}>
            <Text style={[styles.dayText, isDark && styles.dayTextDark]}>
              {format(sessionDate, 'd')}
            </Text>
            <Text style={[styles.monthText, isDark && styles.monthTextDark]}>
              {format(sessionDate, 'MMM')}
            </Text>
          </View>
          <View style={styles.sessionInfo}>
            <Text style={[styles.sessionTime, isDark && styles.sessionTimeDark]}>
              {format(sessionDate, 'EEEE, HH:mm')}
            </Text>
            <Text style={[styles.sessionDetail, isDark && styles.sessionDetailDark]}>
              Duration: {session.duration} minutes
            </Text>
            <Text style={[styles.sessionDetail, isDark && styles.sessionDetailDark]}>
              Location: {session.location}
            </Text>
            {session.notes && (
              <Text style={[styles.sessionNotes, isDark && styles.sessionNotesDark]}>
                Note: {session.notes}
              </Text>
            )}
          </View>
        </View>
      </View>
    );
  };

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centered, isDark && styles.containerDark]}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, isDark && styles.containerDark]}>
      <View style={[styles.header, isDark && styles.headerDark]}>
        <View>
          <Text style={[styles.welcomeText, isDark && styles.welcomeTextDark]}>
            Hello, {(user?.profile as Patient)?.name.split(' ')[0] || 'Patient'}
          </Text>
          <Text style={[styles.subtitle, isDark && styles.subtitleDark]}>
            Welcome to your health dashboard
          </Text>
        </View>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {doctor && (
        <View style={[styles.doctorCard, isDark && styles.doctorCardDark]}>
          <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>
            Your Doctor
          </Text>
          <View style={styles.doctorInfo}>
            <View style={[styles.doctorAvatar, isDark && styles.doctorAvatarDark]}>
              <Text style={[styles.doctorAvatarText, isDark && styles.doctorAvatarTextDark]}>
                {doctor.name.charAt(0)}
              </Text>
            </View>
            <View style={styles.doctorDetails}>
              <Text style={[styles.doctorName, isDark && styles.doctorNameDark]}>
                {doctor.name}
              </Text>
              <Text style={[styles.doctorSpecialty, isDark && styles.doctorSpecialtyDark]}>
                {doctor.specialty}
              </Text>
              <Text style={[styles.doctorContact, isDark && styles.doctorContactDark]}>
                {doctor.email}
              </Text>
              {doctor.phone && (
                <Text style={[styles.doctorContact, isDark && styles.doctorContactDark]}>
                  {doctor.phone}
                </Text>
              )}
            </View>
          </View>
        </View>
      )}

      <View style={[styles.sessionsSection, isDark && styles.sessionsSectionDark]}>
        <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>
          Upcoming Sessions
        </Text>
        {sessions.length > 0 ? (
          <View style={styles.sessionsList}>
            {sessions.map((session) => renderSessionItem(session))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyStateText, isDark && styles.emptyStateTextDark]}>
              No upcoming sessions scheduled
            </Text>
            <Text style={[styles.emptyStateSubtext, isDark && styles.emptyStateSubtextDark]}>
              Your doctor will schedule sessions as needed
            </Text>
          </View>
        )}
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
  headerDark: {
    backgroundColor: '#1a1a1a',
    borderBottomColor: '#333',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  welcomeTextDark: {
    color: '#fff',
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
  doctorCard: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  doctorCardDark: {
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
  doctorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  doctorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  doctorAvatarDark: {
    backgroundColor: '#0A84FF',
  },
  doctorAvatarText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  doctorAvatarTextDark: {
    color: '#fff',
  },
  doctorDetails: {
    flex: 1,
  },
  doctorName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  doctorNameDark: {
    color: '#fff',
  },
  doctorSpecialty: {
    fontSize: 14,
    color: '#007AFF',
    marginBottom: 8,
  },
  doctorSpecialtyDark: {
    color: '#0A84FF',
  },
  doctorContact: {
    fontSize: 13,
    color: '#666',
    marginBottom: 2,
  },
  doctorContactDark: {
    color: '#999',
  },
  sessionsSection: {
    backgroundColor: '#fff',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sessionsSectionDark: {
    backgroundColor: '#1a1a1a',
  },
  sessionsList: {
    gap: 12,
  },
  sessionCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 12,
  },
  sessionCardDark: {
    backgroundColor: '#2a2a2a',
  },
  sessionHeader: {
    flexDirection: 'row',
  },
  timeContainer: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 12,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 60,
  },
  timeContainerDark: {
    backgroundColor: '#0A84FF',
  },
  dayText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  dayTextDark: {
    color: '#fff',
  },
  monthText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  monthTextDark: {
    color: '#fff',
  },
  sessionInfo: {
    flex: 1,
  },
  sessionTime: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 6,
  },
  sessionTimeDark: {
    color: '#fff',
  },
  sessionDetail: {
    fontSize: 13,
    color: '#666',
    marginBottom: 2,
  },
  sessionDetailDark: {
    color: '#999',
  },
  sessionNotes: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    fontStyle: 'italic',
  },
  sessionNotesDark: {
    color: '#999',
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptyStateTextDark: {
    color: '#999',
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  emptyStateSubtextDark: {
    color: '#666',
  },
});
