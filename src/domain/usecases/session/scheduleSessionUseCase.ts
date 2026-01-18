import { addDays, isSameMinute, setHours, setMinutes } from 'date-fns';
import { useSessionStore } from '../../../data/stores';
import type { Session } from '../../models';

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
    const now = new Date();
    
    let sessionDateTime: Date;
    
    if (input.customDateTime) {
      sessionDateTime = input.customDateTime;
    } else {
      sessionDateTime = findNextAvailableSlot(sessions, input.doctorId, now);
    }

    const newSession: Session = {
      id: generateSessionId(),
      patientId: input.patientId,
      doctorId: input.doctorId,
      dateTime: sessionDateTime,
      duration: input.duration || 30,
      location: input.location || 'Office',
      status: 'scheduled',
      createdAt: now,
      updatedAt: now,
    };

    addSession(newSession);

    return newSession;
  } catch (error) {
    console.error('Schedule session error:', error);
    throw error;
  }
};

export const checkSlotAvailability = (
  doctorId: string,
  dateTime: Date
): boolean => {
  const { sessions } = useSessionStore.getState();
  return !hasConflict(sessions, doctorId, dateTime);
};
