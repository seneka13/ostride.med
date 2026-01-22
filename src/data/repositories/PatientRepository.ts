import type { IPatientRepository } from '../../domain/repositories';
import type { Patient } from '../../domain/models';
import { PATIENTS_STORAGE_KEY, storage } from '../storage/storage';

export class PatientRepository implements IPatientRepository {
  private parseStoredPatients(data: string): Patient[] {
    const parsed = JSON.parse(data);
    return parsed.map((patient: any) => ({
      ...patient,
      dateOfBirth: patient.dateOfBirth ? new Date(patient.dateOfBirth) : undefined,
      createdAt: new Date(patient.createdAt),
      updatedAt: new Date(patient.updatedAt),
    }));
  }

  async getAll(): Promise<Patient[]> {
    try {
      const stored = storage.getString(PATIENTS_STORAGE_KEY);
      return stored ? this.parseStoredPatients(stored) : [];
    } catch (error) {
      console.error('Failed to load patients from storage:', error);
      return [];
    }
  }

  async getById(id: string): Promise<Patient | undefined> {
    const patients = await this.getAll();
    return patients.find(p => p.id === id);
  }

  async getByDoctorId(doctorId: string): Promise<Patient[]> {
    const patients = await this.getAll();
    return patients.filter(p => p.doctorId === doctorId);
  }

  async save(patients: Patient[]): Promise<void> {
    try {
      storage.set(PATIENTS_STORAGE_KEY, JSON.stringify(patients));
    } catch (error) {
      console.error('Failed to save patients to storage:', error);
      throw error;
    }
  }

  async create(patient: Patient): Promise<Patient> {
    const patients = await this.getAll();
    patients.push(patient);
    await this.save(patients);
    return patient;
  }

  async update(patient: Patient): Promise<Patient> {
    const patients = await this.getAll();
    const index = patients.findIndex(p => p.id === patient.id);
    if (index === -1) {
      throw new Error(`Patient with id ${patient.id} not found`);
    }
    patients[index] = patient;
    await this.save(patients);
    return patient;
  }

  async delete(id: string): Promise<void> {
    const patients = await this.getAll();
    const filtered = patients.filter(p => p.id !== id);
    await this.save(filtered);
  }
}
