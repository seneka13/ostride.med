import { PatientRepository, DoctorRepository, SessionRepository } from '../../data/repositories';
import { PATIENTS_STORAGE_KEY, DOCTORS_STORAGE_KEY, SESSIONS_STORAGE_KEY, storage } from '../../data/storage/storage';
import type { Patient, Doctor, Session } from '../models';

export class DataInitializationService {
  private patientRepository = new PatientRepository();
  private doctorRepository = new DoctorRepository();
  private sessionRepository = new SessionRepository();

  private hasData(key: string): boolean {
    return storage.contains(key);
  }

  async initialize(mockData: { patients: Patient[]; doctors: Doctor[]; sessions: Session[] }): Promise<void> {
    try {
      // Initialize patients if not already in storage
      if (!this.hasData(PATIENTS_STORAGE_KEY)) {
        await this.patientRepository.save(mockData.patients);
      }

      // Initialize doctors if not already in storage
      if (!this.hasData(DOCTORS_STORAGE_KEY)) {
        await this.doctorRepository.save(mockData.doctors);
      }

      // Initialize sessions if not already in storage
      if (!this.hasData(SESSIONS_STORAGE_KEY)) {
        await this.sessionRepository.save(mockData.sessions);
      }
    } catch (error) {
      console.error('Failed to initialize data:', error);
      throw error;
    }
  }
}

export const dataInitializationService = new DataInitializationService();
