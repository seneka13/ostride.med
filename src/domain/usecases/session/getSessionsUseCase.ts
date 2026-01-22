import { SessionRepository } from '../../../data/repositories';
import type { Session } from '../../models';

const sessionRepository = new SessionRepository();

export const getPatientSessionsUseCase = async (patientId: string): Promise<Session[]> => {
  const patientSessions = await sessionRepository.getByPatientId(patientId);
  const now = new Date();
  
  return patientSessions
    .filter((session) => new Date(session.dateTime) > now && session.status === 'scheduled')
    .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());
};

export const getDoctorSessionsUseCase = async (doctorId: string): Promise<Session[]> => {
  const doctorSessions = await sessionRepository.getByDoctorId(doctorId);
  const now = new Date();
  
  return doctorSessions
    .filter((session) => new Date(session.dateTime) > now && session.status === 'scheduled')
    .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());
};
