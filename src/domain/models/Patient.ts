export interface Patient {
  id: string;
  name: string;
  email: string;
  phone?: string;
  dateOfBirth?: Date;
  doctorId: string;
  medicalHistory?: {
    conditions?: string[];
    allergies?: string[];
    medications?: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

export type PatientRole = 'patient';
