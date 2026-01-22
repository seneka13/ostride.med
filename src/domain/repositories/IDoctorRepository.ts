import type { Doctor } from '../models';

export interface IDoctorRepository {
  getAll(): Promise<Doctor[]>;
  getById(id: string): Promise<Doctor | undefined>;
  save(doctors: Doctor[]): Promise<void>;
  create(doctor: Doctor): Promise<Doctor>;
  update(doctor: Doctor): Promise<Doctor>;
  delete(id: string): Promise<void>;
}
