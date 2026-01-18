import { create } from 'zustand';
import type { Doctor, Patient } from '../../domain/models';

interface PatientState {
  patients: Patient[];
  doctors: Doctor[];
  setPatients: (patients: Patient[]) => void;
  setDoctors: (doctors: Doctor[]) => void;
  getPatientById: (id: string) => Patient | undefined;
  getDoctorById: (id: string) => Doctor | undefined;
  getPatientsByDoctor: (doctorId: string) => Patient[];
}

export const usePatientStore = create<PatientState>((set, get) => ({
  patients: [],
  doctors: [],

  setPatients: (patients: Patient[]) => {
    set({ patients });
  },

  setDoctors: (doctors: Doctor[]) => {
    set({ doctors });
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
}));
