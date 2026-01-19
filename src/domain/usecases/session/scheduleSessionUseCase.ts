import { addDays, isSameMinute, setHours, setMinutes } from 'date-fns';
import { useSessionStore } from '../../../data/stores';
import type { Session } from '../../models';
import {
  validateDoctorId,
  validatePatientId,
  validateSessionConflict,
  validateSessionDateTime,
  validateSessionDuration,
} from '../../validation/validators';

const generateSessionId = (): string => {
  return `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

const hasConflict = (sessions: Session[], doctorId: string, dateTime: Date): boolean => {
  return sessions.some(
    (session) =>
      session.doctorId === doctorId &&
      session.status === 'scheduled' &&
      isSameMinute(new Date(session.dateTime), dateTime)
  );
};

/**
 * Finds the next available time slot for a doctor
 * Starts from tomorrow at the same time and checks subsequent days
 * @throws Error if no slot found within 365 days
 */
const findNextAvailableSlot = (
  sessions: Session[],
  doctorId: string,
  baseDateTime: Date
): Date => {
  let daysToAdd = 1;
  let candidateDate = setMinutes(setHours(addDays(baseDateTime, daysToAdd), baseDateTime.getHours()), baseDateTime.getMinutes());

  while (hasConflict(sessions, doctorId, candidateDate)) {
    daysToAdd++;
    candidateDate = setMinutes(setHours(addDays(baseDateTime, daysToAdd), baseDateTime.getHours()), baseDateTime.getMinutes());
    
    if (daysToAdd > 365) {
      throw new Error('Unable to find available slot within next year');
    }
  }

  return candidateDate;
};

/**
 * Schedules a new session for a patient with a doctor
 * Validates all inputs and checks for scheduling conflicts
 * @throws Error if validation fails or scheduling conflicts exist
 */
export const scheduleSessionUseCase = async (
  input: {
    patientId: string;
    doctorId: string;
    duration?: number;
    location?: string;
    customDateTime?: Date;
  }
): Promise<Session> => {
  const { sessions, addSession } = useSessionStore.getState();

  try {
    const patientValidation = validatePatientId(input.patientId);
    if (!patientValidation.valid) {
      throw new Error(patientValidation.error);
    }

    const doctorValidation = validateDoctorId(input.doctorId);
    if (!doctorValidation.valid) {
      throw new Error(doctorValidation.error);
    }

    const duration = input.duration || 30;
    const durationValidation = validateSessionDuration(duration);
    if (!durationValidation.valid) {
      throw new Error(durationValidation.error);
    }

    const now = new Date();
    let sessionDateTime: Date;
    
    if (input.customDateTime) {
      sessionDateTime = input.customDateTime;
      
      const dateTimeValidation = validateSessionDateTime(sessionDateTime);
      if (!dateTimeValidation.valid) {
        throw new Error(dateTimeValidation.error);
      }

      const conflictValidation = validateSessionConflict(
        sessions,
        input.doctorId,
        sessionDateTime
      );
      if (!conflictValidation.valid) {
        throw new Error(conflictValidation.error);
      }
    } else {
      sessionDateTime = findNextAvailableSlot(sessions, input.doctorId, now);
    }

    const newSession: Session = {
      id: generateSessionId(),
      patientId: input.patientId,
      doctorId: input.doctorId,
      dateTime: sessionDateTime,
      duration,
      location: input.location || 'Office',
      status: 'scheduled',
      createdAt: now,
      updatedAt: now,
    };

    addSession(newSession);

    return newSession;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to schedule session';
    console.error('Schedule session error:', errorMessage);
    throw new Error(errorMessage);
  }
};

export const checkSlotAvailability = (
  doctorId: string,
  dateTime: Date
): boolean => {
  const { sessions } = useSessionStore.getState();
  return !hasConflict(sessions, doctorId, dateTime);
};
