import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAuthStore } from '@/src/data/stores/useAuthStore';
import type { Patient, Session } from '@/src/domain/models';
import {
  getPatientByIdUseCase,
  getPatientSessionsUseCase,
  scheduleSessionUseCase,
} from '@/src/domain/usecases';
import DateTimePicker from '@react-native-community/datetimepicker';
import { format } from 'date-fns';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function PatientDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const { user } = useAuthStore();
  const [patient, setPatient] = useState<Patient | undefined>();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isScheduling, setIsScheduling] = useState(false);

  // Date picker states
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [customDateTime, setCustomDateTime] = useState<Date | undefined>();

  useEffect(() => {
    if (id) {
      const patientData = getPatientByIdUseCase(id);
      setPatient(patientData);

      if (patientData) {
        const patientSessions = getPatientSessionsUseCase(id);
        setSessions(patientSessions);
      }
    }
    setIsLoading(false);
  }, [id]);

  const handleScheduleSession = async (useCustomDate: boolean = false) => {
    if (!patient || !user) return;

    setIsScheduling(true);

    try {
      const session = await scheduleSessionUseCase({
        patientId: patient.id,
        doctorId: user.id,
        customDateTime: useCustomDate ? customDateTime : undefined,
      });

      Alert.alert(
        'Session Scheduled',
        `Session scheduled for ${format(new Date(session.dateTime), 'EEEE, MMMM d, yyyy at HH:mm')}`,
        [
          {
            text: 'OK',
            onPress: () => {
              // Refresh sessions list
              const updatedSessions = getPatientSessionsUseCase(patient.id);
              setSessions(updatedSessions);
              setCustomDateTime(undefined);
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to schedule session');
    } finally {
      setIsScheduling(false);
    }
  };

  const onDateChange = (event: any, date?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (date) {
      const newDateTime = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
        selectedDate.getHours(),
        selectedDate.getMinutes()
      );
      setSelectedDate(newDateTime);
      setCustomDateTime(newDateTime);

      if (Platform.OS === 'android') {
        setShowTimePicker(true);
      }
    }
  };

  const onTimeChange = (event: any, time?: Date) => {
    setShowTimePicker(Platform.OS === 'ios');
    if (time) {
      const newDateTime = new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate(),
        time.getHours(),
        time.getMinutes()
      );
      setSelectedDate(newDateTime);
      setCustomDateTime(newDateTime);
    }
  };

  const renderSessionItem = (session: Session) => {
    const sessionDate = new Date(session.dateTime);

    return (
      <View key={session.id} style={[styles.sessionItem, isDark && styles.sessionItemDark]}>
        <View style={[styles.sessionTime, isDark && styles.sessionTimeDark]}>
          <Text style={[styles.sessionTimeText, isDark && styles.sessionTimeTextDark]}>
            {format(sessionDate, 'HH:mm')}
          </Text>
        </View>
        <View style={styles.sessionDetails}>
          <Text style={[styles.sessionDate, isDark && styles.sessionDateDark]}>
            {format(sessionDate, 'EEEE, MMMM d, yyyy')}
          </Text>
          <Text style={[styles.sessionLocation, isDark && styles.sessionLocationDark]}>
            {session.location} • {session.duration} min
          </Text>
          {session.notes && (
            <Text style={[styles.sessionNotes, isDark && styles.sessionNotesDark]}>
              {session.notes}
            </Text>
          )}
        </View>
      </View>
    );
  };

  if (isLoading) {
    return (
      <>
        <Stack.Screen options={{ title: 'Patient Details' }} />
        <View style={[styles.container, styles.centered, isDark && styles.containerDark]}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      </>
    );
  }

  if (!patient) {
    return (
      <>
        <Stack.Screen options={{ title: 'Patient Details' }} />
        <View style={[styles.container, styles.centered, isDark && styles.containerDark]}>
          <Text style={[styles.errorText, isDark && styles.errorTextDark]}>Patient not found</Text>
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: patient.name,
          headerBackTitle: 'Patients',
        }}
      />
      <ScrollView style={[styles.container, isDark && styles.containerDark]}>
        <View style={[styles.patientCard, isDark && styles.patientCardDark]}>
          <View style={[styles.avatar, isDark && styles.avatarDark]}>
            <Text style={[styles.avatarText, isDark && styles.avatarTextDark]}>
              {patient.name.charAt(0)}
            </Text>
          </View>
          <Text style={[styles.patientName, isDark && styles.patientNameDark]}>
            {patient.name}
          </Text>
          <Text style={[styles.patientDetail, isDark && styles.patientDetailDark]}>
            {patient.email}
          </Text>
          {patient.phone && (
            <Text style={[styles.patientDetail, isDark && styles.patientDetailDark]}>
              {patient.phone}
            </Text>
          )}
        </View>

        {patient.medicalHistory && (
          <View style={[styles.section, isDark && styles.sectionDark]}>
            <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>
              Medical History
            </Text>
            {patient.medicalHistory.conditions && patient.medicalHistory.conditions.length > 0 && (
              <View style={styles.historyItem}>
                <Text style={[styles.historyLabel, isDark && styles.historyLabelDark]}>
                  Conditions:
                </Text>
                <Text style={[styles.historyText, isDark && styles.historyTextDark]}>
                  {patient.medicalHistory.conditions.join(', ')}
                </Text>
              </View>
            )}
            {patient.medicalHistory.allergies && patient.medicalHistory.allergies.length > 0 && (
              <View style={styles.historyItem}>
                <Text style={[styles.historyLabel, isDark && styles.historyLabelDark]}>
                  Allergies:
                </Text>
                <Text style={[styles.historyText, isDark && styles.historyTextDark]}>
                  {patient.medicalHistory.allergies.join(', ')}
                </Text>
              </View>
            )}
            {patient.medicalHistory.medications && patient.medicalHistory.medications.length > 0 && (
              <View style={styles.historyItem}>
                <Text style={[styles.historyLabel, isDark && styles.historyLabelDark]}>
                  Medications:
                </Text>
                <Text style={[styles.historyText, isDark && styles.historyTextDark]}>
                  {patient.medicalHistory.medications.join(', ')}
                </Text>
              </View>
            )}
          </View>
        )}

        <View style={[styles.section, isDark && styles.sectionDark]}>
          <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>
            Upcoming Sessions ({sessions.length})
          </Text>
          {sessions.length > 0 ? (
            sessions.map((session) => renderSessionItem(session))
          ) : (
            <Text style={[styles.emptyText, isDark && styles.emptyTextDark]}>
              No upcoming sessions
            </Text>
          )}
        </View>

        <View style={[styles.section, isDark && styles.sectionDark]}>
          <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>
            Schedule New Session
          </Text>

          <TouchableOpacity
            style={[styles.button, styles.secondaryButton, isDark && styles.secondaryButtonDark]}
            onPress={() => {
              setShowDatePicker(true);
              if (Platform.OS === 'android') {
                setShowTimePicker(false);
              }
            }}
          >
            <Text style={[styles.secondaryButtonText, isDark && styles.secondaryButtonTextDark]}>
              Choose Custom Date & Time
            </Text>
          </TouchableOpacity>

          {customDateTime && (
            <View style={[styles.customDateContainer, isDark && styles.customDateContainerDark]}>
              <Text style={[styles.customDateLabel, isDark && styles.customDateLabelDark]}>
                Selected:
              </Text>
              <Text style={[styles.customDateText, isDark && styles.customDateTextDark]}>
                {format(customDateTime, 'EEEE, MMMM d, yyyy')}
              </Text>
              <Text style={[styles.customTimeText, isDark && styles.customTimeTextDark]}>
                {format(customDateTime, 'h:mm a')}
              </Text>
              <TouchableOpacity
                style={[styles.button, styles.primaryButton, isScheduling && styles.buttonDisabled]}
                onPress={() => handleScheduleSession(true)}
                disabled={isScheduling}
              >
                {isScheduling ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Schedule at This Time</Text>
                )}
              </TouchableOpacity>
            </View>
          )}

          {showDatePicker && (
            <DateTimePicker
              value={selectedDate}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              minimumDate={new Date()}
              onChange={onDateChange}
              themeVariant={isDark ? 'dark' : 'light'}
            />
          )}

          {Platform.OS === 'ios' && showTimePicker && (
            <View style={[styles.pickerContainer, isDark && styles.pickerContainerDark]}>
              <DateTimePicker
                value={selectedDate}
                mode="time"
                display="spinner"
                onChange={onTimeChange}
                themeVariant={isDark ? 'dark' : 'light'}
              />
              <View style={[styles.pickerButtons, isDark && styles.pickerButtonsDark]}>
                <TouchableOpacity
                  style={[styles.pickerButton, isDark && styles.pickerButtonDark]}
                  onPress={() => setShowTimePicker(false)}
                >
                  <Text style={[styles.pickerButtonText, isDark && styles.pickerButtonTextDark]}>
                    Cancel
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.pickerButton, styles.pickerButtonPrimary, isDark && styles.pickerButtonPrimaryDark]}
                  onPress={() => setShowTimePicker(false)}
                >
                  <Text style={styles.pickerButtonTextPrimary}>Done</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {Platform.OS === 'android' && showTimePicker && (
            <DateTimePicker
              value={selectedDate}
              mode="time"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={onTimeChange}
              themeVariant={isDark ? 'dark' : 'light'}
            />
          )}
        </View>
      </ScrollView>
    </>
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
  patientCard: {
    backgroundColor: '#fff',
    padding: 24,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  patientCardDark: {
    backgroundColor: '#1a1a1a',
    borderBottomColor: '#333',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarDark: {
    backgroundColor: '#0A84FF',
  },
  avatarText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  avatarTextDark: {
    color: '#fff',
  },
  patientName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  patientNameDark: {
    color: '#fff',
  },
  patientDetail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  patientDetailDark: {
    color: '#999',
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
  historyItem: {
    marginBottom: 12,
  },
  historyLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  historyLabelDark: {
    color: '#ccc',
  },
  historyText: {
    fontSize: 14,
    color: '#666',
  },
  historyTextDark: {
    color: '#999',
  },
  sessionItem: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  sessionItemDark: {
    backgroundColor: '#2a2a2a',
  },
  sessionTime: {
    backgroundColor: '#007AFF',
    borderRadius: 6,
    padding: 8,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 60,
  },
  sessionTimeDark: {
    backgroundColor: '#0A84FF',
  },
  sessionTimeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  sessionTimeTextDark: {
    color: '#fff',
  },
  sessionDetails: {
    flex: 1,
  },
  sessionDate: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  sessionDateDark: {
    color: '#fff',
  },
  sessionLocation: {
    fontSize: 13,
    color: '#666',
    marginBottom: 2,
  },
  sessionLocationDark: {
    color: '#999',
  },
  sessionNotes: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  sessionNotesDark: {
    color: '#999',
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    padding: 16,
  },
  emptyTextDark: {
    color: '#666',
  },
  button: {
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
  },
  secondaryButton: {
    backgroundColor: '#f5f5f5',
    borderWidth: 1.5,
    borderColor: '#007AFF',
  },
  secondaryButtonDark: {
    backgroundColor: '#2a2a2a',
    borderColor: '#0A84FF',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButtonTextDark: {
    color: '#0A84FF',
  },
  divider: {
    alignItems: 'center',
    marginVertical: 16,
  },
  dividerText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#999',
    letterSpacing: 1,
  },
  dividerTextDark: {
    color: '#999',
  },
  customDateContainer: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  customDateContainerDark: {
    backgroundColor: '#2a2a2a',
  },
  customDateLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    marginBottom: 8,
  },
  customDateLabelDark: {
    color: '#ccc',
  },
  customDateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  customDateTextDark: {
    color: '#fff',
  },
  customTimeText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#007AFF',
    marginBottom: 16,
  },
  customTimeTextDark: {
    color: '#0A84FF',
  },
  errorText: {
    fontSize: 16,
    color: '#999',
  },
  errorTextDark: {
    color: '#666',
  },
});
