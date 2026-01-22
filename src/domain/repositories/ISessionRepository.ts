import type { Session } from '../models';

export interface ISessionRepository {
  getAll(): Promise<Session[]>;
  getById(id: string): Promise<Session | undefined>;
  getByPatientId(patientId: string): Promise<Session[]>;
  getByDoctorId(doctorId: string): Promise<Session[]>;
  save(sessions: Session[]): Promise<void>;
  create(session: Session): Promise<Session>;
  update(session: Session): Promise<Session>;
  delete(id: string): Promise<void>;
}
