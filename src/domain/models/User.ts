import type { Doctor, DoctorRole } from './Doctor';
import type { Patient, PatientRole } from './Patient';

export type UserRole = DoctorRole | PatientRole;

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  profile: Doctor | Patient;
}

export interface LoginCredentials {
  email: string;
  password: string;
}
