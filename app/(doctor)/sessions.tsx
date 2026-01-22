import { ScreenHeader } from '@/components/screen-header';
import { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { format } from 'date-fns';
import { useAuthStore } from '@/src/data/stores/useAuthStore';
import { usePatientStore } from '@/src/data/stores/usePatientStore';
import { getDoctorSessionsUseCase } from '@/src/domain/usecases';
import type { Session } from '@/src/domain/models';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function SessionsScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const { user } = useAuthStore();
  const { getPatientById } = usePatientStore();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if (user && user.role === 'doctor') {
        const doctorSessions = await getDoctorSessionsUseCase(user.id);
        setSessions(doctorSessions);
      }
      setIsLoading(false);
    };
    loadData();
  }, [user]);

  const renderSessionItem = ({ item }: { item: Session }) => {
    const patient = getPatientById(item.patientId);
    const sessionDate = new Date(item.dateTime);

    return (
      <View style={[styles.sessionCard, isDark && styles.sessionCardDark]}>
        <View style={styles.sessionHeader}>
          <View style={[styles.timeContainer, isDark && styles.timeContainerDark]}>
            <Text style={[styles.time, isDark && styles.timeDark]}>
              {format(sessionDate, 'HH:mm')}
            </Text>
          </View>
          <View style={styles.sessionInfo}>
            <Text style={[styles.patientName, isDark && styles.patientNameDark]}>
              {patient?.name || 'Unknown Patient'}
            </Text>
            <Text style={[styles.date, isDark && styles.dateDark]}>
              {format(sessionDate, 'EEEE, MMMM d, yyyy')}
            </Text>
            <Text style={[styles.detail, isDark && styles.detailDark]}>
              Duration: {item.duration} minutes
            </Text>
            <Text style={[styles.detail, isDark && styles.detailDark]}>
              Location: {item.location}
            </Text>
            {item.notes && (
              <Text style={[styles.notes, isDark && styles.notesDark]}>
                Notes: {item.notes}
              </Text>
            )}
          </View>
        </View>
      </View>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={[styles.emptyStateText, isDark && styles.emptyStateTextDark]}>
        No upcoming sessions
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
      <ScreenHeader
        title="Upcoming Sessions"
        subtitle={`${sessions.length} ${sessions.length === 1 ? 'session' : 'sessions'} scheduled`}
      />

      <FlatList
        data={sessions}
        renderItem={renderSessionItem}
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
  listContent: {
    padding: 16,
  },
  sessionCard: {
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
  sessionCardDark: {
    backgroundColor: '#1a1a1a',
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
    minWidth: 70,
  },
  timeContainerDark: {
    backgroundColor: '#0A84FF',
  },
  time: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  timeDark: {
    color: '#fff',
  },
  sessionInfo: {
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
  date: {
    fontSize: 14,
    color: '#007AFF',
    marginBottom: 8,
  },
  dateDark: {
    color: '#0A84FF',
  },
  detail: {
    fontSize: 13,
    color: '#666',
    marginBottom: 2,
  },
  detailDark: {
    color: '#999',
  },
  notes: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
    fontStyle: 'italic',
  },
  notesDark: {
    color: '#999',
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
