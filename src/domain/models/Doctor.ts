export interface Doctor {
  id: string;
  name: string;
  email: string;
  specialty: string;
  phone?: string;
  patientIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type DoctorRole = 'doctor';
