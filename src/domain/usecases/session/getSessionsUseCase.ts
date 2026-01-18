import { useSessionStore } from '../../../data/stores';
import type { Session } from '../../models';

export const getPatientSessionsUseCase = (patientId: string): Session[] => {
  const { getSessionsByPatient } = useSessionStore.getState();
  
  const patientSessions = getSessionsByPatient(patientId);
  const now = new Date();
  
  return patientSessions
    .filter((session) => new Date(session.dateTime) > now && session.status === 'scheduled')
    .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());
};

export const getDoctorSessionsUseCase = (doctorId: string): Session[] => {
  const { getSessionsByDoctor } = useSessionStore.getState();
  
  const doctorSessions = getSessionsByDoctor(doctorId);
  const now = new Date();
  
  return doctorSessions
    .filter((session) => new Date(session.dateTime) > now && session.status === 'scheduled')
    .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());
};
