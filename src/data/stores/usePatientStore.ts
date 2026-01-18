import { create } from 'zustand';
import type { Doctor, Patient } from '../../domain/models';

interface PatientState {
  patients: Patient[];
  doctors: Doctor[];
  isLoading: boolean;
  error: string | null;
  setPatients: (patients: Patient[]) => void;
  setDoctors: (doctors: Doctor[]) => void;
  addPatient: (patient: Patient) => void;
  updatePatient: (id: string, updates: Partial<Patient>) => void;
  getPatientById: (id: string) => Patient | undefined;
  getDoctorById: (id: string) => Doctor | undefined;
  getPatientsByDoctor: (doctorId: string) => Patient[];
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

export const usePatientStore = create<PatientState>((set, get) => ({
  patients: [],
  doctors: [],
  isLoading: false,
  error: null,

  setPatients: (patients: Patient[]) => {
    set({ patients });
  },

  setDoctors: (doctors: Doctor[]) => {
    set({ doctors });
  },

  addPatient: (patient: Patient) => {
    const patients = [...get().patients, patient];
    set({ patients });
  },

  updatePatient: (id: string, updates: Partial<Patient>) => {
    const patients = get().patients.map((patient) =>
      patient.id === id ? { ...patient, ...updates, updatedAt: new Date() } : patient
    );
    set({ patients });
  },

  getPatientById: (id: string) => {
    return get().patients.find((patient) => patient.id === id);
  },

  getDoctorById: (id: string) => {
    return get().doctors.find((doctor) => doctor.id === id);
  },

  getPatientsByDoctor: (doctorId: string) => {
    return get().patients.filter((patient) => patient.doctorId === doctorId);
  },

  setLoading: (isLoading: boolean) => {
    set({ isLoading });
  },

  setError: (error: string | null) => {
    set({ error });
  },
}));
