import type { IDoctorRepository } from '../../domain/repositories';
import type { Doctor } from '../../domain/models';
import { DOCTORS_STORAGE_KEY, storage } from '../storage/storage';

export class DoctorRepository implements IDoctorRepository {
  private parseStoredDoctors(data: string): Doctor[] {
    const parsed = JSON.parse(data);
    return parsed.map((doctor: any) => ({
      ...doctor,
      createdAt: new Date(doctor.createdAt),
      updatedAt: new Date(doctor.updatedAt),
    }));
  }

  async getAll(): Promise<Doctor[]> {
    try {
      const stored = storage.getString(DOCTORS_STORAGE_KEY);
      return stored ? this.parseStoredDoctors(stored) : [];
    } catch (error) {
      console.error('Failed to load doctors from storage:', error);
      return [];
    }
  }

  async getById(id: string): Promise<Doctor | undefined> {
    const doctors = await this.getAll();
    return doctors.find(d => d.id === id);
  }

  async save(doctors: Doctor[]): Promise<void> {
    try {
      storage.set(DOCTORS_STORAGE_KEY, JSON.stringify(doctors));
    } catch (error) {
      console.error('Failed to save doctors to storage:', error);
      throw error;
    }
  }

  async create(doctor: Doctor): Promise<Doctor> {
    const doctors = await this.getAll();
    doctors.push(doctor);
    await this.save(doctors);
    return doctor;
  }

  async update(doctor: Doctor): Promise<Doctor> {
    const doctors = await this.getAll();
    const index = doctors.findIndex(d => d.id === doctor.id);
    if (index === -1) {
      throw new Error(`Doctor with id ${doctor.id} not found`);
    }
    doctors[index] = doctor;
    await this.save(doctors);
    return doctor;
  }

  async delete(id: string): Promise<void> {
    const doctors = await this.getAll();
    const filtered = doctors.filter(d => d.id !== id);
    await this.save(filtered);
  }
}
