import { isBefore, isSameMinute, addMinutes } from 'date-fns';
import type { Session } from '../models';

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * Validates email format
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates that a session date/time is in the future
 */
export const validateSessionDateTime = (dateTime: Date): ValidationResult => {
  const now = new Date();
  
  if (isBefore(dateTime, now)) {
    return {
      valid: false,
      error: 'Session date and time must be in the future',
    };
  }

  if (isBefore(dateTime, addMinutes(now, 30))) {
    return {
      valid: false,
      error: 'Session must be scheduled at least 30 minutes in advance',
    };
  }

  return { valid: true };
};

/**
 * Validates that a new session doesn't conflict with existing sessions
 * A conflict exists if:
 * - Same doctor
 * - Same date/time (within the same minute)
 * - Existing session is scheduled (not cancelled/completed)
 */
export const validateSessionConflict = (
  sessions: Session[],
  doctorId: string,
  dateTime: Date
): ValidationResult => {
  const hasConflict = sessions.some(
    (session) =>
      session.doctorId === doctorId &&
      session.status === 'scheduled' &&
      isSameMinute(new Date(session.dateTime), dateTime)
  );

  if (hasConflict) {
    return {
      valid: false,
      error: 'A session is already scheduled at this time for this doctor',
    };
  }

  return { valid: true };
};

/**
 * Validates session duration
 */
export const validateSessionDuration = (duration: number): ValidationResult => {
  if (duration <= 0) {
    return {
      valid: false,
      error: 'Session duration must be greater than 0',
    };
  }

  if (duration > 480) {
    return {
      valid: false,
      error: 'Session duration cannot exceed 8 hours (480 minutes)',
    };
  }

  return { valid: true };
};

/**
 * Validates patient ID
 */
export const validatePatientId = (patientId: string): ValidationResult => {
  if (!patientId || patientId.trim().length === 0) {
    return {
      valid: false,
      error: 'Patient ID is required',
    };
  }

  return { valid: true };
};

/**
 * Validates doctor ID
 */
export const validateDoctorId = (doctorId: string): ValidationResult => {
  if (!doctorId || doctorId.trim().length === 0) {
    return {
      valid: false,
      error: 'Doctor ID is required',
    };
  }

  return { valid: true };
};
