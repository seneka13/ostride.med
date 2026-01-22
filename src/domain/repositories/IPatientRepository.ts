import type { Patient } from '../models';

export interface IPatientRepository {
  getAll(): Promise<Patient[]>;
  getById(id: string): Promise<Patient | undefined>;
  getByDoctorId(doctorId: string): Promise<Patient[]>;
  save(patients: Patient[]): Promise<void>;
  create(patient: Patient): Promise<Patient>;
  update(patient: Patient): Promise<Patient>;
  delete(id: string): Promise<void>;
}
